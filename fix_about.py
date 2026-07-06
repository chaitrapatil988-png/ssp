import re

with open("index.html", "r", encoding="utf-8") as f:
    index_content = f.read()

footer_match = re.search(r'(<footer class="footer">.*?</footer>)', index_content, re.DOTALL)
footer_html = footer_match.group(1)

with open("about.html", "r", encoding="utf-8") as f:
    content = f.read()

# find where footer starts
idx = content.find('<footer class="footer">')
if idx != -1:
    content = content[:idx]

scripts = """
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"></script>
  <script src="js/main.js"></script>
</body>
</html>
"""

with open("about.html", "w", encoding="utf-8") as f:
    f.write(content + footer_html + "\n" + scripts)

print("Fixed about.html")
