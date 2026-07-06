import re

with open("register.html", "r", encoding="utf-8") as f:
    content = f.read()

# Replace CSS
css_old = r"""    /\* Registration Page specific styles \*/
    body \{ background-color: var\(--bg-darker\); overflow-x: hidden; overflow-y: auto; \}
    \.split-layout \{ display: flex; height: 100vh; width: 100%; \}
    
    /\* Left Panel \(Branding\) \*/
    \.split-left \{ flex: 1; background: linear-gradient\(135deg, var\(--bg-dark\) 0%, rgba\(5, 150, 105, 0\.2\) 100%\); display: flex; flex-direction: column; justify-content: space-between; padding: 3rem; position: relative; border-right: 1px solid var\(--glass-border\); overflow: hidden; \}
    \.split-left::before \{ content: ''; position: absolute; top: -50%; right: -50%; width: 200%; height: 200%; background: radial-gradient\(circle, rgba\(217, 119, 6, 0\.1\) 0%, transparent 50%\); pointer-events: none; \}
    \.brand-header \{ display: flex; align-items: center; gap: 0\.5rem; font-family: var\(--font-display\); font-size: 1\.5rem; font-weight: 700; color: var\(--text-main\); position: relative; z-index: 2; \}
    \.brand-content \{ position: relative; z-index: 2; \}
    \.brand-content h2 \{ font-size: 3\.5rem; margin-bottom: 1rem; line-height: 1\.1; \}
    \.brand-content p \{ font-size: 1\.2rem; color: var\(--text-secondary\); max-width: 80%; \}
    \.testimonial \{ background: var\(--glass-bg\); padding: 1\.5rem; border-radius: 16px; border: 1px solid var\(--glass-border\); position: relative; z-index: 2; margin-bottom: 2rem; \}
    \.testimonial p \{ font-style: italic; color: var\(--text-secondary\); margin-bottom: 1rem; \}
    \.testimonial-author \{ display: flex; align-items: center; gap: 1rem; \}
    \.testimonial-author img \{ width: 40px; height: 40px; border-radius: 50%; background: var\(--bg-darker\); \}
    
    /\* Right Panel \(Form\) \*/
    \.split-right \{ flex: 1; background: var\(--bg-darker\); display: flex; align-items: center; justify-content: center; position: relative; overflow-y: auto; \}
    \.form-container \{ width: 100%; max-width: 500px; padding: 2rem; \}"""

css_new = """    /* Registration Page specific styles */
    body { margin: 0; padding: 0; overflow-x: hidden; overflow-y: auto; display: flex; align-items: center; justify-content: center; min-height: 100vh; background-color: var(--bg-darker); }
    .register-bg { position: fixed; inset: -5%; background-image: url('images/login_bg.webp'); background-size: cover; background-position: center; z-index: 1; filter: brightness(0.6) contrast(1.2); }
    .register-overlay { position: fixed; inset: 0; background: linear-gradient(135deg, rgba(15, 23, 42, 0.7) 0%, rgba(5, 150, 105, 0.3) 100%); z-index: 2; }
    .register-wrapper { position: relative; z-index: 10; width: 100%; max-width: 540px; padding: 2rem; margin: 4rem 0; }
    .form-container { background: rgba(15, 23, 42, 0.6); backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 24px; padding: 3rem 2.5rem; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5); width: 100%; animation: slideUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards; }
    @keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
    .register-logo { display: flex; justify-content: center; margin-bottom: 2.5rem; }
    .register-logo img { height: 60px; width: auto; border-radius: 4px; }
    .back-btn-top { position: absolute; top: -3rem; left: 0; color: #FFF; display: flex; align-items: center; gap: 0.5rem; text-decoration: none; font-weight: 500; font-size: 0.95rem; opacity: 0.8; transition: var(--transition); }
    .back-btn-top:hover { opacity: 1; transform: translateX(-4px); }
"""

# Replace Mobile CSS
css_mobile_old = r"""    @media \(max-width: 900px\) \{
      \.split-layout \{ flex-direction: column; height: auto; \}
      \.split-left \{ display: none; \}
      \.split-right \{ min-height: 100vh; height: auto; padding-top: 4rem; \}
      body \{ overflow: auto; \}
      \.mobile-back \{ display: inline-flex !important; \}
      \.mobile-logo \{ display: block !important; \}
    \}
    \.mobile-back \{ display: none; \}
    \.mobile-logo \{ display: none; text-align: center; margin-bottom: 2rem; \}"""

css_mobile_new = """    @media (max-width: 600px) {
      .form-container { padding: 2rem 1.5rem; }
      .register-wrapper { padding: 1rem; margin: 2rem 0; }
      .back-btn-top { position: relative; top: 0; margin-bottom: 1rem; left: 0; }
    }"""

content = re.sub(css_old, css_new, content)
content = re.sub(css_mobile_old, css_mobile_new, content)

# Replace HTML Structure
html_old = r"""  <div class="split-layout">
    <!-- LEFT PANEL -->
    <div class="split-left">.*?</div>
    
    <!-- RIGHT PANEL -->
    <div class="split-right">
      <a href="index\.html" class="back-btn mobile-back" style="position: absolute; top: 1rem; left: 1rem;">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"></path><polyline points="12 19 5 12 12 5"></polyline></svg>
        Back
      </a>
      <div class="form-container">
        <div class="mobile-logo">
          <img src="stackly_all_green\.webp" alt="Stackly Logo" style="height: 85px; width: auto; border-radius: 4px; object-fit: contain;">
        </div>"""

html_new = """  <div class="register-bg"></div>
  <div class="register-overlay"></div>
  <div class="register-wrapper">
    <a href="index.html" class="back-btn-top">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"></path><polyline points="12 19 5 12 12 5"></polyline></svg>
      Back to Home
    </a>
    <div class="form-container">
      <div class="register-logo">
        <a href="index.html"><img src="stackly_all_green.webp" alt="Stackly Logo"></a>
      </div>"""

# Ensure DOTALL for html_old because of .*? across lines
content = re.sub(html_old, html_new, content, flags=re.DOTALL)

# And also close the tags correctly. The original file has:
#       </div>
#     </div>
#   </div>
# We need to change that to:
#     </div>
#   </div>

html_end_old = r"""      </div>
    </div>
  </div>"""

html_end_new = """    </div>
  </div>"""

content = re.sub(html_end_old, html_end_new, content)

with open("register.html", "w", encoding="utf-8") as f:
    f.write(content)

print("Modified register.html successfully.")
