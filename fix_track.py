html = open('track.html', encoding='utf-8').read()

old_p = '<p>Enter your 12-digit Application ID or Reference Number below to check the real-time status of your request.</p>'
new_p = '<p>Enter your 12-digit Application ID or Reference Number below to check the real-time status of your request.<br><br><span style=\"font-size: 1rem; opacity: 0.9;\">Stay informed at every step of the process with instant updates on document verification, processing stages, and final approvals. Our unified tracking system ensures you always know exactly where your application stands.</span></p>'

html = html.replace(old_p, new_p)

with open('track.html', 'w', encoding='utf-8') as f:
    f.write(html)
print('Content added to track.html')
