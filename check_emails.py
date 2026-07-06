import glob
for file in glob.glob('*.html'):
    lines = open(file, encoding='utf-8').read().splitlines()
    for i, line in enumerate(lines):
        if 'type=\"email\"' in line or 'emailRegex' in line:
            print(f'{file}:{i+1}: {line.strip()}')
