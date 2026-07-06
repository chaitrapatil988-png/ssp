about = open('about.html', encoding='utf-8').read()
start_idx = about.find('<!-- NAVBAR -->')
end_idx = about.find('</nav>') + 6
if start_idx != -1 and end_idx != -1:
    nav_content = about[start_idx:end_idx]
    idx = open('index.html', encoding='utf-8').read()
    
    # We replace everything between <body> and <main> with \n\n  nav_content \n\n  <main>
    idx_start = idx.find('<body>') + 6
    idx_end = idx.find('<main>')
    
    new_idx = idx[:idx_start] + '\n\n  ' + nav_content + '\n\n  ' + idx[idx_end:]
    
    # Update active class
    new_idx = new_idx.replace('<li><a href=\"about.html\" class=\"active\">About</a></li>', '<li><a href=\"about.html\">About</a></li>')
    new_idx = new_idx.replace('<li><a href=\"index.html\">Home</a></li>', '<li><a href=\"index.html\" class=\"active\">Home</a></li>')
    
    with open('index.html', 'w', encoding='utf-8') as f:
        f.write(new_idx)
    print('Navbar completely restored!')
else:
    print('Failed to find navbar')
