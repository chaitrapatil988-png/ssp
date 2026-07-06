import re

html = open('index.html', encoding='utf-8').read()

html = html.replace('<div class=\"h-trust-badge\">', '<div class=\"h-trust-badge\" data-anim=\"fade-up\" data-delay=\"0\">')
html = html.replace('<h1 class=\"h-hero__title\">', '<h1 class=\"h-hero__title\" data-anim=\"fade-up\" data-delay=\"100\">')
html = html.replace('<p class=\"h-hero__subtitle\">', '<p class=\"h-hero__subtitle\" data-anim=\"fade-up\" data-delay=\"200\">')
html = html.replace('<form class=\"h-search-bar\"', '<form class=\"h-search-bar\" data-anim=\"fade-up\" data-delay=\"300\"')
html = html.replace('<div class=\"h-popular-tags\">', '<div class=\"h-popular-tags\" data-anim=\"fade-up\" data-delay=\"400\">')

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(html)
print('Restored data-anim tags')
