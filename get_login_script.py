lines = open('login.html', encoding='utf-8').read().splitlines()
in_script = False
for i, line in enumerate(lines):
    if '<script>' in line:
        in_script = True
    if in_script:
        print(f'{i+1}: {line}')
