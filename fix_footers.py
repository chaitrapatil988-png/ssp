import re

with open("index.html", "r", encoding="utf-8") as f:
    index_content = f.read()

# Extract footer from index.html
footer_match = re.search(r'(<footer class="footer">.*?</footer>)', index_content, re.DOTALL)
if not footer_match:
    print("Could not find footer in index.html")
    exit(1)
footer_html = footer_match.group(1)

# Files to update
files = ["services.html", "track.html", "about.html", "contact.html"]

for filename in files:
    with open(filename, "r", encoding="utf-8") as f:
        content = f.read()
    
    # Replace footer
    new_content = re.sub(r'<footer class="footer">.*?</footer>', footer_html, content, flags=re.DOTALL)
    
    # We should also ensure missing scripts are there if we accidentally deleted them, but let's just do footer for now.
    with open(filename, "w", encoding="utf-8") as f:
        f.write(new_content)
    print(f"Updated footer in {filename}")
