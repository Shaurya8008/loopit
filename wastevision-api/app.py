from flask import Flask, request, jsonify
from flask_cors import CORS
import base64
import os
import json
import re
import requests

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}})

# Native .env loader (no pip dependency needed)
if os.path.exists('.env'):
    with open('.env', 'r') as f:
        for line in f:
            if '=' in line and not line.strip().startswith('#'):
                key, value = line.strip().split('=', 1)
                os.environ[key] = value.strip()

GROQ_API_KEY = os.environ.get('GROQ_API_KEY')

WASTE_PROMPT = """
You are WasteVision — an expert waste analysis AI.
Analyze this waste image and respond ONLY with a JSON 
object, no extra text, no markdown, no backticks.

Return exactly this JSON structure:
{
  "waste_type": "plastic|metal|paper|glass|cardboard|organic|ewaste|trash",
  "confidence": <number 0-100>,
  "composition": {
    "<material>": <percentage as number>
  },
  "recyclability_score": <number 0-100>,
  "condition": "Good|Average|Poor",
  "estimated_value_per_kg": "<range in rupees e.g. ₹10-₹20>",
  "is_recyclable": <true|false>,
  "suggested_action": "<one line advice>",
  "top3": {
    "<waste_type_1>": "<confidence%>",
    "<waste_type_2>": "<confidence%>",
    "<waste_type_3>": "<confidence%>"
  }
}

Rules:
- composition percentages must add up to 100
- be specific about waste type
- suggested_action should be practical
- base value on Indian recycling market rates
"""

@app.route('/health', methods=['GET'])
def health():
    return jsonify({
        "status": "WasteVision API running",
        "model" : "Groq LLaMA 4 Scout 17B Vision",
        "version": "3.0"
    })

@app.route('/analyze', methods=['POST'])
def analyze():
    if 'image' not in request.files:
        return jsonify({"error": "No image provided"}), 400

    image_file = request.files['image']
    image_data = image_file.read()
    
    # Convert to base64
    image_b64  = base64.b64encode(image_data).decode('utf-8')
    mime_type  = image_file.content_type or 'image/jpeg'

    try:
        # Call Groq Vision via REST API (LLaMA 4 Scout)
        headers = {
            "Authorization": f"Bearer {GROQ_API_KEY}",
            "Content-Type": "application/json"
        }
        
        payload = {
            "model": "meta-llama/llama-4-scout-17b-16e-instruct",
            "messages": [
                {
                    "role": "user",
                    "content": [
                        {"type": "text", "text": WASTE_PROMPT},
                        {
                            "type": "image_url",
                            "image_url": {
                                "url": f"data:{mime_type};base64,{image_b64}"
                            }
                        }
                    ]
                }
            ],
            "temperature": 0.1,
            "max_completion_tokens": 1024
        }
        
        response = requests.post(
            "https://api.groq.com/openai/v1/chat/completions",
            headers=headers,
            json=payload,
            timeout=30
        )
        response_data = response.json()
        
        if response.status_code != 200:
            raise Exception(f"Groq API Error: {response_data}")

        # Parse response
        raw_text = response_data["choices"][0]["message"]["content"].strip()
        
        # Clean any accidental markdown
        raw_text = re.sub(
            r'```json|```', '', raw_text
        ).strip()

        result = json.loads(raw_text)

        return jsonify({
            "success" : True,
            "analysis": result
        })

    except json.JSONDecodeError as e:
        return jsonify({
            "success" : False,
            "error"   : "Failed to parse AI response",
            "raw"     : raw_text if 'raw_text' in dir() else str(e)
        }), 500

    except Exception as e:
        return jsonify({
            "success": False,
            "error"  : str(e)
        }), 500

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5003))
    print(f"🔬 WasteVision API starting on port {port}")
    print(f"🤖 Model: LLaMA 4 Scout 17B Vision (Groq)")
    print(f"🔑 API Key loaded: {'Yes' if GROQ_API_KEY else 'NO - CHECK .env!'}")
    app.run(host='0.0.0.0', port=port, debug=False)
