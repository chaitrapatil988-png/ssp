js = open('js/main.js', encoding='utf-8').read()
js = js.replace('parseInt(el.getAttribute(\'data-delay\')) / 1000 * 0.4 : 0;', 'parseInt(el.getAttribute(\'data-delay\')) / 1000 * 0.7 : 0;')
js = js.replace('duration: 0.25, delay,', 'duration: 0.35, delay,')
with open('js/main.js', 'w', encoding='utf-8') as f:
    f.write(js)
print('Set to medium speed')
