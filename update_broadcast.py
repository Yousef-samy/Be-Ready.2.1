#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import re

# قراءة الملف
with open('dashboard.html', 'r', encoding='utf-8') as f:
    content = f.read()

# البحث عن filterBroadcastList وتحديثها
old_filter_function = '''      function filterBroadcastList() {
        const nameFilter = document.getElementById("bc-filter-name").value.toLowerCase();
        const deptFilter = document.getElementById("bc-filter-dept").value;
        const items = document.querySelectorAll(".bc-emp-item");
        
        items.forEach(item => {
          const name = item.querySelector(".bc-emp-name").textContent.toLowerCase();
          const dept = item.querySelector(".bc-emp-dept").textContent;
          
          const nameMatch = !nameFilter || name.includes(nameFilter);
          const deptMatch = !deptFilter || dept.includes(deptFilter);
          
          item.style.display = (nameMatch && deptMatch) ? "flex" : "none";
        });
      }'''

new_filter_function = '''      function filterBroadcastList() {
        const nameFilter = document.getElementById("bc-filter-name").value.toLowerCase();
        const deptFilter = document.getElementById("bc-filter-dept").value;
        const items = document.querySelectorAll(".bc-emp-item");
        
        if (deptFilter) {
          items.forEach(item => {
            const dept = item.querySelector(".bc-emp-dept").textContent;
            if (dept.includes(deptFilter)) {
              item.style.display = "flex";
              item.querySelector(".bc-emp-check").checked = true;
            } else {
              item.style.display = "none";
            }
          });
        } else {
          items.forEach(item => {
            const name = item.querySelector(".bc-emp-name").textContent.toLowerCase();
            const nameMatch = !nameFilter || name.includes(nameFilter);
            item.style.display = nameMatch ? "flex" : "none";
          });
        }
      }'''

content = content.replace(old_filter_function, new_filter_function)

# تحديث submitBroadcast - البحث عن الجزء الذي يتحقق من selected.length === 0
old_submit_check = '''        if (selected.length === 0) {
          errEl.textContent = isEn
            ? "Please select at least one recipient."
            : "يرجى اختيار مستلم واحد على الأقل.";
          return;
        }
        errEl.textContent = "";'''

new_submit_check = '''        // إذا تم اختيار قسم بدون تعديل الموظفين، إرسال لجميع موظفي القسم
        const deptFilter = document.getElementById("bc-filter-dept").value;
        if (deptFilter && selected.length === 0) {
          selected = EMPLOYEES
            .filter(emp => emp.deptEn === deptFilter)
            .map(emp => emp.id);
        }
        
        if (selected.length === 0) {
          errEl.textContent = isEn
            ? "Please select department or employees."
            : "يرجى اختيار قسم أو موظفين.";
          return;
        }
        errEl.textContent = "";'''

content = content.replace(old_submit_check, new_submit_check)

# كتابة الملف
with open('dashboard.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("✅ تم تحديث dashboard.html بنجاح")
