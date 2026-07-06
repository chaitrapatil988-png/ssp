import os
for file in ['login.html', 'signin.html', 'sign-in.html', 'register.html']:
    if os.path.exists(file):
        lines = open(file, encoding='utf-8').read().splitlines()
        for i, line in enumerate(lines):
            if 'pattern=' in line or 'emailRegex' in line or 'type=\"email\"' in line:
                print(f'{file}:{i+1}: {line.strip()}')
