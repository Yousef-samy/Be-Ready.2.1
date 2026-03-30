
import glob, re
import sys

for fn in glob.glob('*.html'):
    with open(fn, 'r', encoding='utf-8') as f:
        text = f.read()

    def fix_active(match):
        nav_content = match.group(0)
        nav_content = nav_content.replace(' class=\x22active\x22 aria-current=\x22page\x22', '')
        return nav_content
    
    new_text = re.sub(r'<nav[^>]*>.*?</nav>', fix_active, text, flags=re.DOTALL)
    
    with open(fn, 'w', encoding='utf-8') as f:
        f.write(new_text)

print('Nav reverted.')

