import re

css = open('css/style.css', encoding='utf-8').read()

# Replace the entire custom scrollbar block
old_scrollbar = '''/* ---- CUSTOM THEMED SCROLLBAR ---- */
::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}

::-webkit-scrollbar-track {
  background: var(--bg-darker);
}

::-webkit-scrollbar-thumb {
  background: rgba(99, 102, 241, 0.3);
  border-radius: 5px;
  border: 2px solid var(--bg-darker);
  transition: background 0.3s ease;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--primary);
}'''

new_scrollbar = '''/* ---- HIDE SCROLLBAR ---- */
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
print('Scrollbar removed')
