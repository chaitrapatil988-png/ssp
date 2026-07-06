import re

html_about = open('about.html', encoding='utf-8').read()
nav_match = re.search(r'(<nav class=\"navbar\">.*?</nav>)', html_about, re.DOTALL)
if not nav_match:
    print('Navbar not found in about.html')
else:
    nav_content = nav_match.group(1)
    
    html_index = open('index.html', encoding='utf-8').read()
    
    # In index.html, we currently have:
    # <body>
    #
    #   </div>
    #
    #   <main>
    #
    # We should replace that part with <body>\n  nav_content\n  <main>
    
    new_index = re.sub(r'<body>\s*</div>\s*<main>', f'<body>\n{nav_content}\n  <main>', html_index)
    
    with open('index.html', 'w', encoding='utf-8') as f:
        f.write(new_index)
    print('Navbar restored successfully.')
