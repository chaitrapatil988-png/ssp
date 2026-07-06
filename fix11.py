css = open('css/style.css', encoding='utf-8').read()

old_scrollbar = '''/* ---- SLEEK CUSTOM SCROLLBAR ---- */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
::-webkit-scrollbar-track {
  background: var(--bg-darker);
}
::-webkit-scrollbar-thumb {
  background: rgba(99, 102, 241, 0.4);
  border-radius: 10px;
}
::-webkit-scrollbar-thumb:hover {
  background: rgba(99, 102, 241, 0.8);
}
* {
  scrollbar-width: thin;
  scrollbar-color: rgba(99, 102, 241, 0.4) var(--bg-darker);
}'''

new_scrollbar = '''/* ---- HIDE SCROLLBAR COMPLETELY ---- */
::-webkit-scrollbar {
  display: none;
}
* {
  -ms-overflow-style: none;  /* IE and Edge */
  scrollbar-width: none;  /* Firefox */
}'''

css = css.replace(old_scrollbar, new_scrollbar)

with open('css/style.css', 'w', encoding='utf-8') as f:
    f.write(css)
print('Scrollbar completely hidden')
