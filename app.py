import os
import cv2
import numpy as np
import tensorflow as tf
import pickle
import json

from flask import (
    Flask,
    request,
    jsonify,
    send_from_directory
)

from flask_cors import CORS

from database import db
from models import User, Prediction
from heatmap import generate_heatmap, save_heatmap
from report_generator import generate_pdf_report


# ===============================
# APP SETUP
# ===============================

app = Flask(__name__)
CORS(app)

BASE_DIR = os.path.dirname(
    os.path.abspath(__file__)
)

UPLOAD_FOLDER = os.path.join(
    BASE_DIR,
    "uploads"
)

HEATMAP_FOLDER = os.path.join(
    BASE_DIR,
    "heatmaps"
)

os.makedirs(
    UPLOAD_FOLDER,
    exist_ok=True
)

os.makedirs(
    HEATMAP_FOLDER,
    exist_ok=True
)


# ===============================
# DATABASE CONFIG
# ===============================

app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///database.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db.init_app(app)

with app.app_context():
    db.create_all()


# ===============================
# LOAD IMAGE MODEL
# ===============================

MODEL_PATH = os.path.join(
    BASE_DIR,
    "lung_disease_model.h5"
)

model = tf.keras.models.load_model(
    MODEL_PATH,
    compile=False
)

print("✅ Image Model Loaded Successfully")


# ===============================
# LOAD SYMPTOM MODEL
# ===============================

SYMPTOM_MODEL_PATH = os.path.join(
    BASE_DIR,
    "symptom_model.pkl"
)

try:

    symptom_model = pickle.load(
        open(SYMPTOM_MODEL_PATH, "rb")
    )

    print("✅ Symptom Model Loaded Successfully")

except Exception as e:

    print("❌ Symptom Model Load Error:", e)

    symptom_model = None


# ===============================
# CLASS LABELS
# ===============================

classes = [
    "NORMAL",
    "PNEUMONIA",
    "TUBERCULOSIS"
]


# ===============================
# SYMPTOM FEATURE LIST
# ===============================

all_symptoms = [
    "fever",
    "cough",
    "high temperature",
    "fatigue",
    "chest pain",
    "shortness of breath",
    "headache",
    "sore throat",
    "body pain",
    "loss of appetite"
]


# ===============================
# LOGIN
# ===============================

@app.route("/login", methods=["POST"])
def login():

    data = request.json

    username = data.get("username")
    password = data.get("password")

    user = User.query.filter_by(
        username=username,
        password=password
    ).first()

    if user:

        return jsonify({
            "message": "Login successful",
            "user_id": user.id
        })

    return jsonify({
        "message": "Invalid credentials"
    }), 401


# ===============================
# REGISTER
# ===============================
@app.route("/register", methods=["POST"])
def register():

    try:

        # FIX 1 — safer JSON reading
        data = request.get_json(force=True)

        print("Received Register Data:", data)

        # FIX 2 — check empty request
        if data is None:

            return jsonify({
                "message": "No data received"
            }), 400


        username = data.get("username")
        email = data.get("email")
        password = data.get("password")


        # FIX 3 — strict validation
        if not username or not email or not password:

            return jsonify({
                "message": "All fields required"
            }), 400


        # Check duplicate email
        existing_user = User.query.filter_by(
            email=email
        ).first()

        if existing_user:

            return jsonify({
                "message": "Email already registered"
            }), 400


        # Create user
        new_user = User(
            username=username,
            email=email,
            password=password
        )

        db.session.add(new_user)
        db.session.commit()

        print("User Registered Successfully")

        return jsonify({
            "message": "Registration successful"
        }), 200


    except Exception as e:

        print("Register Error:", e)

        return jsonify({
            "message": "Registration failed"
        }), 500


# ===============================
# SYMPTOM PREDICTION (NEW)
# ===============================

@app.route("/predict-symptom", methods=["POST"])
def predict_symptom():

    try:

        if symptom_model is None:

            return jsonify({
                "error": "Symptom model not loaded"
            }), 500


        data = request.json

        symptoms_text = data.get(
            "symptoms",
            ""
        )


        if not symptoms_text:

            return jsonify({
                "error": "No symptoms provided"
            }), 400


        if isinstance(symptoms_text, list):
            input_symptoms = [str(s).strip().lower() for s in symptoms_text]
        else:
            input_symptoms = [s.strip().lower() for s in symptoms_text.split(",")]

        # Safely load all_symptoms dynamically
        try:
            with open(os.path.join(BASE_DIR, 'all_symptoms.json'), 'r') as f:
                all_symptoms = json.load(f)
        except Exception as e:
            print("Encoder load error:", e)
            all_symptoms = []

        input_vector = [0] * len(all_symptoms)

        for symptom in input_symptoms:
            val = symptom.replace(" ", "_").replace("-", "_")
            match = None
            for s in all_symptoms:
                if s == val:
                    match = s
                    break
            
            # Substring match fallback
            if not match:
                for s in all_symptoms:
                    if val in s or s in val:
                        match = s
                        break
                        
            if match:
                index = all_symptoms.index(match)
                input_vector[index] = 1
            
        prediction = symptom_model.predict([input_vector])
        predicted_disease = prediction[0]
        
        # Make the explanation generic if disease details aren't hardcoded
        disease_key = str(predicted_disease).upper()
        
        disease_details_map = {
            "PNEUMONIA": {
                "explanation": "Pneumonia is an infection that inflames the air sacs in one or both lungs, which may fill with fluid or pus. Your symptoms correlate with typical respiratory infections, so professional medical advice is recommended.",
                "remedies": [
                    "Get plenty of rest to help your body fight the infection.",
                    "Drink clear fluids or warm beverages to stay hydrated.",
                    "Use a humidifier to help clear your lungs.",
                    "Consult a doctor for appropriate antibiotics or treatments."
                ]
            },
            "TUBERCULOSIS": {
                "explanation": "Tuberculosis (TB) is a serious infectious bacterial disease that mainly affects the lungs. It is highly contagious and requires a specific, long-term medical treatment plan for full recovery.",
                "remedies": [
                    "Consult a pulmonologist immediately for specialized diagnostic tests.",
                    "Strictly follow the prescribed long-term antibiotic course.",
                    "Wear a mask and isolate yourself from healthy individuals to prevent spreading.",
                    "Maintain a nutrient-rich diet to support your immune system."
                ]
            },
            "NORMAL": {
                "explanation": "Based on the symptoms provided, the model did not detect a high probability of severe respiratory conditions like Pneumonia or Tuberculosis. You may be experiencing a mild viral infection or seasonal allergies.",
                "remedies": [
                    "Monitor your symptoms continuously for the next few days.",
                    "Ensure you stay hydrated and get adequate rest.",
                    "Consider over-the-counter remedies for mild fever or cough if needed.",
                    "If symptoms persist or worsen unexpectedly, please see a healthcare provider."
                ]
            }
        }
        
        disease_norm = str(predicted_disease).strip().title()
        
        details = disease_details_map.get(disease_key, {
            "explanation": f"Based on the analysis of your symptoms, a potential match is {disease_norm}. {disease_norm} is a condition correlated with presenting symptoms like yours. Because each case is unique, a structured clinical process is needed to confirm.",
            "remedies": [
                f"Schedule an appointment with a doctor to discuss {disease_norm}.",
                "Monitor any changes or worsening of your current symptoms.",
                "Maintain adequate hydration and rest to support your immune system.",
                "Review your full physical history with your health provider."
            ]
        })

        return jsonify({
            "prediction": str(predicted_disease),
            "explanation": details["explanation"],
            "remedies": details["remedies"],
            "input_symptoms": input_symptoms
        })


    except Exception as e:

        print(
            "Symptom Prediction Error:",
            e
        )

        return jsonify({
            "error": "Prediction failed"
        }), 500


# ===============================
# IMAGE PREDICTION
# ===============================

@app.route("/predict-image", methods=["POST"])
def predict_image():

    try:

        if "file" not in request.files:

            return jsonify({
                "error": "No file uploaded"
            }), 400


        file = request.files["file"]

        if file.filename == "":

            return jsonify({
                "error": "No file selected"
            }), 400


        filepath = os.path.join(
            UPLOAD_FOLDER,
            file.filename
        )

        file.save(filepath)


        original_img_for_heatmap = cv2.imread(filepath)

        img = cv2.resize(
            original_img_for_heatmap,
            (224, 224)
        )

        img = img / 255.0

        img_array = np.expand_dims(
            img,
            axis=0
        )


        prediction = model.predict(
            img_array
        )

        class_index = np.argmax(
            prediction
        )

        confidence = float(
            np.max(prediction)
        )

        disease = classes[
            class_index
        ]


        heatmap_data = generate_heatmap(
            model,
            img_array
        )

        heatmap_filename = save_heatmap(
            heatmap_data,
            original_img_for_heatmap
        )

        heatmap_url = None

        if heatmap_filename:

            heatmap_url = (
                "/heatmap/" +
                heatmap_filename
            )


        # Explanation logic remains same (unchanged)


        if disease == "TUBERCULOSIS":

            explanation = "Tuberculosis (TB) is an infectious bacterial disease characterized by the growth of nodules (tubercles) in the pulmonary tissues. The AI heatmap highlights regions of severe pulmonary distress, granulomas, or cavitation directly corresponding to patterns of active TB infection."
            severity = "HIGH"
            recommendation = "Immediate consultation with a pulmonologist or infectious disease specialist is strictly required. Active pulmonary TB is contagious and requires a prolonged course of targeted antibiotic therapy."


        elif disease == "PNEUMONIA":

            explanation = "Pneumonia is an inflammatory lung condition causing fluid or pus to fill the microscopic air sacs (alveoli). The heatmap displays localized consolidations and opacities which are highly characteristic of viral or bacterial pneumonia."
            severity = "MEDIUM"
            recommendation = "Consult a primary healthcare physician as soon as possible. Depending on clinical symptoms, you will require adequate rest, fluids, and either antiviral or antibiotic medications."


        else:

            explanation = "The uploaded X-Ray image demonstrates clear, aerated lung fields without discernible signs of focal consolidations, nodules, or significant abnormalities. The heatmap confirms no critical regions of pulmonary infection."
            severity = "LOW"
            recommendation = "Continue routine health monitoring. While the X-Ray appears normal, if you are experiencing severe physical symptoms, a manual clinical evaluation is still strongly advised."


        new_prediction = Prediction(

            user_id=1,

            disease=disease,

            confidence=round(
                confidence * 100,
                2
            ),

            symptoms="Not provided",

            image_path=filepath,

            explanation=explanation,

            severity=severity,

            recommendation=recommendation,

            heatmap_path=heatmap_url

        )

        db.session.add(
            new_prediction
        )

        db.session.commit()


        return jsonify({

            "disease": disease,

            "confidence": round(
                confidence * 100,
                2
            ),

            "heatmap": heatmap_url,

            "explanation": explanation,

            "severity": severity,

            "recommendation": recommendation

        })


    except Exception as e:

        print(
            "Prediction Error:",
            e
        )

        return jsonify({
            "error": "Prediction failed"
        }), 500


# ===============================
# HEATMAP SERVE
# ===============================

@app.route("/heatmap/<filename>")
def get_heatmap(filename):

    return send_from_directory(
        HEATMAP_FOLDER,
        filename
    )


# ===============================
# HISTORY
# ===============================

@app.route("/history")
def history():

    user_id = request.args.get(
        "user_id"
    )

    records = Prediction.query.filter_by(
        user_id=user_id
    ).order_by(
        Prediction.date.desc()
    ).all()

    history_data = []

    for r in records:

        history_data.append({

            "id": r.id,

            "disease": r.disease,

            "confidence": r.confidence,

            "severity": r.severity,

            "explanation": r.explanation,

            "recommendation": r.recommendation,

            "heatmap": r.heatmap_path,

            "date": r.date.strftime(
                "%Y-%m-%d %H:%M:%S"
            )

        })

    return jsonify(
        history_data
    )


# ===============================
# REPORT
# ===============================

@app.route("/report/<int:id>")
def report(id):

    r = Prediction.query.get(id)

    if not r:

        return jsonify({
            "error": "Report not found"
        }), 404

    return jsonify({

        "id": r.id,

        "disease": r.disease,

        "confidence": r.confidence,

        "symptoms": r.symptoms,

        "date": r.date.strftime(
            "%Y-%m-%d %H:%M:%S"
        ),

        "heatmap": r.heatmap_path

    })


# ===============================
# DOWNLOAD REPORT
# ===============================

@app.route("/download-report/<int:id>")
def download_report(id):

    r = Prediction.query.get(id)

    if not r:

        return "Report not found", 404

    pdf_path = generate_pdf_report(
        r
    )

    return send_from_directory(

        os.path.dirname(pdf_path),

        os.path.basename(pdf_path),

        as_attachment=True

    )


# ===============================
# STATISTICS
# ===============================

@app.route("/statistics")
def statistics():

    records = Prediction.query.all()

    normal = 0
    pneumonia = 0
    tuberculosis = 0

    for r in records:

        if r.disease == "NORMAL":
            normal += 1

        elif r.disease == "PNEUMONIA":
            pneumonia += 1

        elif r.disease == "TUBERCULOSIS":
            tuberculosis += 1


    total = (
        normal +
        pneumonia +
        tuberculosis
    )

    return jsonify({

        "total_predictions": total,

        "disease_counts": {

            "NORMAL": normal,

            "PNEUMONIA": pneumonia,

            "TUBERCULOSIS": tuberculosis

        }

    })


# ===============================
# RUN SERVER
# ===============================

if __name__ == "__main__":

    app.run(
        debug=True
    )