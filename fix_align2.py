import re

css = open('css/style.css', encoding='utf-8').read()

# Replace footer-brand
css = css.replace('''.footer-brand {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}''', '''.footer-brand {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
}''')

# Fix footer-links ul alignment
css = css.replace('''.footer-links ul {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.8rem;
}''', '''.footer-links ul {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.8rem;
}''')

# Fix footer-links text alignment if any
css = css.replace('''.footer-links h4 {
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  color: var(--text-main);
  text-align: center;
}''', '''.footer-links h4 {
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  color: var(--text-main);
  text-align: left;
}''')

css = css.replace('''.footer-contact p {
  color: var(--text-secondary);
  font-size: 0.95rem;
  margin-bottom: 0.8rem;
  text-align: center;
}''', '''.footer-contact p {
  color: var(--text-secondary);
  font-size: 0.95rem;
  margin-bottom: 0.8rem;
  text-align: left;
}''')

with open('css/style.css', 'w', encoding='utf-8') as f:
    f.write(css)
print('Updated alignments')
