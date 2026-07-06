lines = open('js/main.js', encoding='utf-8').read().splitlines()
for i, line in enumerate(lines):
    if 'addEventListener(\'input\'' in line or '.oninput' in line or 'replace' in line:
        print(f'{i+1}: {line}')
