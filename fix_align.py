css = open('css/style.css', encoding='utf-8').read()

# Fix footer-brand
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

# Fix footer-links heading alignment (if any) and list
css = css.replace('''  text-align: center;''', '''  text-align: left;''')

# Wait, simple replace might break other things. Let's use a smarter replace for lines 1500-1600.
