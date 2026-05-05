with open("all_text.txt", "r", encoding="utf-8") as f:
    text = f.read()

# Clean up excessive newlines
import re
text = re.sub(r'([^\n])\n([^\n])', r'\1 \2', text)

with open("all_text_clean.txt", "w", encoding="utf-8") as f:
    f.write(text)
