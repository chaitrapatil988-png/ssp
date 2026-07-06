import glob

old_address = '<p>Address: Stackly Tech Tower, Pune, MH 411057</p>'
new_address = '<p>Address: MMR Complex, Chinna Thirupathi, near Chinna Muniyappan Kovil, Salem, Tamil Nadu 636008</p>'

for file in glob.glob('*.html'):
    html = open(file, encoding='utf-8').read()
    if old_address in html:
        html = html.replace(old_address, new_address)
        with open(file, 'w', encoding='utf-8') as f:
            f.write(html)
        print(f'Updated {file}')
