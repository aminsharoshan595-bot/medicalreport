import io
import pytesseract
import pdfplumber
from PIL import Image

def extract_text_from_file(file_content: bytes, filename: str) -> str:
    text = ""
    file_ext = filename.split(".")[-1].lower()
    
    try:
        if file_ext == "pdf":
            # Process PDF
            with pdfplumber.open(io.BytesIO(file_content)) as pdf:
                for page in pdf.pages:
                    extracted = page.extract_text()
                    if extracted:
                        text += extracted + "\n"
        elif file_ext in ["jpg", "jpeg", "png"]:
            # Process Image with Tesseract
            image = Image.open(io.BytesIO(file_content))
            text = pytesseract.image_to_string(image)
        elif file_ext == "txt":
            # Direct text reading
            text = file_content.decode("utf-8")
        else:
            text = "Unsupported file type."
    except Exception as e:
        text = f"Error extracting text: {str(e)}"
        
    return text.strip()
