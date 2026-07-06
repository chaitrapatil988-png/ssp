css = open('css/style.css', encoding='utf-8').read()

css = css.replace('html::-webkit-scrollbar, body::-webkit-scrollbar', '::-webkit-scrollbar')
css = css.replace('html, body {\n  scrollbar-width: thin;', '* {\n  scrollbar-width: thin;')

with open('css/style.css', 'w', encoding='utf-8') as f:
    f.write(css)
print('Restored global scrollbar selector')
