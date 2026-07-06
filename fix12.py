css = open('css/style.css', encoding='utf-8').read()

old_css = '''.footer-bottom {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;'''

new_css = '''.footer-bottom {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;'''

css = css.replace(old_css, new_css)

with open('css/style.css', 'w', encoding='utf-8') as f:
    f.write(css)
print('Updated footer-bottom to row layout')
