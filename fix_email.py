contact = open('contact.html', encoding='utf-8').read()
contact = contact.replace('pattern=\"[a-zA-Z0-9.]+@gmail\.com\"', 'pattern=\"[a-zA-Z0-9]+@gmail\.com\"')
contact = contact.replace('title=\"Please enter a valid Gmail address (letters, numbers, and dots only before @gmail.com).\"', 'title=\"Please enter a valid Gmail address (letters and numbers only before @gmail.com).\"')
contact = contact.replace('const emailRegex = /^[a-zA-Z0-9.]+@gmail\.com$/;', 'const emailRegex = /^[a-zA-Z0-9]+@gmail\.com$/;')
contact = contact.replace('showToast(\'Please enter a valid Gmail address (letters, numbers, and dots only before @gmail.com).\', \'error\');', 'showToast(\'Please enter a valid Gmail address (letters and numbers only before @gmail.com).\', \'error\');')

with open('contact.html', 'w', encoding='utf-8') as f:
    f.write(contact)
print('Updated contact email regex')
