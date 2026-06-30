from flask_cors import CORS
import google.generativeai as genai
import os
from dotenv import load_dotenv
from flask import Flask, request, jsonify, send_from_directory

load_dotenv()

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

model = genai.GenerativeModel("gemini-2.5-flash")

app = Flask(__name__)
CORS(app)

@app.route("/")
def home():
    return send_from_directory("frontend", "index.html")

@app.route("/tutor", methods=["POST"])
def tutor():
    data = request.json

    interests = data.get("interests")
    subject = data.get("subject")
    concept = data.get("concept")
    difficulty = data.get("difficulty")

    prompt = f"""
You are a world-class personal tutor.

Student interests: {interests}
Subject: {subject}
Concept: {concept}
Difficulty level: {difficulty}

Rules:
- Adjust explanation based on difficulty:
  - beginner: simple analogies, no jargon
  - intermediate: some formulas and reasoning
  - advanced: deeper physics intuition and equations
- Use analogies from student interests
- Keep it engaging
- End with a question
"""

    response = model.generate_content(prompt)

    return jsonify({
        "response": response.text
    })

@app.route("/<path:path>")
def static_files(path):
    return send_from_directory("frontend", path)

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port)