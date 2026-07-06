css = open('css/style.css', encoding='utf-8').read()

# Fix html, body overflow
css = css.replace('''html, body {
  overflow-x: hidden;
  max-width: 100vw;
}''', '''html {
  overflow-x: hidden;
}
body {
  overflow-x: hidden;
  max-width: 100%;
}''')

# Fix custom scrollbar to only apply to html, body so we don't accidentally style internal divs if not needed,
# or better yet, just leave it as ::-webkit-scrollbar but remove the * { scrollbar-width } which might cause issues,
# or change * to html, body.
css = css.replace('''/* ---- SLEEK CUSTOM SCROLLBAR ---- */
::-webkit-scrollbar {''', '''/* ---- SLEEK CUSTOM SCROLLBAR ---- */
html::-webkit-scrollbar, body::-webkit-scrollbar {''')

css = css.replace('''* {
  scrollbar-width: thin;
  scrollbar-color: rgba(99, 102, 241, 0.4) var(--bg-darker);
}''', '''html, body {
  scrollbar-width: thin;
  scrollbar-color: rgba(99, 102, 241, 0.4) var(--bg-darker);
}''')

with open('css/style.css', 'w', encoding='utf-8') as f:
    f.write(css)
print('Fixed double scrollbar')
