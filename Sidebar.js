import React from "react";
import { Link } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {

  return (

    <div className="sidebar">

      <h2 className="logo">
        🩺 MedAI
      </h2>

      <ul>

        <li>
          <Link to="/dashboard">
            🏠 Dashboard
          </Link>
        </li>

        <li>
          <Link to="/upload">
            📷 Upload X-ray
          </Link>
        </li>

        <li>
          <Link to="/symptoms">
            🩺 Symptom Checker
          </Link>
        </li>

        <li>
          <Link to="/history">
            📜 History
          </Link>
        </li>

        <li>
          <Link to="/reminders">
            🔔 Reminders
          </Link>
        </li>

        <li>
          <Link to="/statistics">
            📈 Statistics
          </Link>
        </li>

        <li>
          <Link to="/profile">
            👤 Profile
          </Link>
        </li>

        <li>
          <Link to="/how-it-works">
            ℹ️ How It Works
          </Link>
        </li>

        <li>
          <Link to="/disclaimer">
            ⚠️ Disclaimer
          </Link>
        </li>

      </ul>

    </div>

  );

}

export default Sidebar;