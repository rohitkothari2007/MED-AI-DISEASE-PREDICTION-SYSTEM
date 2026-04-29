from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Image
)

from reportlab.lib.styles import getSampleStyleSheet

import os


# ===============================
# TEXT MEDICAL REPORT GENERATOR
# ===============================

def generate_medical_report(
    disease,
    confidence
):

    if disease == "TUBERCULOSIS":

        explanation = (
            "The X-ray shows abnormal lung density "
            "consistent with tuberculosis infection. "
            "Dense infiltrates may indicate bacterial growth."
        )

        severity = "HIGH"

        recommendation = (
            "Immediate medical consultation recommended. "
            "Further testing such as sputum analysis required."
        )


    elif disease == "PNEUMONIA":

        explanation = (
            "The X-ray shows cloudy lung regions "
            "suggestive of pneumonia infection."
        )

        severity = "MEDIUM"

        recommendation = (
            "Consult a physician. Antibiotic treatment "
            "may be required."
        )


    else:

        explanation = (
            "The lungs appear clear with "
            "no major abnormalities detected."
        )

        severity = "LOW"

        recommendation = (
            "Maintain healthy lifestyle "
            "and routine checkups."
        )


    return {

        "explanation": explanation,

        "severity": severity,

        "recommendation": recommendation

    }



# ===============================
# PDF REPORT GENERATOR
# ===============================

def generate_pdf_report(report):

    styles = getSampleStyleSheet()

    os.makedirs("reports", exist_ok=True)

    filename = f"report_{report.id}.pdf"

    filepath = os.path.join(
        "reports",
        filename
    )

    elements = []

    elements.append(
        Paragraph(
            "MEDICAL AI REPORT",
            styles["Title"]
        )
    )

    elements.append(
        Spacer(1, 12)
    )

    elements.append(
        Paragraph(
            f"<b>Report ID:</b> {report.id}",
            styles["Normal"]
        )
    )

    elements.append(
        Paragraph(
            f"<b>Disease:</b> {report.disease}",
            styles["Normal"]
        )
    )

    elements.append(
        Paragraph(
            f"<b>Confidence:</b> {report.confidence}%",
            styles["Normal"]
        )
    )

    elements.append(
        Paragraph(
            f"<b>Severity:</b> {report.severity}",
            styles["Normal"]
        )
    )

    elements.append(
        Spacer(1, 12)
    )

    elements.append(
        Paragraph(
            f"<b>Explanation:</b> {report.explanation}",
            styles["Normal"]
        )
    )

    elements.append(
        Spacer(1, 12)
    )

    elements.append(
        Paragraph(
            f"<b>Recommendation:</b> {report.recommendation}",
            styles["Normal"]
        )
    )

    elements.append(
        Spacer(1, 12)
    )

    # Add Heatmap Image

    if report.heatmap_path:

        heatmap_file = report.heatmap_path.replace(
            "/heatmap/",
            "heatmaps/"
        )

        if os.path.exists(heatmap_file):

            elements.append(
                Image(
                    heatmap_file,
                    width=200,
                    height=200
                )
            )

    elements.append(
        Spacer(1, 20)
    )

    elements.append(
        Paragraph(
            "<b>Disclaimer:</b> "
            "This AI assists diagnosis only. "
            "Consult a licensed doctor.",
            styles["Normal"]
        )
    )

    doc = SimpleDocTemplate(filepath)

    doc.build(elements)

    return filepath