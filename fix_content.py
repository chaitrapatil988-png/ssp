import re

about_html = open('about.html', encoding='utf-8').read()
old_about = '<p>Bridging the gap between the government and the citizens through a unified, transparent, and highly accessible digital ecosystem.</p>'
new_about = '<p>Bridging the gap between the government and the citizens through a unified, transparent, and highly accessible digital ecosystem.<br><br><span style=\"font-size: 1rem; opacity: 0.9;\">Our mission is to empower every individual by streamlining access to essential public services. We believe that interacting with the government should be as simple and intuitive as using your favorite app, which is why we\\'ve built a secure, world-class platform to handle everything from identity management to tax filing and welfare distribution.</span></p>'
about_html = about_html.replace(old_about, new_about)
with open('about.html', 'w', encoding='utf-8') as f:
    f.write(about_html)

contact_html = open('contact.html', encoding='utf-8').read()
old_contact = '<p>Have a question or facing an issue? Our dedicated support team is available 24/7 to assist you with your applications and services.</p>'
new_contact = '<p>Have a question or facing an issue? Our dedicated support team is available 24/7 to assist you with your applications and services.<br><br><span style=\"font-size: 1rem; opacity: 0.9;\">Whether you need help navigating a specific service, updating your digital identity, or tracking an ongoing application, our trained professionals are ready to help. Reach out to us via email, our toll-free helpline, or by visiting our central support office. We are committed to resolving your queries quickly and efficiently.</span></p>'
contact_html = contact_html.replace(old_contact, new_contact)
with open('contact.html', 'w', encoding='utf-8') as f:
    f.write(contact_html)

print('Updated both pages')
