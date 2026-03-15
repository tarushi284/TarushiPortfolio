import sys
import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Replace bg-white with bg-slate-100
content = re.sub(r'\bbg-white\b', 'bg-slate-100', content)

# Replace 'Hire Me' with 'show my skills' and adjust href if it exists there
hero_btn_pattern = r'href=\"#contact\"([^>]+)>Hire Me</a>'
content = re.sub(hero_btn_pattern, r'href="#skills"\1>show my skills</a>', content)

# Write back
with open('index.html', 'w', encoding='utf-8') as f:
    f.write(content)

print('File updated successfully.')
