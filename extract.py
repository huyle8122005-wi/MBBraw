import os
from pypdf import PdfReader

pdfs = [
    "Báo Cáo Phân Tích Cổ Phiếu MBB (Ngân hàng TMCP Quân đội).pdf",
    "Báo cáo Phân tích Chiến lược_ MBBank và Lộ trình Bứt phá Quy mô sau Tái cấu trúc Hệ thống.pdf",
    "Ques.pdf",
    "Đông Nam Á 2026_ 5 _Cú Hích_ Bất Ngờ Khiến Giới Đầu Tư Lạc Quan Dù Bão Thuế Quan Đang Cận Kề.pdf"
]

with open("all_text.txt", "w", encoding="utf-8") as f:
    for pdf_file in pdfs:
        f.write(f"\n--- {pdf_file} ---\n")
        try:
            reader = PdfReader(pdf_file)
            for i in range(len(reader.pages)):
                text = reader.pages[i].extract_text()
                if text:
                    f.write(text + "\n")
        except Exception as e:
            f.write(f"Error reading {pdf_file}: {e}\n")
