from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.pdfbase.pdfmetrics import stringWidth
from reportlab.pdfgen import canvas
from reportlab.platypus import Paragraph


OUT = Path(__file__).resolve().parents[1] / "public" / "Deepak_Kumar_CV.pdf"
W, H = A4
GREEN = colors.HexColor("#087F5B")
PALE = colors.HexColor("#EAF7F1")
DARK = colors.HexColor("#172033")
GRAY = colors.HexColor("#5C6473")


projects = [
    ("Portfolio Website", "Next.js, React, Tailwind CSS", "Responsive personal portfolio showcasing skills, education and software projects.", "https://github.com/deepakrajraj008-spec/deeepak-portfolio", "https://deeepak-porfolio.vercel.app"),
    ("AI Face Attendance", "Python, Flask, OpenCV", "AI-powered attendance app that detects and recognises faces in real time and automates attendance logging.", "https://github.com/deepakrajraj008-spec/automated-face-attandance-pro", "https://automated-face-attandance-pro.onrender.com/"),
    ("ID Card Generator", "HTML, CSS, JavaScript", "Creates a polished ID card from entered details directly in the browser.", "https://github.com/deepakrajraj008-spec/ID-Card-Generator", "https://deepakrajraj008-spec.github.io/ID-Card-Generator/"),
    ("Bakery Website", "HTML, CSS, JavaScript", "Responsive bakery website with a clean, modern interface.", "https://github.com/deepakrajraj008-spec/Bakery-Website", "https://deeepak-portfolio-bws7.vercel.app"),
    ("Calculator", "HTML, CSS, JavaScript", "Browser-based calculator with a responsive interface.", "https://github.com/deepakrajraj008-spec/CALCULATOR", "https://deepakrajraj008-spec.github.io/CALCULATOR/"),
    ("Games", "HTML, CSS, JavaScript", "Collection of browser games built with JavaScript.", "https://github.com/deepakrajraj008-spec/Games", "https://deepakrajraj008-spec.github.io/Games/"),
    ("Image Resizer", "HTML, CSS, JavaScript", "Resizes and downloads images directly in the browser.", "https://github.com/deepakrajraj008-spec/Image-Resizer", "https://image-resizer-chi-two.vercel.app"),
    ("Data Visualizer", "Python, Flask, SQLite, JavaScript", "Transforms academic and raw data into clear, interactive charts.", "https://github.com/deepakrajraj008-spec/Data-Visualizer", "https://data-visualizer-teal.vercel.app"),
    ("NoteFlix", "React, Firebase, Vercel", "Student resource library for organising and sharing study files.", "https://github.com/deepakrajraj008-spec/noteflix", "https://noteflix-delta.vercel.app"),
    ("Crop Price Forecasting", "HTML, JavaScript, API", "Explores mandi price information for crops across states.", "https://github.com/deepakrajraj008-spec/Crop-Price-Forcasting", "https://crop-price-forcasting.vercel.app"),
    ("Smart PDF Maker", "Python, Flask, HTML, JavaScript", "Web tool for creating and managing PDF documents.", "https://github.com/deepakrajraj008-spec/smart-pdf-maker-", "https://smart-pdf-maker.onrender.com/"),
    ("Video Clipper", "Python, FFmpeg, Shell", "Cuts long videos into short vertical or custom clips with headings and thumbnails.", "https://github.com/deepakrajraj008-spec/VIDEO-CLIPPER", ""),
]


styles = getSampleStyleSheet()
name_style = ParagraphStyle("name", parent=styles["Normal"], fontName="Helvetica-Bold", fontSize=25, leading=28, textColor=DARK)
role_style = ParagraphStyle("role", parent=styles["Normal"], fontName="Helvetica-Bold", fontSize=10.5, leading=13, textColor=GREEN)
contact_style = ParagraphStyle("contact", parent=styles["Normal"], fontName="Helvetica", fontSize=8.5, leading=11, textColor=GRAY)
section_style = ParagraphStyle("section", parent=styles["Normal"], fontName="Helvetica-Bold", fontSize=11, leading=13, textColor=GREEN)
project_style = ParagraphStyle("project", parent=styles["Normal"], fontName="Helvetica-Bold", fontSize=9.5, leading=11.5, textColor=DARK)
tech_style = ParagraphStyle("tech", parent=styles["Normal"], fontName="Helvetica-Bold", fontSize=7.5, leading=9, textColor=GREEN)
body_style = ParagraphStyle("body", parent=styles["Normal"], fontName="Helvetica", fontSize=8.5, leading=10.5, textColor=GRAY)
small_style = ParagraphStyle("small", parent=styles["Normal"], fontName="Helvetica", fontSize=8, leading=10, textColor=GRAY)


def draw_section(c, title, y):
    c.setFillColor(GREEN)
    c.setFont("Helvetica-Bold", 11)
    c.drawString(15 * mm, y, title.upper())
    c.setStrokeColor(colors.HexColor("#CEDFD7"))
    c.setLineWidth(0.7)
    c.line(15 * mm, y - 2, W - 15 * mm, y - 2)
    return y - 7 * mm


def fit_height(p, width):
    w, h = p.wrap(width, 1000)
    return h


def draw_project(c, name, tech, description, github_link, live_link, y):
    left = 15 * mm
    right = W - 15 * mm
    width = right - left
    c.setFillColor(PALE)
    c.roundRect(left, y - 19 * mm, width, 17 * mm, 2 * mm, fill=1, stroke=0)

    title = Paragraph(name, project_style)
    tw, th = title.wrap(width - 4 * mm, 20)
    title.drawOn(c, left + 3 * mm, y - 7 * mm)

    tech_text = Paragraph(tech, tech_style)
    tech_text.wrapOn(c, width - 6 * mm, 20)
    tech_text.drawOn(c, left + 3 * mm, y - 11 * mm)

    desc = Paragraph(description, body_style)
    desc.wrapOn(c, width - 6 * mm, 20)
    desc.drawOn(c, left + 3 * mm, y - 15.5 * mm)

    c.setFillColor(GREEN)
    c.setFont("Helvetica-Bold", 7)
    github_x = right - 3 * mm - stringWidth("GitHub", "Helvetica-Bold", 7)
    c.drawString(github_x, y - 3.5 * mm, "GitHub")
    c.linkURL(github_link, (github_x - 1 * mm, y - 5 * mm, right - 2 * mm, y - 1 * mm), relative=1)

    if live_link:
        live_x = github_x - 35 * mm
        c.drawString(live_x, y - 3.5 * mm, "Live Demo")
        c.linkURL(live_link, (live_x - 1 * mm, y - 5 * mm, live_x + 18 * mm, y - 1 * mm), relative=1)

    return y - 21 * mm


def main():
    OUT.parent.mkdir(parents=True, exist_ok=True)
    c = canvas.Canvas(str(OUT), pagesize=A4)
    c.setTitle("Deepak Kumar - CV")
    c.setAuthor("Deepak Kumar")

    # Page 1
    c.setFillColor(DARK)
    c.rect(0, H - 42 * mm, W, 42 * mm, fill=1, stroke=0)
    c.setFillColor(colors.white)
    c.setFont("Helvetica-Bold", 25)
    c.drawString(15 * mm, H - 20 * mm, "DEEPAK KUMAR")
    c.setFillColor(colors.HexColor("#88D8BE"))
    c.setFont("Helvetica-Bold", 10.5)
    c.drawString(15 * mm, H - 27 * mm, "Aspiring Full Stack Developer | B.Tech Computer Science Student")
    c.setFillColor(colors.white)
    c.setFont("Helvetica", 8)
    c.drawString(15 * mm, H - 34 * mm, "Lucknow, Uttar Pradesh, India  |  +91 91429 64916  |  deepakrajraj008@gmail.com")
    c.drawString(15 * mm, H - 38 * mm, "linkedin.com/in/deepak-kumar-a86022392  |  github.com/deepakrajraj008-spec")

    y = H - 49 * mm
    y = draw_section(c, "Summary", y)
    summary = ("Second-year B.Tech Computer Science student interested in web development and programming. "
               "I build practical applications using HTML, CSS, JavaScript, Python, Flask and OpenCV, and I am "
               "actively expanding my full-stack development skills.")
    p = Paragraph(summary, body_style)
    p.wrapOn(c, W - 30 * mm, 30 * mm)
    p.drawOn(c, 15 * mm, y - 12 * mm)
    y -= 19 * mm

    y = draw_section(c, "Education", y)
    for title, detail, meta in [
        ("B.Tech in Computer Science (Pursuing) - 2nd Year", "SR Institute of Management and Technology, AKTU, Lucknow", "Pursuing"),
        ("Intermediate (Class 12)", "S.M. Inter College, Hajipur, Vaishali - BSEB", "80%"),
        ("Matriculation (Class 10)", "S.A. International Public School, Silao, Nalanda - CBSE", "82%"),
    ]:
        c.setFillColor(DARK)
        c.setFont("Helvetica-Bold", 8.5)
        c.drawString(15 * mm, y, title)
        c.setFillColor(GREEN)
        c.setFont("Helvetica-Bold", 8)
        c.drawRightString(W - 15 * mm, y, meta)
        c.setFillColor(GRAY)
        c.setFont("Helvetica", 8)
        c.drawString(15 * mm, y - 4 * mm, detail)
        y -= 10 * mm

    y -= 2 * mm
    y = draw_section(c, "Technical Skills", y)
    skills = [
        ("Languages", "Python, JavaScript, HTML5, CSS3, C (learning)"),
        ("Frameworks", "Flask, OpenCV"),
        ("Tools", "Git, GitHub, GitHub Pages, Render, Vercel"),
    ]
    for label, value in skills:
        c.setFillColor(DARK)
        c.setFont("Helvetica-Bold", 8.5)
        c.drawString(15 * mm, y, label)
        c.setFillColor(GRAY)
        c.setFont("Helvetica", 8.5)
        c.drawString(48 * mm, y, value)
        y -= 6 * mm

    y -= 3 * mm
    y = draw_section(c, "Projects", y)
    for project in projects[:6]:
        y = draw_project(c, *project, y)

    c.showPage()

    # Page 2
    c.setFillColor(DARK)
    c.rect(0, H - 24 * mm, W, 24 * mm, fill=1, stroke=0)
    c.setFillColor(colors.white)
    c.setFont("Helvetica-Bold", 16)
    c.drawString(15 * mm, H - 15 * mm, "DEEPAK KUMAR")
    c.setFillColor(colors.HexColor("#88D8BE"))
    c.setFont("Helvetica", 8)
    c.drawRightString(W - 15 * mm, H - 15 * mm, "Projects")

    y = H - 33 * mm
    y = draw_section(c, "Projects (continued)", y)
    for project in projects[6:]:
        y = draw_project(c, *project, y)

    y -= 3 * mm
    y = draw_section(c, "Training", y)
    c.setFillColor(DARK)
    c.setFont("Helvetica-Bold", 8.5)
    c.drawString(15 * mm, y, "Web Designing Workshop")
    c.setFillColor(GREEN)
    c.setFont("Helvetica-Bold", 8)
    c.drawRightString(W - 15 * mm, y, "Completed")
    c.setFillColor(GRAY)
    c.setFont("Helvetica", 8)
    c.drawString(15 * mm, y - 5 * mm, "Built calculator, ID card generator, games and bakery website using HTML, CSS and JavaScript.")

    c.setFillColor(colors.HexColor("#75808F"))
    c.setFont("Helvetica", 7.5)
    c.drawCentredString(W / 2, 8 * mm, "deepakrajraj008@gmail.com  |  +91 91429 64916  |  github.com/deepakrajraj008-spec")
    c.save()


if __name__ == "__main__":
    main()
