import glob, re, os

nav_template = """<nav aria-label="التنقل الرئيسي">
          <a href="index.html" data-i18n="navHome"><i class="fa-solid fa-house"></i> الرئيسية</a>
          <a href="features.html" data-i18n="navFeatures"><i class="fa-solid fa-star"></i> المميزات</a>
          <a href="dashboard.html" data-i18n="navDashboard"><i class="fa-solid fa-gauge-high"></i> لوحة التحكم</a>
          <a href="accounts.html" data-i18n="navAccounts"><i class="fa-solid fa-user-gear"></i> الحسابات</a>
          <a href="attendance.html" data-i18n="navAttendance"><i class="fa-solid fa-clipboard-check"></i> الحضور</a>
          <a href="login.html" data-i18n="navLogin"><i class="fa-solid fa-right-to-bracket"></i> الدخول</a>
        </nav>"""

for fn in glob.glob('*.html'):
    with open(fn, 'r', encoding='utf-8') as f:
        text = f.read()

    # Generate custom nav for this page
    custom_nav = nav_template.replace(f'href="{fn}"', f'href="{fn}" class="active" aria-current="page"')
    
    # Replace the existing nav completely
    new_text = re.sub(r'<nav[^>]*>.*?</nav>', custom_nav, text, flags=re.DOTALL)
    
    with open(fn, 'w', encoding='utf-8') as f:
        f.write(new_text)

print("Navigation synced")
