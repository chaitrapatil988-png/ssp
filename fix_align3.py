css = open('css/style.css', encoding='utf-8').read()

css = css.replace('.footer-links, .footer-contact {\n  text-align: center;\n}', '.footer-links, .footer-contact {\n  text-align: left;\n}')

css = css.replace('.footer-links ul {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 1rem;', '.footer-links ul {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 1rem;')

css = css.replace('.footer-contact p {\n  color: var(--text-secondary);\n  font-size: 0.95rem;\n  margin-bottom: 0.75rem;\n  text-align: center;\n}', '.footer-contact p {\n  color: var(--text-secondary);\n  font-size: 0.95rem;\n  margin-bottom: 0.75rem;\n  text-align: left;\n}')

with open('css/style.css', 'w', encoding='utf-8') as f:
    f.write(css)
print('Footer alignment fixed')
