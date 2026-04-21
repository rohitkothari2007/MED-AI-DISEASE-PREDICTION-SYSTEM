# MED-AI-DISEASE-PREDICTION-SYSTEM
MedAI is a full-stack AI-based lung disease prediction system that analyzes chest X-ray images using deep learning to detect Normal, Pneumonia, and Tuberculosis. It generates Grad-CAM heatmaps, medical explanations, downloadable reports, symptom-based predictions, and statistical dashboards.

MedAI — AI-Powered Automated Lung Disease Prediction System

MedAI is a full-stack AI-powered medical web application designed to assist in the early detection of lung diseases using chest X-ray images. The system integrates deep learning, image processing, and web technologies to provide accurate disease predictions along with visual explanations and detailed medical insights.

The primary objective of this project is to develop an intelligent diagnostic support system capable of analyzing chest X-ray images and predicting lung diseases such as NORMAL, PNEUMONIA, and TUBERCULOSIS. The system enhances transparency in AI predictions by generating Grad-CAM heatmaps, which visually highlight infected regions in the lungs.

The application is built using a Flask-based backend and a React.js frontend, enabling seamless communication between users and the AI model. Users can upload chest X-ray images through an interactive web interface, after which the system preprocesses the images by resizing them to standard dimensions (224×224 pixels) and normalizing pixel values before passing them to a trained Convolutional Neural Network (CNN) model.

Once the prediction is completed, the system provides:

Predicted disease label
Confidence percentage
Infection severity level
Medical explanation
Recommended medical actions
Heatmap visualization showing affected lung regions

To improve usability and traceability, all prediction results are securely stored in a database using SQLAlchemy with SQLite, allowing users to access historical reports and monitor diagnostic outcomes over time.

The system also includes an automated PDF report generation module, which produces structured downloadable medical reports containing prediction results, explanations, and heatmap images. Additionally, a statistics dashboard visualizes disease distribution trends using graphical charts, helping users analyze prediction patterns.

Beyond image-based diagnosis, the project also incorporates a symptom-based disease prediction module, where users can input symptoms to receive preliminary disease insights.

The application architecture integrates several advanced technologies including:

TensorFlow/Keras for deep learning model development
OpenCV for image preprocessing and heatmap visualization
Grad-CAM for explainable AI visualization
Flask for backend API development
React.js for frontend user interface
SQLAlchemy for database management
Recharts for statistical visualization

MedAI aims to improve early disease detection, assist healthcare professionals in clinical decision-making, and enhance accessibility to diagnostic tools, particularly in resource-limited environments where expert radiologists may not always be available.

This project demonstrates the practical application of artificial intelligence in healthcare, combining medical imaging, machine learning, and full-stack web development into a unified intelligent diagnostic platform.
