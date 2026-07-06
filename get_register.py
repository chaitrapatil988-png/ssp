lines = open('register.html', encoding='utf-8').read().splitlines()
for i, line in enumerate(lines):
    if 'input type=' in line or 'pattern=' in line:
        print(f'{i+1}: {line.strip()}')
