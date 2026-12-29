"""Rebuild src/assets/courses-data.js from the Excel list of Udemy courses: python3 tools/courses.py list.xlsx
Takes the first 10 rows of each branch tab. When the affiliate links are ready, put them in the "Course link"
column and run this again."""
import json, re, sys
import openpyxl
TOP = 10
BRANCH = [('CSE', 'cse'), ('AI-DS-ML', 'ai'), ('IT', 'it'), ('EXTC', 'extc'), ('Mechanical', 'mech'), ('Civil', 'civil'), ('Electrical-Instr-Chem', 'eic')]
wb = openpyxl.load_workbook(sys.argv[1])
out = []
for tab, key in BRANCH:
    rows = [r for r in wb[tab].iter_rows(min_row=2) if r[0].value][:TOP]
    for r in rows:
        v = [c.value for c in r]
        ch = [re.sub(r'\s+', ' ', c.strip(' -')) for c in str(v[12]).split(' | ')]
        ch = [c for c in ch if c and not re.match(r'^\+\d+ more$', c)]
        price = 0 if str(v[9]).lower() == 'free' else int(v[9])
        out.append([key, r[2].hyperlink.target, v[1].strip(), v[10].strip(), v[7].strip(), v[3], v[4], v[5], v[6], price, v[11], ch])
with open('src/assets/courses-data.js', 'w', encoding='utf-8') as f:
    f.write('/* Udemy courses, top 10 for each branch by number of ratings. Made by tools/courses.py from the Excel list: do not edit by hand.\n'
            '   branch, link, title, about, teacher, rating, ratings, level, video hours, price in rupees (0 = free), chapters, first chapter names */\n'
            "const COURSES_ON='2026-12-29';\nconst COURSES=[\n" + ',\n'.join(json.dumps(x, ensure_ascii=False, separators=(',', ':')) for x in out) + '];\n')
print(len(out), 'courses')
