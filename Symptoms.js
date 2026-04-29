import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import "./Symptoms.css";

function Symptoms() {

  const [symptoms, setSymptoms] = useState("");
  const [result, setResult] = useState("");
  const [confidence, setConfidence] = useState("");
  const [explanation, setExplanation] = useState("");
  const [remedies, setRemedies] = useState([]);

  // Handle prediction
  const handlePrediction = async () => {

    if (!symptoms) {

      alert("Please enter symptoms.");
      return;

    }

    const symptomList =
      symptoms.split(",").map(s => s.trim());

    try {

      const response = await fetch(
        "http://127.0.0.1:5000/predict-symptom",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            symptoms: symptomList
          })
        }
      );

      const data = await response.json();

      setResult(data.prediction);
      setExplanation(data.explanation);
      setRemedies(data.remedies);

      if (data.confidence) {
        setConfidence(data.confidence);
      }

    }

    catch (error) {

      console.error(error);
      alert("Prediction failed.");

    }

  };

  return (

    <div className="dashboard">

      <div className="symptom-content">

        <div className="symptom-wrapper">

          <h1 className="page-title">
            Symptom Checker
          </h1>

          <p className="page-subtitle">
            Enter symptoms to predict possible disease.
          </p>

          {/* Input Card */}

          <div className="symptom-card">

            <textarea
              placeholder="Enter symptoms separated by commas (e.g., fever, cough)"
              value={symptoms}
              onChange={(e) =>
                setSymptoms(e.target.value)
              }
            />

            <button
              className="predict-button"
              onClick={handlePrediction}
            >
              Predict Disease
            </button>

          </div>

          {/* Result */}

          {result && (

            <div className="result-card">

              <h3>Prediction Result</h3>

              <p className="prediction-text">
                {result}
              </p>

              {confidence && (

                <p className="confidence-text">
                  Confidence: {confidence}
                </p>

              )}

            </div>

          )}

          {/* Detailed Explanation */}

          {explanation && (
            <div className="explanation-card">
              <h3>Detailed Explanation</h3>
              <p className="explanation-text">{explanation}</p>
            </div>
          )}

          {/* Recommended Steps */}

          {remedies && remedies.length > 0 && (
            <div className="recommendation-card">
              <h3>Recommended Steps & Remedies</h3>
              <ul>
                {remedies.map((remedy, index) => (
                  <li key={index}>{remedy}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Disclaimer */}

          <div className="disclaimer-card">

            ⚠ This tool provides predictions
            based on machine learning models
            and should not replace professional
            medical advice.

          </div>

        </div>

      </div>

    </div>

  );

}

export default Symptoms;