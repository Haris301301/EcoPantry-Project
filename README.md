# 🥗 EcoPantry - AI Fridge Scanner

> **Turn Leftovers into Culinary Masterpieces.** > Powered by **Google Gemini 1.5 Pro** & **React**.

## 💡 Inspiration
Every year, 1.3 billion tons of food is wasted globally. As students, we often stare at a fridge full of random ingredients, unsure what to cook. We built **EcoPantry** to bridge the gap between "what I have" and "what I can eat," reducing food waste one meal at a time.

## 🚀 What it does
EcoPantry is an intelligent web application that:
1.  **Scans** your fridge or pantry using computer vision.
2.  **Identifies** ingredients automatically using **Google Gemini Vision**.
3.  **Generates** personalized, delicious recipes based ONLY on what you have.
4.  **Visualizes** the recipes with images so you know what to expect.

## ⚙️ How we built it
* **Frontend:** React + Vite + Tailwind CSS (Responsive & Modern UI).
* **Backend:** Python Flask (Handling API requests).
* **AI Core:** Google Gemini 1.5 Pro (via Google Generative AI SDK).
* **Image Search:** Custom Bing Search Algorithm for accurate recipe thumbnails.

## 🛠️ Installation

### 1. Backend (Python)
```bash
cd backend
pip install -r requirements.txt
# Create a .env file and add your GOOGLE_API_KEY
python app.py