css = open('css/style.css', encoding='utf-8').read()

# Replace footer-social alignment
css = css.replace('''.footer-social {
  display: flex;
  gap: 1.5rem;
  margin-top: 1.5rem;
  justify-content: center;
}''', '''.footer-social {
  display: flex;
  gap: 1.5rem;
  margin-top: 1.5rem;
  justify-content: flex-start;
}''')

# Add mobile alignment if not there
if '.footer-social { justify-content: center; }' not in css:
    css = css.replace('''  .footer-brand { text-align: center; }''', '''  .footer-brand { text-align: center; }
  .footer-social { justify-content: center; }''')

with open('css/style.css', 'w', encoding='utf-8') as f:
    f.write(css)
print('Footer social alignment fixed')
