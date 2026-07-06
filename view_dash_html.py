lines = open('dashboard.html', encoding='utf-8').read().splitlines()
in_main = False
for i, line in enumerate(lines):
    if '<main class=\"dashboard-content\">' in line:
        in_main = True
    if in_main:
        print(f'{i+1}: {line}')
        if i > 750:
            break
