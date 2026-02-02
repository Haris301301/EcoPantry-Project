import os
import json
from flask import Flask, request, jsonify
from flask_cors import CORS
import google.generativeai as genai
from dotenv import load_dotenv
import PIL.Image

# 1. Load Environment Variables
load_dotenv()

# 2. Setup Flask & CORS (Biar frontend bisa akses)
app = Flask(__name__)
CORS(app)

# 3. Konfigurasi Gemini (SUDAH DIPERBAIKI)
# Mengambil value dari variabel bernama "GOOGLE_API_KEY" di file .env
api_key = os.getenv("GOOGLE_API_KEY")

if not api_key:
    print("ERROR: API Key belum dipasang di .env!")

genai.configure(api_key=api_key)

# --- MODEL CONFIGURATION ---
# Menggunakan Gemini 2.5 Flash (Sesuai permintaan user)
model = genai.GenerativeModel('gemini-2.5-flash')

@app.route('/analyze', methods=['POST'])
def analyze_image():
    if 'image' not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    file = request.files['image']
    img = PIL.Image.open(file)

    # --- PROMPT ENGINEERING ---
    prompt = """
    Kamu adalah EcoPantry AI, ahli masak anti-food-waste.
    Tugasmu:
    1. Identifikasi semua bahan makanan yang terlihat di foto ini.
    2. Sarankan 3 resep masakan yang BISA dimasak menggunakan bahan-bahan tersebut.
    3. Output HARUS dalam format JSON murni (tanpa markdown ```json).
    
    Format JSON yang WAJIB diikuti persis:
    {
        "detectedIngredients": [
            {"name": "Nama Bahan (Inggris)", "quantity": "Estimasi jumlah (misal: 2 pcs, 500g)"}
        ],
        "recipes": [
            {
                "id": 1,
                "title": "Nama Masakan (Inggris)",
                "cookTime": "Waktu masak (misal: 15 min)",
                "calories": "Kalori (misal: 320 cal)",
                "difficulty": "Easy/Medium/Hard",
                "ingredients": ["Bahan 1", "Bahan 2", "Bahan 3"]
            }
        ]
    }
    
    Jangan tambahkan teks pembuka/penutup, hanya JSON object.
    """

    try:
        # Kirim ke Gemini
        response = model.generate_content([prompt, img])
        
        # Bersihkan response (kadang Gemini nambahin backticks ```json)
        clean_text = response.text.replace("```json", "").replace("```", "").strip()
        
        # Parse jadi JSON beneran
        data = json.loads(clean_text)
        
        return jsonify(data)

    except Exception as e:
        print("Error:", e)
        return jsonify({"error": "Gagal menganalisa gambar", "details": str(e)}), 500

if __name__ == '__main__':
    # Jalan di port 5000
    app.run(debug=True, port=5000)