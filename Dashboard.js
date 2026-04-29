import React from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {

  const navigate = useNavigate();

  return (

    <div className="dashboard">

      <div className="content">

        <h1 className="welcome-text">
          Welcome back 👋
        </h1>

        <p className="subtitle">
          Monitor your health insights and predictions here.
        </p>

        <div className="card-container">

          {/* Upload Card */}

          <div
            className="card"
            onClick={() => navigate("/upload")}
          >

            <h3>📷 Upload X-ray</h3>

            <p>
              Upload chest X-ray images
              for disease detection.
            </p>

          </div>

          {/* Symptom Card */}

          <div
            className="card"
            onClick={() => navigate("/symptoms")}
          >

            <h3>🩺 Symptom Checker</h3>

            <p>
              Enter symptoms and
              get disease predictions.
            </p>

          </div>

          {/* History Card */}

          <div
            className="card"
            onClick={() => navigate("/history")}
          >

            <h3>📜 View History</h3>

            <p>
              Check previous
              prediction results.
            </p>

          </div>

          {/* Statistics Card */}

          <div
            className="card"
            onClick={() => navigate("/statistics")}
          >

            <h3>📈 Statistics</h3>

            <p>
              Analyze trends and
              prediction insights.
            </p>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Dashboard;