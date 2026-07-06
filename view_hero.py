import re

for file in ['about.html', 'contact.html']:
    html = open(file, encoding='utf-8').read()
    match = re.search(r'(<section class=\"page-hero\".*?</section>)', html, re.DOTALL)
    if match:
        print(f'\n--- {file} ---')
        lines = match.group(1).splitlines()
        for line in lines:
            if '<h1' in line or '<p>' in line:
                print(line.strip())
