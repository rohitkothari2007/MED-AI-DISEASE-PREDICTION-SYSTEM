import React, { useState } from "react";
import "./Disclaimer.css";

function Disclaimer() {

  const [accepted, setAccepted] = useState(false);

  return (

    <div className="disclaimer-wrapper">

      <div className="disclaimer-card">

        <h1 className="disclaimer-title">
          ⚠️ Medical Disclaimer
        </h1>

        <p className="disclaimer-subtitle">
          Please read the following information carefully before using the system.
        </p>

        {/* Section 1 */}

        <div className="disclaimer-section">

          <h3>🩺 Medical Advice Notice</h3>

          <p>
            This system uses Artificial Intelligence to provide disease
            predictions based on chest X-ray images and symptoms.
            These predictions are generated automatically and
            should NOT be considered professional medical advice.
          </p>

        </div>

        {/* Section 2 */}

        <div className="disclaimer-section">

          <h3>🤖 AI Limitations</h3>

          <p>
            The AI models used in this application may produce
            incorrect or incomplete predictions. Results depend on
            the quality of input data and model accuracy.
            Always consult a qualified healthcare professional
            before making medical decisions.
          </p>

        </div>

        {/* Section 3 */}

        <div className="disclaimer-section emergency">

          <h3>🚨 Emergency Warning</h3>

          <p>
            If you are experiencing severe symptoms,
            chest pain, breathing difficulty,
            or any medical emergency,
            immediately contact a licensed doctor
            or emergency medical service.
          </p>

        </div>

        {/* Section 4 */}

        <div className="disclaimer-section">

          <h3>🔒 Privacy & Data Usage</h3>

          <p>
            Uploaded data such as X-ray images and symptoms
            are processed for prediction purposes only.
            The system is designed to maintain privacy
            and confidentiality of user information.
          </p>

        </div>

        {/* Agreement */}

        <div className="agreement-box">

          <input
            type="checkbox"
            id="agree"
            checked={accepted}
            onChange={() => setAccepted(!accepted)}
          />

          <label htmlFor="agree">
            I understand that this system does not replace
            professional medical consultation.
          </label>

        </div>

        {/* Button */}

        <button
          className={`continue-btn ${accepted ? "active" : ""}`}
          disabled={!accepted}
        >

          Continue to Dashboard

        </button>

      </div>

    </div>

  );

}

export default Disclaimer;