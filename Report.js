import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import "./Report.css";

function Report() {

  const { id } = useParams();

  const [report, setReport] = useState(null);

  useEffect(() => {

    fetch(
      `http://127.0.0.1:5000/report/${id}`
    )
      .then(res => res.json())
      .then(data => {

        console.log("Report Data:", data);

        setReport(data);

      })
      .catch(error => {

        console.error("Report Fetch Error:", error);

      });

  }, [id]);



  if (!report) {

    return <h2>Loading...</h2>;

  }

  return (

    <div className="main-content">

      <h1>
        Medical Prediction Report
      </h1>

      <div className="report-box">

        {/* Report ID */}

        <p>
          <strong>Report ID:</strong>{" "}
          {report.id}
        </p>


        {/* Disease */}

        <p>
          <strong>Disease:</strong>{" "}
          <span style={{ color: "green" }}>
            {report.disease}
          </span>
        </p>


        {/* Confidence */}

        <p>
          <strong>Confidence:</strong>{" "}
          {report.confidence}%
        </p>


        {/* Severity */}

        <p>
          <strong>Severity:</strong>{" "}
          {report.severity}
        </p>


        {/* Date */}

        <p>
          <strong>Date:</strong>{" "}
          {report.date}
        </p>


        {/* Explanation */}

        <p>
          <strong>Explanation:</strong>
        </p>

        <p>
          {report.explanation}
        </p>


        {/* Recommendation */}

        <p>
          <strong>Recommendation:</strong>
        </p>

        <p>
          {report.recommendation}
        </p>


        {/* Heatmap */}

        <h3 style={{ marginTop: "20px" }}>
          🧠 Affected Area Heatmap
        </h3>

        {report.heatmap && (

          <img
            src={
              "http://127.0.0.1:5000" +
              report.heatmap
            }
            alt="Heatmap"
            width="300"
            style={{
              borderRadius: "10px",
              border: "2px solid #ccc"
            }}
          />

        )}


        {/* Download Button */}

        <br /><br />

        <a
          href={
            `http://127.0.0.1:5000/download-report/${id}`
          }
        >

          <button className="download-btn">

            Download PDF Report

          </button>

        </a>

      </div>

    </div>

  );

}

export default Report;