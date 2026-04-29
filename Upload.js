import React, { useState } from "react";

function Upload() {

  const [selectedFile, setSelectedFile] =
    useState(null);

  const [preview, setPreview] =
    useState(null);

  const [result, setResult] =
    useState(null);


  // ==========================
  // FILE SELECT
  // ==========================

  const handleFileChange = (event) => {

    const file = event.target.files[0];

    if (file) {

      setSelectedFile(file);

      setPreview(

        URL.createObjectURL(file)

      );

    }

  };


  // ==========================
  // UPLOAD IMAGE
  // ==========================

  const handleUpload = async () => {

    if (!selectedFile) {

      alert(
        "Please select an image first"
      );

      return;

    }

    const formData = new FormData();

    formData.append(
      "file",
      selectedFile
    );

    formData.append(
      "user_id",
      1
    );

    try {

      const response = await fetch(

        "http://127.0.0.1:5000/predict-image",

        {

          method: "POST",

          body: formData

        }

      );

      const data = await response.json();

      console.log(
        "Prediction Result:",
        data
      );

      setResult(data);

    }

    catch (error) {

      console.error(

        "Upload Error:",

        error

      );

      alert(

        "Prediction failed"

      );

    }

  };


  return (

    <div style={{ padding: "20px" }}>

      <h1>
        Upload Chest X-ray
      </h1>


      {/* FILE SELECT */}

      <input

        type="file"

        accept="image/*"

        onChange={handleFileChange}

      />


      {/* IMAGE PREVIEW */}

      {preview && (

        <div style={{ marginTop: "20px" }}>

          <h3>
            Selected Image
          </h3>

          <img

            src={preview}

            alt="Preview"

            width="250"

            style={{

              borderRadius: "10px"

            }}

          />

        </div>

      )}


      {/* UPLOAD BUTTON */}

      <button

        onClick={handleUpload}

        style={{

          marginTop: "20px",

          padding: "12px 25px",

          backgroundColor: "#2e5bff",

          color: "white",

          border: "none",

          borderRadius: "8px",

          cursor: "pointer"

        }}

      >

        Upload & Predict

      </button>


      {/* RESULT / ERROR */}

      {result && result.error && (
        <div style={{ marginTop: "30px", color: "red" }}>
          <h2>Error</h2>
          <p>{result.error}</p>
        </div>
      )}

      {result && !result.error && (

        <div style={{ marginTop: "30px" }}>

          <h2>
            Prediction Result
          </h2>


          <p>

            <strong>Disease:</strong>

            {" "}

            {result.disease}

          </p>


          <p>

            <strong>Confidence:</strong>

            {" "}

            {result.confidence}%

          </p>


          {/* INFECTION % */}

          {result.infection_percent && (

            <p>

              <strong>

                Affected Area:

              </strong>

              {" "}

              {result.infection_percent}%

            </p>

          )}


          {/* SEVERITY */}

          {result.severity && (

            <p>

              <strong>

                Severity:

              </strong>

              {" "}

              {result.severity}

            </p>

          )}


          {/* EXPLANATION */}

          {result.explanation && (

            <div>

              <p>

                <strong>

                  Explanation:

                </strong>

              </p>

              <p>

                {result.explanation}

              </p>

            </div>

          )}


          {/* RECOMMENDATION */}

          {result.recommendation && (

            <div>

              <p>

                <strong>

                  Recommendation:

                </strong>

              </p>

              <p>

                {result.recommendation}

              </p>

            </div>

          )}


          {/* HEATMAP */}

          {result.heatmap && (

            <div style={{ marginTop: "20px" }}>

              <h3>
                Heatmap Visualization
              </h3>

              <img

                src={

                  "http://127.0.0.1:5000" +

                  result.heatmap

                }

                alt="Heatmap"

                width="260"

                style={{

                  borderRadius: "10px"

                }}

              />

            </div>

          )}

        </div>

      )}

    </div>

  );

}

export default Upload;