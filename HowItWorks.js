import React from "react";
import "./HowItWorks.css";

function HowItWorks() {

  const steps = [

    {
      title: "Upload Data",
      description:
        "Upload chest X-ray images or enter symptoms into the system."
    },

    {
      title: "Data Processing",
      description:
        "System preprocesses the data before prediction."
    },

    {
      title: "AI Prediction",
      description:
        "Machine learning models analyze the input."
    },

    {
      title: "Display Results",
      description:
        "Predicted disease results are displayed."
    },

    {
      title: "Save History",
      description:
        "All predictions are stored securely."
    },

    {
      title: "Generate Insights",
      description:
        "Statistics and insights are generated."
    }

  ];

  return (

    <div className="page-wrapper">

      <h1 className="page-title">
        How the System Works
      </h1>

      <p className="page-subtitle">
        Understand how the automated disease prediction system works step-by-step.
      </p>

      <div className="steps-container">

        {steps.map((step, index) => (

          <div
            className="step-card"
            key={index}
          >

            <div className="step-number">
              {index + 1}
            </div>

            <h3>
              {step.title}
            </h3>

            <p>
              {step.description}
            </p>

          </div>

        ))}

      </div>

    </div>

  );

}

export default HowItWorks;