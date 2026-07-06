import re
html = open('index.html', encoding='utf-8').read()

# Instead of relying on specific comments, just remove data-anim and data-delay
# from elements inside .h-hero
hero_match = re.search(r'(<section class=\"h-hero\".*?</section>)', html, re.DOTALL)
if hero_match:
    hero = hero_match.group(1)
    new_hero = re.sub(r'\s+data-anim=\"[^\"]*\"', '', hero)
    new_hero = re.sub(r'\s+data-delay=\"[^\"]*\"', '', new_hero)
    html = html.replace(hero, new_hero)
    with open('index.html', 'w', encoding='utf-8') as f:
        f.write(html)
    print('Hero animations removed')
else:
    print('Hero not found')
