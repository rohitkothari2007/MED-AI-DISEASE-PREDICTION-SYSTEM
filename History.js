import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function History() {

  const [history, setHistory] = useState([]);

  useEffect(() => {

    fetch(
      "http://127.0.0.1:5000/history?user_id=1"
    )
      .then(response => response.json())
      .then(data => {

        console.log("History Data:", data);

        // Show newest first
        const sorted = data.reverse();

        setHistory(sorted);

      })
      .catch(error => {

        console.error("History Fetch Error:", error);

      });

  }, []);



  return (

    <div style={{ padding: "20px" }}>

      <h2
        style={{
          marginBottom: "25px",
          color: "#2c3e50"
        }}
      >
        Prediction History
      </h2>


      {history.length === 0 ? (

        <p>No prediction history available</p>

      ) : (

        history.map((item, index) => (

          <div
            key={index}
            style={{

              border: "1px solid #ddd",

              borderRadius: "12px",

              padding: "20px",

              marginBottom: "25px",

              backgroundColor: "#ffffff",

              boxShadow:
                "0 2px 8px rgba(0,0,0,0.05)"

            }}
          >

            {/* Disease Title */}

            <h3
              style={{
                color: "#34495e"
              }}
            >
              Disease: {item.disease}
            </h3>


            {/* Confidence */}

            <p>
              <strong>Confidence:</strong>{" "}
              {item.confidence}%
            </p>


            {/* Severity */}

            <p>
              <strong>Severity:</strong>{" "}
              <span
                style={{
                  color:
                    item.severity === "HIGH"
                      ? "red"
                      : item.severity === "MEDIUM"
                      ? "orange"
                      : "green"
                }}
              >
                {item.severity}
              </span>
            </p>


            {/* Explanation */}

            <p>
              <strong>Explanation:</strong>
            </p>

            <p>
              {item.explanation}
            </p>


            {/* Recommendation */}

            <p>
              <strong>Recommendation:</strong>
            </p>

            <p>
              {item.recommendation}
            </p>


            {/* Heatmap */}

            {item.heatmap && (

              <div
                style={{
                  marginTop: "15px"
                }}
              >

                <h4>
                  Heatmap Visualization
                </h4>

                <img
                  src={
                    "http://127.0.0.1:5000" +
                    item.heatmap
                  }
                  alt="Heatmap"
                  width="260"
                  style={{
                    borderRadius: "8px",
                    border: "1px solid #ccc"
                  }}
                />

              </div>

            )}


            {/* Date */}

            <p
              style={{
                marginTop: "12px"
              }}
            >
              <strong>Date:</strong>{" "}
              {item.date}
            </p>


            {/* 🔵 NEW BUTTON */}

            <Link
              to={`/report/${item.id}`}
              style={{

                display: "inline-block",

                marginTop: "15px",

                padding: "8px 14px",

                backgroundColor: "#007bff",

                color: "white",

                textDecoration: "none",

                borderRadius: "6px",

                fontSize: "14px"

              }}
            >

              View Full Report

            </Link>


          </div>

        ))

      )}

    </div>

  );

}

export default History;