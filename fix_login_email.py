html = open('login.html', encoding='utf-8').read()

old_func = '''    function handleLogin(event) {
      event.preventDefault();
      
      const emailInput = document.querySelector('input[type="text"]').value;
      if(emailInput) {
        localStorage.setItem('userEmail', emailInput);
      }'''

new_func = '''    function handleLogin(event) {
      event.preventDefault();
      
      const emailInput = document.querySelector('input[type="text"]').value;
      
      if (emailInput.includes('@')) {
        const emailRegex = /^[a-zA-Z0-9]+@gmail\.com$/;
        if (!emailRegex.test(emailInput)) {
          window.showToast('Please enter a valid Gmail address (letters and numbers only before @gmail.com).', 'error');
          return;
        }
      }
      
      if(emailInput) {
        localStorage.setItem('userEmail', emailInput);
      }'''

html = html.replace(old_func, new_func)

with open('login.html', 'w', encoding='utf-8') as f:
    f.write(html)
print('Updated login validation')
