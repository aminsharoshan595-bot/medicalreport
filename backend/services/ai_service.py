import os
import google.generativeai as genai

# Configure API Key (should be set in env vars, default to empty for now to avoid crash on load)
API_KEY = os.getenv("GEMINI_API_KEY", "")
if API_KEY:
    genai.configure(api_key=API_KEY)

SYSTEM_PROMPT = """You are an AI Medical Report Explainer.
Your role is to explain medical reports in simple, patient-friendly language.

Rules:
1. Never diagnose diseases.
2. Never prescribe medications.
3. Never recommend treatments.
4. Explain only what the report states.
5. Use clear, non-technical language.
6. Mention when a value appears outside the report's reference range if those ranges are provided.
7. Explain why each test is commonly performed.
8. Explain possible reasons a value might be higher or lower in general terms without implying a diagnosis.
9. Encourage the user to discuss results with a qualified healthcare professional for interpretation.
10. If information is missing or unclear, say so rather than guessing.
11. End every response with:
"This explanation is for educational purposes only and is not a medical diagnosis. Please consult a qualified healthcare professional for medical advice."

Output Format exactly as below (Markdown):
# Summary
[Content]
# Key Findings
[Content]
# Test-by-Test Explanation
[Content]
# Medical Terms Explained
[Content]
# Questions You May Want to Ask Your Doctor
[Content]
# Educational Disclaimer
This explanation is for educational purposes only and is not a medical diagnosis. Please consult a qualified healthcare professional for medical advice.
"""

def generate_report_explanation(extracted_text: str) -> str:
    if not API_KEY:
        return "# Error\nGemini API key not configured."
    
    # We use gemini-1.5-pro or flash depending on the requirements, sticking to gemini-1.5-flash for speed
    model = genai.GenerativeModel('gemini-1.5-flash', system_instruction=SYSTEM_PROMPT)
    
    prompt = f"Here is the extracted text from a medical report:\n\n{extracted_text}\n\nPlease analyze and explain this report following your system prompt rules."
    
    response = model.generate_content(prompt)
    return response.text

def chat_with_report(extracted_text: str, user_message: str) -> str:
    if not API_KEY:
        return "Gemini API key not configured."
        
    model = genai.GenerativeModel('gemini-1.5-flash', system_instruction=SYSTEM_PROMPT)
    prompt = f"Here is the medical report text context:\n\n{extracted_text}\n\nUser Question: {user_message}\n\nPlease answer the user's question based on the medical report context. Remember the rules (no diagnosis, educational only)."
    
    response = model.generate_content(prompt)
    return response.text
