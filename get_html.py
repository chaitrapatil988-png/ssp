lines = open('dashboard.html', encoding='utf-8').read().splitlines()
found = False
for i, line in enumerate(lines):
    if 'class="dashboard-content"' in line:
        found = True
    if found:
        print(f'{i+1}: {line}')
        if i > 750: break
