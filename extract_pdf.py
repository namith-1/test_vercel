import PyPDF2

file_path = "Scaler_SDE_Intern_Fullstack_Assignment_-_Amazon_Clone.docx.pdf"

with open(file_path, "rb") as file:
    reader = PyPDF2.PdfReader(file)
    text = ""
    for page_num in range(len(reader.pages)):
        page = reader.pages[page_num]
        text += page.extract_text()
    
    print(text)
