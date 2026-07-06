import re
html = open('index.html', encoding='utf-8').read()

html = html.replace('<script src=\"https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js\"></script>', '<script src=\"https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js\" defer></script>')
html = html.replace('<script src=\"https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js\"></script>', '<script src=\"https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js\" defer></script>')
html = html.replace('<script src=\"js/main.js\"></script>', '<script src=\"js/main.js\" defer></script>')

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(html)
print('Added defer')
