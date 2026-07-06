import re

html = open('index.html', encoding='utf-8').read()

# Replace <a href=... class="h-service-card" ...> with <div class="h-service-card" ...>
html = re.sub(
    r'<a href=\"[^\"]+\" (class=\"h-service-card.*?)\>', 
    r'<div \1>', 
    html
)

# Replace <div class="h-service-card__arrow"> with <a href="404.html" class="h-service-card__arrow">
html = re.sub(
    r'<div class=\"h-service-card__arrow\">\s*(<svg.*?</svg>)\s*</div>',
    r'<a href="404.html" class="h-service-card__arrow">\n            \1\n          </a>',
    html
)

# Replace </a> at the end of the card with </div>
html = re.sub(
    r'(\s*<div class=\"h-service-card__tag\">.*?</div>\s*)</a>',
    r'\1</div>',
    html
)

# Replace </a> for the View All card
html = re.sub(
    r'(<a href=\"404\.html\" class=\"h-service-card__arrow\">\n\s*<svg.*?</svg>\n\s*</a>\n\s*)</a>',
    r'\1</div>',
    html
)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(html)

css = open('css/home.css', encoding='utf-8').read()
css = css.replace('cursor: pointer;', 'cursor: default;')
with open('css/home.css', 'w', encoding='utf-8') as f:
    f.write(css)

print('Done')
