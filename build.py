"""Build the portfolio and printable resume from profile.json.
Run python3 build.py, then wkhtmltopdf --enable-local-file-access --page-size A4 --margin-top 0 --margin-bottom 0 --margin-left 0 --margin-right 0 resume-print.html resume.pdf
"""
import json
import hashlib
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parent
def asset_version(name):
    return hashlib.sha256((ROOT / name).read_bytes()).hexdigest()[:12]

p = json.loads((ROOT / "profile.json").read_text())
def e(s):
    return escape(str(s), quote=True)
def items(values):
    return "".join("<li>" + e(v) + "</li>" for v in values)
def links():
    return f'<a href="mailto:{e(p["email"])}">{e(p["email"])}</a> · <a href="{e(p["linkedin"])}">LinkedIn</a> · <a href="{e(p["github"])}">GitHub</a>'
def experience(x):
    intro = f'<p class="intro">{e(x["intro"])}</p>' if x["intro"] else ""
    stack = f'<p class="stack"><strong>Technologies</strong> {e(x["stack"])}</p>' if x["stack"] else ""
    return f'<article class="panel job"><div class="job-head"><div><h3>{e(x["role"])}</h3><p class="company">{e(x["company"])}</p></div><span class="date">{e(x["dates"])}</span></div>{intro}<ul>{items(x["bullets"])}</ul>{stack}</article>'
skills = "".join(f'<article class="panel skill"><h3>{e(k)}</h3><ul class="chips">{items(v)}</ul></article>' for k,v in p["skills"].items())
jobs = "".join(experience(x) for x in p["experience"])
credential_list = "".join(f'<li><strong>{e(c["name"])}</strong> · {e(c["issuer"])} · {e(c["date"])}</li>' for c in p["credentials"])
credential_cards = "".join(f'<article class="panel credential"><h4>{e(c["name"])}</h4><p>{e(c["issuer"])} <span aria-hidden="true">·</span> {e(c["date"])}</p></article>' for c in p["credentials"])
print_credentials = "".join(f'<p>{e(c["name"])} | {e(c["issuer"])} | {e(c["date"])}</p>' for c in p["credentials"])

cases = "".join(f'<article class="panel case"><h3>{e(c["title"])}</h3><p>{e(c["context"])}</p><p>{e(c["work"])}</p><p class="stack"><strong>Technologies</strong> {e(c["tools"])}</p></article>' for c in p["selected_work"])

html = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="{e(p['summary'])}">
<title>{e(p['name'])} | Full-Stack Software Engineer</title>
<link rel="stylesheet" href="style.css?v={asset_version('style.css')}">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap nav"><a class="brand" href="#main">LR<span> / Portfolio</span></a>
<nav id="mainNav" aria-label="Main navigation"><a href="#about">About</a><a href="#skills">Skills</a><a href="#work">Selected work</a><a href="#experience">Experience</a><a href="#education">Education</a><a href="#contact">Contact</a></nav>
<button id="theme" type="button" aria-label="Toggle dark theme" aria-pressed="false">Theme</button>
<button id="menuToggle" class="menu-toggle" type="button" aria-label="Open navigation menu" aria-controls="mainNav" aria-expanded="false"><span></span><span></span><span></span></button></div></header>
<main id="main" class="wrap">
<section class="hero" id="about"><p class="eyebrow">FULL-STACK ENGINEERING · CHENNAI</p>
<h1>{e(p['name'])}</h1><p class="role">{e(p['title'])}</p><p class="summary">{e(p['summary'])}</p>
<div class="actions"><a class="primary" href="resume.pdf" download="Logesh_Rajagopal_Resume.pdf">Download résumé · PDF</a><a class="secondary" href="mailto:{e(p['email'])}">Contact me</a></div>
</section>
<section id="skills"><p class="eyebrow">CAPABILITIES</p><h2>Skills &amp; technologies</h2><div class="skills">{skills}</div></section>
<section id="work"><p class="eyebrow">PORTFOLIO</p><h2>Selected work</h2><div class="case-grid">{cases}</div></section>
<section id="experience"><p class="eyebrow">CAREER</p><h2>Professional experience</h2><div class="jobs">{jobs}</div></section>
<section id="education"><p class="eyebrow">BACKGROUND</p><h2>Education &amp; certifications</h2>
<article class="panel education-card"><h3>Education</h3><p>{e(p['education'])}</p></article>
<h3 class="credentials-heading">Certifications &amp; recognition</h3><div class="credential-grid">{credential_cards}</div></section>
<section id="contact"><p class="eyebrow">GET IN TOUCH</p><h2>Contact</h2><div class="panel"><p>{links()}</p><p>{e(p['phone'])} · {e(p['location'])}</p></div></section>
</main><footer class="wrap">© {e(p['name'])}</footer>
<script src="app.js?v={asset_version('app.js')}" defer></script>
</body></html>'''
(ROOT / "index.html").write_text(html)
def printjob(x):
    return f'<div class="job"><h3>{e(x["role"])} | {e(x["company"])}</h3><p class="date">{e(x["dates"])}</p>' + (f'<p>{e(x["intro"])}</p>' if x["intro"] else '') + f'<ul>{items(x["bullets"])}</ul>' + (f'<p class="stack"><b>Technologies</b> {e(x["stack"])}</p>' if x["stack"] else '') + '</div>'
skillrows = "".join(f'<p class="skillrow"><b>{e(k)}</b> {e(", ".join(v))}</p>' for k,v in p["skills"].items())
print_html = f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><title>{e(p['name'])} Resume</title><link rel="stylesheet" href="print.css"></head><body>
<div class="page"><header><h1>{e(p['name'])}</h1><p class="role">{e(p['title'])}</p><p>{e(p['location'])} | {e(p['phone'])} | <a href="mailto:{e(p['email'])}">{e(p['email'])}</a></p><p><a href="{e(p['linkedin'])}">LinkedIn</a> · <a href="{e(p['github'])}">GitHub</a> · <a href="{e(p['website'])}">Website</a></p></header>
<h2>Professional summary</h2><p>{e(p['summary'])}</p>
<h2>Professional experience</h2>{''.join(printjob(x) for x in p['experience'][:2])}
</div>
<div class="page second"><header class="smallhead"><b>{e(p['name'])}</b></header>
{''.join(printjob(x) for x in p['experience'][2:])}
<h2>Skills &amp; technologies</h2>{skillrows}
<h2>Education</h2><p>{e(p['education'])}</p>
<h2>Certifications &amp; recognition</h2>{print_credentials}
</div></body></html>'''
(ROOT / "resume-print.html").write_text(print_html)
