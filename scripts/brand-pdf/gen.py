#!/usr/bin/env python3
"""Generates the Majeurs Holdings brand-guide artboards (A4 portrait, one .dc.html per page).

usage: gen.py <outdir> [--local]
  --local  point logos at local files (for screenshot checks) instead of the artifact's /_blob/ urls.
"""
import json, os, sys, html

OUT = sys.argv[1]
LOCAL = "--local" in sys.argv
REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
BR = os.path.join(REPO, "apps/docs/public/brand")
DATA = json.load(open(os.path.join(REPO, "apps/docs/lib/brand-data.json")))

BLOB = {  # uploaded to the artifact
    "mj_black": ("f3ea762f41b916373c8b7bfa6c2ddfa3", "majeurs/logo-black.svg"),
    "mj_white": ("3af31137fe8530f1a0231d87fce73e02", "majeurs/logo-white.svg"),
    "mj_icon": ("787f8ab64c08d7bd30f40494ce4b67de", "majeurs/icon-200.png"),
    "md_black": ("1fb474e8c28a838b53e7f0ea73c5c0e6", "mande/logo-black.svg"),
    "md_white": ("7f4d26740af9956cb021381c54ea1c6d", "mande/logo-white.svg"),
    "md_fav": ("cf8b88426adf363b3e3a4fed16e5cc28", "mande/favicon.svg"),
    "in_mark": ("8a1a3136890cb5e9e6b31ff4224171d0", "internal/mark.svg"),
    "in_mark_w": ("43c4135b685e5f4d4da43adf27a00495", "internal/mark-white.png"),
    "in_mark_b": ("ae4d6e14ecef576d967475d431b50c44", "internal/mark-black.png"),
    "in_word_b": ("7cb438188d9467b954755798a091130f", "internal/wordmark-black.svg"),
    "in_word_w": ("5c3762545309df3ce5c6149a96baa7d7", "internal/wordmark-white.svg"),
}
def U(k):
    return ("file://" + os.path.join(BR, BLOB[k][1])) if LOCAL else "/_blob/" + BLOB[k][0]

# ---------- colour maths ----------
def rgb(h):
    if len(h) == 4: h = "#" + "".join(c*2 for c in h[1:])
    return [int(h[i:i+2], 16) for i in (1, 3, 5)]
def lum(h):
    r, g, b = [(lambda c: c/12.92 if c <= .03928 else ((c+.055)/1.055)**2.4)(v/255) for v in rgb(h)]
    return .2126*r + .7152*g + .0722*b
def contrast(a, b):
    x, y = sorted([lum(a), lum(b)], reverse=True); return (x+.05)/(y+.05)
def cmyk(h):
    r, g, b = [v/255 for v in rgb(h)]
    k = 1 - max(r, g, b)
    if k >= 1: return "0, 0, 0, 100"
    return ", ".join(str(round(v*100)) for v in ((1-r-k)/(1-k), (1-g-k)/(1-k), (1-b-k)/(1-k), k))
def text_on(bg): return "#000000" if contrast("#000000", bg) >= contrast("#ffffff", bg) else "#ffffff"
e = html.escape

OK, BAD, WARN = "#0a6b35", "#b3261e", "#a15c00"

# ---------- themes ----------
THEMES = {
 "majeurs": dict(id="majeurs", name="Majeurs", full="Majeurs", font="'Helvetica Neue', Helvetica, Arial, sans-serif", ink="#000000", paper="#ffffff", soft="#e2dddb", accent="#000000", muted="#4d4d4d",
                 head_w=400, link="", cover_bg="#000000", cover_fg="#ffffff", tag="The customer website and shop"),
 "mande": dict(id="mande", name="Mande", full="Mande", font="Inter, 'Helvetica Neue', Arial, sans-serif", ink="#171717", paper="#ffffff", soft="#f4f5f6", accent="#08783e", muted="#64748b",
               head_w=600, link='<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&amp;display=swap" rel="stylesheet">',
               cover_bg="#ffffff", cover_fg="#171717", tag="Marketplace, shop and dashboards"),
 "internal": dict(id="internal", name="Internal tool", full="Internal tool", font="'Helvetica Neue', Helvetica, Arial, sans-serif", ink="#211d1a", paper="#faf9f8", soft="#f4f2f1", accent="#6e4022", muted="#514c47",
                  head_w=700, link="", cover_bg="#14110e", cover_fg="#faf9f8", tag="Quote automation tool"),
}

W, H, PAD = 794, 1123, 56

SKEL = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>%(title)s</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
%(link)s
<style>
body{margin:0}
</style>
</helmet>
%(body)s
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":794,"height":1123}}'>
class Component extends DCLogic {
renderVals() {
return {};
}
}
</script>
</body>
</html>
"""

def icon_check(c="#fff", s=12):
    return f'<svg width="{s}" height="{s}" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6.5l2.6 2.6L10 3.4" fill="none" stroke="{c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
def icon_x(c="#fff", s=12):
    return f'<svg width="{s}" height="{s}" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3l-6 6" fill="none" stroke="{c}" stroke-width="2" stroke-linecap="round"/></svg>'

def badge(ok):
    c = OK if ok else BAD
    return f'<span style="display:inline-flex;width:18px;height:18px;border-radius:9px;background:{c};align-items:center;justify-content:center;flex:none">{icon_check() if ok else icon_x()}</span>'

def img(k, w, extra=""):
    return f'<img src="{U(k)}" alt="" style="width:{w}px;display:block;{extra}">'

# ---------- layout primitives ----------
def stage(inner, bg="#ffffff", h=120, pad=14, edge="#0002", extra=""):
    return f'<div style="height:{h}px;box-sizing:border-box;background:{bg};border:1px solid {edge};border-radius:4px;display:flex;align-items:center;justify-content:center;padding:{pad}px;overflow:hidden;position:relative;{extra}">{inner}</div>'

def cap(ok, text, T):
    lab = "Do" if ok else "Don't"
    c = OK if ok else BAD
    return f'<div style="display:flex;gap:8px;align-items:flex-start;margin-top:8px;font-size:11.5px;line-height:1.4;color:#222">{badge(ok)}<span><b style="color:{c}">{lab}.</b> {text}</span></div>'

def card(ok, visual, text, T, h=120, bg="#ffffff"):
    edge = OK if ok else BAD
    return f'<div style="min-width:0"><div style="border-top:3px solid {edge};border-radius:2px">{stage(visual, bg=bg, h=h)}</div>{cap(ok, text, T)}</div>'

def grid(items, cols, gap=16, rowgap=18):
    return f'<div style="display:grid;grid-template-columns:repeat({cols}, minmax(0, 1fr));gap:{rowgap}px {gap}px">{"".join(items)}</div>'

def pairs_grid(pairs, T, cols=2, h=120):
    if len(pairs) >= 6: h = min(h, 94)  # six pairs fit one page
    else: h = max(h, 132)
    items = []
    for (dv, dt, xv, xt, *opt) in pairs:
        bgd = opt[0] if opt else "#ffffff"
        items.append(card(True, dv, dt, T, h=h, bg=bgd))
        items.append(card(False, xv, xt, T, h=h, bg=bgd))
    return grid(items, cols)

def h2(t, T, mt=26):
    return f'<h2 style="margin:{mt}px 0 10px;font-size:17px;line-height:1.25;font-weight:{T["head_w"] if T["id"]!="majeurs" else 600};letter-spacing:-0.005em;color:{T["ink"]}">{t}</h2>'
def p(t, T, size=12.5, color=None, mb=8):
    return f'<p style="margin:0 0 {mb}px;font-size:{size}px;line-height:1.55;color:{color or "#333"}">{t}</p>'
def small(t, mt=6):
    return f'<div style="margin-top:{mt}px;font-size:11px;line-height:1.45;color:#555">{t}</div>'
def table(rows, head, widths, T, fs=11.5):
    th = "".join(f'<th style="text-align:left;padding:7px 10px;border-bottom:1.5px solid {T["ink"]};font-size:10.5px;letter-spacing:.06em;text-transform:uppercase;font-weight:700;width:{w}">{h}</th>' for h, w in zip(head, widths))
    tr = "".join("<tr>" + "".join(f'<td style="padding:7px 10px;border-bottom:1px solid #0002;font-size:{fs}px;line-height:1.4;vertical-align:top">{c}</td>' for c in r) + "</tr>" for r in rows)
    return f'<table style="width:100%;border-collapse:collapse;table-layout:fixed"><thead><tr>{th}</tr></thead><tbody>{tr}</tbody></table>'

def frame(T, section, body, n, total, dark=False, title=None):
    bg = T["paper"] if not dark else T["cover_bg"]
    fg = T["ink"] if not dark else T["cover_fg"]
    sub = "#555" if not dark else "#bbb"
    line = "#0002" if not dark else "#fff3"
    return f'''<div style="width:{W}px;height:{H}px;box-sizing:border-box;position:relative;overflow:hidden;background:{bg};color:{fg};font-family:{T["font"]};padding:{PAD}px {PAD}px 0">
<div style="display:flex;justify-content:space-between;align-items:center;height:24px;font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:{sub};border-bottom:1px solid {line};padding-bottom:12px;margin-bottom:26px;box-sizing:content-box"><span>{e(T["name"])} brand guide</span><span>{e(section)}</span></div>
{body}
<div style="position:absolute;left:{PAD}px;right:{PAD}px;bottom:30px;display:flex;justify-content:space-between;font-size:10px;color:{sub};border-top:1px solid {line};padding-top:10px"><span>Majeurs Holdings &middot; We build for scale. &middot; v1.0</span><span>{n} / {total}</span></div>
</div>'''

def title(t, sub, T, dark=False):
    c = T["cover_fg"] if dark else T["ink"]
    return f'<h1 style="margin:0 0 8px;font-size:34px;line-height:1.1;font-weight:{T["head_w"] if T["id"]!="majeurs" else 400};letter-spacing:-0.015em;color:{c}">{t}</h1>' + (f'<p style="margin:0 0 6px;font-size:13.5px;line-height:1.5;color:{"#444" if not dark else "#ccc"};max-width:600px">{sub}</p>' if sub else "")

# =====================================================================
# Brand-specific UI mock-ups
# =====================================================================
def swatch_row(T, items):  # items: list of (hex,label)
    return '<div style="display:flex;gap:6px">' + "".join(f'<div style="width:26px;height:26px;border-radius:{0 if T["id"]=="majeurs" else 6}px;background:{h};border:1px solid #0002"></div>' for h, _ in items) + '</div>'

# --- Majeurs ---
def mj_btn(label, kind="primary"):
    base = "display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;height:36px;padding:0 18px;font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;border-radius:0;white-space:nowrap;line-height:1;text-align:center;text-indent:1px;"
    k = {
     "primary": "background:#000;color:#fff;border:1px solid #000;",
     "outline": "background:#fff;color:#000;border:1px solid #000;",
     "sand": "background:#e2dddb;color:#000;border:1px solid #e2dddb;",
     "brown": "background:#53390b;color:#fff;border:1px solid #53390b;",
     "wa": "background:#25d366;color:#000;border:1px solid #25d366;",
     "wa_bad": "background:#25d366;color:#fff;border:1px solid #25d366;",
     "gold": "background:#b2902f;color:#fff;border:1px solid #b2902f;",
     "round": "background:#000;color:#fff;border:1px solid #000;border-radius:18px;",
     "shadow": "background:#000;color:#fff;border:1px solid #000;box-shadow:0 6px 12px rgba(0,0,0,.35);",
     "soft": "background:#000;color:#fff;border:1px solid #000;text-transform:none;font-weight:300;letter-spacing:0;text-indent:0;",
     "focus": "background:#000;color:#fff;border:1px solid #000;outline:2px solid #b2902f;outline-offset:2px;",
     "disabled": "background:#aaa;color:#fff;border:1px solid #aaa;",
    }[kind]
    return f'<span style="{base}{k}">{label}</span>'
def mj_card(inner, rounded=False, shadow=False, w=150):
    return f'<div style="width:{w}px;box-sizing:border-box;background:#fff;border:1px solid #e2dddb;padding:10px;border-radius:{12 if rounded else 0}px;{"box-shadow:0 8px 16px rgba(0,0,0,.3);border-color:transparent;" if shadow else ""}font-family:Arial,sans-serif">{inner}</div>'
def prod(bg="#f1eeed", w=90, h=64, label="Product"):
    return f'<div style="width:{w}px;height:{h}px;background:{bg};display:flex;align-items:center;justify-content:center;font-size:10px;color:#555;font-family:Arial,sans-serif">{label}</div>'

# --- Mande ---
def md_btn(label, kind="primary"):
    base = "display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;height:32px;padding:0 14px;font-size:13px;font-weight:500;border-radius:8px;white-space:nowrap;line-height:1;text-align:center;font-family:Inter,Arial,sans-serif;"
    k = {
     "primary": "background:#08783e;color:#fff;border:1px solid #08783e;",
     "red": "background:#8c3232;color:#fff;border:1px solid #8c3232;",
     "outline": "background:#fff;color:#171717;border:1px solid #cbd5e1;",
     "ghost": "background:transparent;color:#171717;border:1px solid transparent;",
     "pill": "background:#08783e;color:#fff;border:1px solid #08783e;border-radius:16px;",
     "caps": "background:#08783e;color:#fff;border:1px solid #08783e;text-transform:uppercase;letter-spacing:1px;font-weight:700;",
     "focus": "background:#08783e;color:#fff;border:1px solid #08783e;box-shadow:0 0 0 3px #08783e55;",
     "disabled": "background:#08783e;color:#fff;border:1px solid #08783e;opacity:.5;",
    }[kind]
    return f'<span style="{base}{k}">{label}</span>'
def md_card(inner, r=14, w=170, shadow="0 1px 2px rgba(15,23,42,.06)", border="#e2e8f0"):
    return f'<div style="width:{w}px;box-sizing:border-box;background:#fff;border:1px solid {border};border-radius:{r}px;padding:12px;box-shadow:{shadow};font-family:Inter,Arial,sans-serif;font-size:12px;color:#171717">{inner}</div>'
def md_field(edge="#64748b", label="Job title", val="Dining chair batch", r=8, w=190):
    return f'<div style="width:{w}px;font-family:Inter,Arial,sans-serif"><div style="font-size:11px;font-weight:500;margin-bottom:4px;color:#171717">{label}</div><div style="height:32px;box-sizing:border-box;border:1px solid {edge};border-radius:{r}px;background:#fff;display:flex;align-items:center;padding:0 10px;font-size:12px;color:#171717">{val}</div></div>'

# --- Internal ---
def in_btn(label, kind="primary"):
    base = "display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;height:36px;padding:0 14px;font-size:13px;font-weight:700;border-radius:6px;white-space:nowrap;line-height:1;text-align:center;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;"
    k = {
     "primary": "background:#6e4022;color:#fff;border:1px solid #6e4022;",
     "secondary": "background:#fefdfd;color:#211d1a;border:1px solid #857f79;",
     "ghost": "background:transparent;color:#211d1a;border:1px solid transparent;",
     "danger": "background:#fefdfd;color:#8f141b;border:1px solid #8f141b;",
     "danger_solid": "background:#8f141b;color:#fff;border:1px solid #8f141b;",
     "disabled": "background:#e8e6e3;color:#69645d;border:1px solid #e8e6e3;",
     "caps": "background:#6e4022;color:#fff;border:1px solid #6e4022;text-transform:uppercase;letter-spacing:1px;",
     "gold": "background:#b5933e;color:#fff;border:1px solid #b5933e;",
    }[kind]
    return f'<span style="{base}{k}">{label}</span>'
def in_status(label, tone="success", dot_only=False, mismatch=False):
    tones = {"success": ("#005e28", "#e4f9e8"), "warning": ("#674600", "#fff1db"), "danger": ("#8f141b", "#ffeeed"), "info": ("#004f8a", "#eaf4ff")}
    fg, bg = tones[tone]
    if mismatch: fg, bg = tones["success"][0], tones["danger"][1]
    dot = f'<span style="width:8px;height:8px;border-radius:4px;background:{fg};display:inline-block"></span>'
    if dot_only: return f'<span style="display:inline-flex;align-items:center;gap:6px;font-family:Arial,sans-serif">{dot}</span>'
    return f'<span style="display:inline-flex;align-items:center;gap:6px;padding:3px 9px;border-radius:999px;background:{bg};color:{fg};font-size:11px;font-weight:700;font-family:Arial,sans-serif">{dot}{label}</span>'
def in_card(inner, w=190, r=10, dark=False):
    bg, fg, ed = ("#211d1a", "#faf9f8", "#393530") if dark else ("#fefdfd", "#211d1a", "#e8e6e3")
    return f'<div style="width:{w}px;box-sizing:border-box;background:{bg};color:{fg};border:1px solid {ed};border-radius:{r}px;padding:12px;font-family:Arial,sans-serif;font-size:12px">{inner}</div>'
def in_field(edge="#857f79", label="Client", val="Adeyemi Interiors", w=190, dark=False):
    bg, fg = ("#211d1a", "#faf9f8") if dark else ("#fefdfd", "#211d1a")
    return f'<div style="width:{w}px;font-family:Arial,sans-serif"><div style="font-size:11px;font-weight:700;margin-bottom:4px;color:{fg}">{label}</div><div style="height:36px;box-sizing:border-box;border:1px solid {edge};border-radius:6px;background:{bg};color:{fg};display:flex;align-items:center;padding:0 10px;font-size:12px">{val}</div></div>'

def line(w, h=6, c="#d8d4d0", r=3):
    return f'<div style="width:{w};height:{h}px;background:{c};border-radius:{r}px"></div>'

# =====================================================================
# Page builders (each returns (section, body_html, dark?))
# =====================================================================
def cover(T):
    k = T["id"]
    fg = T["cover_fg"]
    if k == "majeurs":
        logo = img("mj_white", 420)
        accent = '<div style="width:64px;height:4px;background:#b2902f;margin:0 0 26px"></div>'
    elif k == "mande":
        logo = img("md_black", 380)
        accent = '<div style="width:64px;height:4px;background:#08783e;margin:0 0 26px"></div>'
    else:
        logo = img("in_mark_w", 120) + '<div style="height:26px"></div>' + img("in_word_w", 300)
        accent = '<div style="width:64px;height:4px;background:#d19c7d;margin:0 0 26px"></div>'
    return f'''<div style="display:flex;flex-direction:column;justify-content:space-between;height:760px;margin-top:-10px">
<div style="padding-top:120px">{logo}</div>
<div>{accent}<h1 style="margin:0 0 14px;font-size:54px;line-height:1.02;font-weight:{T["head_w"] if k!="majeurs" else 400};letter-spacing:-0.02em;color:{fg}">{e(T["name"])}<br>brand guide</h1>
<p style="margin:0 0 4px;font-size:17px;color:{fg}">We build for scale.</p>
<p style="margin:0;font-size:12.5px;color:{"#bbb" if k!="mande" else "#555"};line-height:1.6">{e(T["tag"])}.<br>For brand, graphic, video, 3D and web design teams. Version 1.0.</p></div></div>'''

def welcome(T):
    k = T["id"]
    glance = {
      "majeurs": [("Personality", "Confident, restrained, built for volume and repeatability."), ("Look", "Black, white and sand. Square corners. Gold as a quiet reaction, never a background."), ("Sound", "Short, factual, calm. Never loud, never cute."), ("Where it appears", "The website and shop: home, catalogue, product pages, cart, checkout, blog.")],
      "mande": [("Personality", "Clear, capable, calm. A tool people rely on to run their work."), ("Look", "White and cool-grey surfaces, one confident green, a deep red for state. Soft rounded corners."), ("Sound", "Plain, helpful and direct. Sentence case."), ("Where it appears", "Public website, shop, and the manufacturer, admin and super-admin dashboards.")],
      "internal": [("Personality", "Calm, dependable, efficient. The tool steps aside so the work stays in front."), ("Look", "Warm off-white surfaces, thin borders, one warm brown for action. Dense, with a full dark theme."), ("Sound", "Terse and factual: labels, numbers and statuses, not sentences."), ("Where it appears", "Staff-only: quotes, clients, job cards, inventory, purchasing, pricing. Desktop and phone.")],
    }[k]
    ideas = {
      "majeurs": [("1", "Black means do something", "Anything a customer can press is black (brown for the trade programme). Everything else steps back into white and sand."), ("2", "Square means Majeurs", "No rounded corners on buttons, cards, photo frames or boxes."), ("3", "Gold is a reaction", "It appears on hover, focus and link states. It is never a resting fill.")],
      "mande": [("1", "Green leads, red answers", "Green is the action: buttons, links, focus. Red shows state: active tab, switch on, unread dot."), ("2", "Rounded and calm", "Soft corners, thin borders, cool-grey grounds, very light shadows."), ("3", "Sentence case", "Buttons, labels and headings are written the way you would say them.")],
      "internal": [("1", "Calm and dense", "Lots of information, no noise: thin borders, small corners, no decoration."), ("2", "One main action", "The solid brown button is the one thing to do on a screen. Everything else is quieter."), ("3", "Never colour alone", "Every status has a word; every error has a message. Light and dark are one design.")],
    }[k]
    rows = "".join(f'<div style="display:grid;grid-template-columns:120px 1fr;gap:12px;padding:9px 0;border-bottom:1px solid #0002;font-size:12.5px;line-height:1.5"><b>{a}</b><span>{b}</span></div>' for a, b in glance)
    idea = "".join(f'<div style="border-top:3px solid {T["accent"] if k!="majeurs" else "#000"};padding-top:10px"><div style="font-size:24px;font-weight:700;color:{T["accent"]}">{n}</div><div style="font-weight:700;font-size:13px;margin:4px 0 6px">{a}</div><div style="font-size:11.5px;line-height:1.5;color:#333">{b}</div></div>' for n, a, b in ideas)
    howto = [("Brand and graphics", "Use the logo, colour and type pages. Download logos from the supplied files; never redraw them."), ("Video and 3D", "Use colour values exactly (HEX or RGB). The video page gives end cards, lower thirds and motion timing."), ("Web and product design", "The shape and button pages show the look to match. Developer documentation is separate.")]
    how = "".join(f'<div style="padding:12px;background:{T["soft"] if k!="internal" else "#f4f2f1"};border-radius:{0 if k=="majeurs" else 8}px"><div style="font-weight:700;font-size:12px;margin-bottom:4px">{a}</div><div style="font-size:11px;line-height:1.5;color:#333">{b}</div></div>' for a, b in howto)
    return f'''{title("Welcome", "This is the standard guide for anyone who makes things that carry the " + e(T["name"]) + " brand. Read it once end to end, then keep the checklist page next to you.", T)}
{h2("The brand at a glance", T, 22)}{rows}
{h2("Three ideas that hold it together", T)}{grid([idea], 1) if False else f'<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px">{idea}</div>'}
{h2("How to use this guide", T)}<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px">{how}</div>
{h2("What the marks mean", T)}
<div style="display:flex;gap:18px;font-size:11.5px;line-height:1.5;color:#333"><div style="flex:1"><div style="display:flex;gap:8px;align-items:center;margin-bottom:4px">{badge(True)}<b>Do</b></div>Green-topped cards show the approved way.</div><div style="flex:1"><div style="display:flex;gap:8px;align-items:center;margin-bottom:4px">{badge(False)}<b>Don't</b></div>Red-topped cards show a common mistake.</div><div style="flex:1"><b style="font-size:14px">&#9671;</b> <b>Proposed rule</b><br>Written for this guide, not taken from the live product. The marketing team lead confirms it.</div></div>'''

def logo_main(T):
    k = T["id"]
    if k == "majeurs":
        hero = stage(img("mj_black", 400), "#fff", 170, edge="#0002") + '<div style="height:12px"></div>' + stage(img("mj_white", 400), "#000", 170, edge="#000")
        desc = "The Majeurs logo is a single wordmark: the name in black or white. There is no symbol and no strapline lockup."
        files = [("Logo, black", "SVG", "Light backgrounds"), ("Logo, white", "SVG", "Dark backgrounds"), ("Favicon 48 px", "PNG", "Browser tab"), ("Icon 200 px", "PNG", "App and social avatar"), ("Apple touch icon 180 px", "PNG", "Phone home screen")]
        extra = f'<div style="display:flex;gap:14px;align-items:center;margin-top:14px">{img("mj_icon", 56, "border:1px solid #0002")}<span style="font-size:11.5px;line-height:1.5;color:#333">The icon is a black M on white. Use it only where a small square is needed (browser tab, app icon, social avatar).</span></div>'
    elif k == "mande":
        hero = stage(img("md_black", 400), "#fff", 170, edge="#0002") + '<div style="height:12px"></div>' + stage(img("md_white", 400), "#1d2522", 170, edge="#1d2522")
        desc = "The Mande logo has two parts: a green and red mark, and the MANDE lettering. The lettering comes in black (light backgrounds) or off-white (dark backgrounds). The green and red marks never change."
        files = [("Logo, black lettering", "SVG", "Light backgrounds"), ("Logo, white lettering", "SVG", "Dark backgrounds"), ("Favicon (green and red marks)", "SVG", "Browser tab, app icon"), ("Favicon, multi-size", "ICO", "Browsers, Windows"), ("Favicon 84 px", "PNG", "Raster favicon"), ("Shop favicon 16 px", "PNG", "Shop tab")]
        extra = f'<div style="display:flex;gap:14px;align-items:center;margin-top:14px">{img("md_fav", 56, "border:1px solid #0002;border-radius:8px;background:#fff")}<span style="font-size:11.5px;line-height:1.5;color:#333">In very tight spaces (dashboard sidebar, phone top bar) the product uses a plain MANDE text wordmark in letter-spaced Inter ExtraBold. Use it there only, never in marketing.</span></div>'
    else:
        hero = f'<div style="display:grid;grid-template-columns:1fr 1.7fr;gap:12px">{stage(img("in_mark", 110), "#faf9f8", 170, edge="#0002")}{stage(img("in_word_b", 260), "#faf9f8", 170, edge="#0002")}</div><div style="height:12px"></div><div style="display:grid;grid-template-columns:1fr 1.7fr;gap:12px">{stage(img("in_mark_w", 110), "#14110e", 170, edge="#14110e")}{stage(img("in_word_w", 260), "#14110e", 170, edge="#14110e")}</div>'
        desc = "The tool has two logo forms: the shield mark (a charcoal shield with a grey M) and the MAJEURS wordmark. Use the mark where space is tight, such as the collapsed sidebar, and the wordmark where there is room. Never show both side by side."
        files = [("Shield mark, colour", "SVG", "Light backgrounds"), ("Shield mark, black", "PNG", "One-colour use"), ("Shield mark, white", "PNG", "Dark backgrounds"), ("Wordmark, black", "SVG", "Light backgrounds"), ("Wordmark, white", "SVG", "Dark backgrounds"), ("Favicon 32 px", "PNG", "Browser tab")]
        extra = small("Brand gold (#B5933E) and charcoal (#373435) belong to the logo artwork only. They are never interface colours.", 12)
    frows = "".join(f'<div style="display:grid;grid-template-columns:1fr 46px 160px;gap:10px;padding:7px 0;border-bottom:1px solid #0002;font-size:11.5px"><b>{a}</b><span style="color:#555">{b}</span><span style="color:#333">{c}</span></div>' for a, b, c in files)
    return f'''{title("The logo", desc, T)}
<div style="margin-top:22px">{hero}</div>
{h2("Logo files", T, 24)}{frows}{extra}
{small("Files are in the shared brand folder under Logos. If you cannot find one, ask the marketing team lead. Do not screenshot or redraw it.", 12)}'''

def logo_bg(T):
    k = T["id"]
    if k == "majeurs":
        L = [("White", "#ffffff", "mj_black", 1), ("Sand", "#e2dddb", "mj_black", 1), ("Black", "#000000", "mj_white", 1), ("Night", "#16181b", "mj_white", 1), ("Brown", "#53390b", "mj_white", 1), ("Cream", "#f7e9c5", "mj_black", 1)]
        bad = [("Gold", "#b2902f", "mj_black"), ("Charcoal", "#4d4d4d", "mj_black")]
        w = 190
    elif k == "mande":
        L = [("White", "#ffffff", "md_black", 1), ("Mist", "#f0f4f2", "md_black", 1), ("Grey ground", "#f4f5f6", "md_black", 1), ("Deep green", "#0c4d2b", "md_white", 1), ("Mist dark", "#1d2522", "md_white", 1), ("Ink", "#171717", "md_white", 1)]
        bad = [("Mande green", "#08783e", "md_white"), ("Green tint", "#ebf8f0", "md_white")]
        w = 190
    else:
        L = [("Page", "#faf9f8", "in_word_b", 1), ("Card", "#fefdfd", "in_word_b", 1), ("Dark page", "#14110e", "in_word_w", 1), ("Dark card", "#211d1a", "in_word_w", 1)]
        bad = [("Brown", "#6e4022", "in_word_w"), ("Selected tint", "#ffefe6", "in_word_w")]
        w = 190
    def tile(name, bg, lg, ok):
        r = contrast(bg, "#000000" if "b" in lg.split("_")[-1] or lg.endswith("black") else "#ffffff")
        dark_art = lg.endswith("white") or lg.endswith("_w")
        r = contrast(bg, "#ffffff" if dark_art else "#000000")
        cc = OK if ok else BAD
        wmark = img(lg, 90) if k == "internal" and False else img(lg, w)
        return f'<div>{stage(wmark, bg, 92, edge="#0002")}<div style="display:flex;gap:6px;align-items:center;margin-top:7px;font-size:11px">{badge(ok)}<span><b>{name}</b> <span style="color:#555">{bg.upper()} &middot; {r:.1f}:1</span></span></div></div>'
    good = "".join(tile(a, b, c, True) for a, b, c, _ in L)
    badt = "".join(tile(a, b, c, False) for a, b, c in bad)
    note = {"majeurs": "Gold is a reaction colour and never a background. Charcoal gives the black logo only 2.5:1.",
            "mande": "On the Mande green and green tint, the green and red marks lose contrast or disappear. Use a white or dark ground instead.",
            "internal": "Brown is the action colour, so it is not used as a ground. On the pale tint the white logo almost disappears (1.1:1). Keep the logo on the page and card colours, light or dark."}[k]
    extra = ""
    if k == "internal":
        extra = h2("Shield mark on backgrounds", T) + f'<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px">' + "".join(f'<div>{stage(img(lg, 64), bg, 92, edge="#0002")}<div style="font-size:11px;margin-top:7px;display:flex;gap:6px;align-items:center">{badge(True)}<b>{n}</b></div></div>' for n, bg, lg in [("Page", "#faf9f8", "in_mark"), ("White", "#ffffff", "in_mark"), ("Dark page", "#14110e", "in_mark_w"), ("Dark card", "#211d1a", "in_mark_w")]) + '</div>'
    return f'''{title("Logo on backgrounds", "Use the black (or colour) logo on light backgrounds and the white logo on dark backgrounds. These are the approved grounds. Ratios show the contrast between logo colour and ground.", T)}
{h2("Approved", T, 20)}<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px">{good}</div>
{h2("Not approved", T)}<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px">{badt}</div>{small(note, 8)}{extra}'''

def logo_space(T):
    k = T["id"]
    def clear(lk, W, ratio, label, bg="#fff"):
        # ratio is x as a fraction of logo height (or width for the square mark)
        Hh = {"mj_black": W * 101 / 653, "md_black": W * 84 / 355, "in_word_b": W * 101 / 653, "in_mark": W}[lk]
        x = Hh * ratio if lk != "in_mark" else W * ratio
        ow, oh = W + 2 * x, Hh + 2 * x
        sq = lambda l, t: f'<div style="position:absolute;left:{l}px;top:{t}px;width:{x:.1f}px;height:{x:.1f}px;background:rgba(37,99,235,.14);border:1px solid #2563eb;box-sizing:border-box;display:flex;align-items:center;justify-content:center;font:700 11px Arial,sans-serif;color:#1d4ed8">x</div>'
        return f'<div style="width:{ow:.0f}px;height:{oh:.0f}px;position:relative;border:1.5px dashed #2563eb;box-sizing:border-box;background:{bg}">{sq(0,0)}{sq(ow-x-3,0)}{sq(0,oh-x-3)}{sq(ow-x-3,oh-x-3)}<div style="position:absolute;left:{x-1.5:.1f}px;top:{x-1.5:.1f}px;outline:1px solid #9ca3af">{img(lk, W)}</div></div><div style="font-size:11.5px;line-height:1.5;margin-top:10px;color:#333"><b>{label}</b></div>'
    if k == "majeurs":
        diagram = clear("mj_black", 340, 1.0, "x = the height of the logo, on all four sides.")
    elif k == "mande":
        diagram = clear("md_black", 340, 0.5, "x = half the height of the logo, on all four sides.")
    else:
        diagram = '<div style="display:flex;gap:30px;align-items:flex-start"><div>' + clear("in_mark", 120, 0.25, "Mark: x = a quarter of its width.") + '</div><div>' + clear("in_word_b", 280, 1.0, "Wordmark: x = the height of the wordmark.") + '</div></div>'
    sizes = {"majeurs": [(90, "Smallest allowed"), (104, "Mobile header"), (130, "Desktop header"), (151, "Large desktop")],
             "mande": [(101, "Smallest allowed"), (120, "Sidebar and header"), (180, "Large"), (260, "Hero")],
             "internal": [(80, "Smallest wordmark"), (104, "Sidebar header"), (150, "Large")]}[k]
    lg = {"majeurs": "mj_black", "mande": "md_black", "internal": "in_word_b"}[k]
    srow = "".join(f'<div style="display:flex;flex-direction:column;gap:8px;font-size:11px;line-height:1.4">{img(lg, w)}<span><b>{w} px wide</b><br>{lab}</span></div>' for w, lab in sizes)
    mark = ""
    if k == "internal":
        mark = '<div style="margin-top:16px;display:flex;gap:28px;align-items:flex-end">' + "".join(f'<div style="font-size:11px;line-height:1.4">{img("in_mark", w)}<div style="margin-top:8px"><b>{w} px</b><br>{lab}</div></div>' for w, lab in [(24, "Smallest mark"), (36, "Collapsed sidebar"), (64, "Login and splash"), (120, "Large")]) + '</div>'
    minw = {"majeurs": "90 px", "mande": "101 px", "internal": "24 px (mark) and 80 px (wordmark)"}[k]
    return f'''{title("Clear space and size", "Keep a margin of clear space around the logo. Nothing else (text, page edges, other logos, photos) enters the dashed area. Sizes are shown at actual size on a standard screen.", T)}
<div style="margin-top:26px">{diagram}</div>
{h2("Sizes", T, 30)}<div style="display:flex;gap:30px;align-items:flex-end;flex-wrap:wrap;padding:20px;border:1px solid #0002;border-radius:4px;background:#fff">{srow}</div>{mark}
{small("Minimum size on screen: " + minw + ". &#9671; The clear-space rule is a proposal for the marketing team lead to confirm; screen sizes come from the live product. Never draw a border, ring, circle or box around the logo: the clear space is its only protection.", 12)}'''

def logo_misuse(T):
    k = T["id"]
    lg = {"majeurs": "mj_black", "mande": "md_black", "internal": "in_word_b"}[k]
    wdt = 170
    base = f'width:{wdt}px;display:block;'
    def t(label, stage_bg, inner, extra=""):
        return f'<div>{stage(inner, stage_bg, 84, extra=extra)}<div style="display:flex;gap:7px;align-items:flex-start;margin-top:7px;font-size:11px;line-height:1.4">{badge(False)}<span><b style="color:{BAD}">Don\'t</b> {label}</span></div></div>'
    busy = "repeating-linear-gradient(45deg,#d9a441 0 10px,#2b6cb0 10px 20px,#e8e1d5 20px 30px)"
    name = {"majeurs": "MAJEURS", "mande": "MANDE", "internal": "MAJEURS"}[k]
    tiles = [
      t("stretch or squash it.", "#fff", f'<img src="{U(lg)}" alt="" style="{base}transform:scale(1.3,.55)">'),
      t("change its colours.", "#fff", f'<img src="{U(lg)}" alt="" style="{base}filter:invert(27%) sepia(95%) saturate(4000%) hue-rotate(250deg)">'),
      t("rotate or tilt it.", "#fff", f'<img src="{U(lg)}" alt="" style="{base}transform:rotate(-16deg)">'),
      t("add shadows, glows or effects.", "#fff", f'<img src="{U(lg)}" alt="" style="{base}filter:drop-shadow(5px 6px 3px rgba(0,0,0,.55)) drop-shadow(0 0 8px #f59e0b)">'),
      t("use the wrong colour for the ground.", "#3d3a38", f'<img src="{U(lg)}" alt="" style="{base}">'),
      t("place it on a busy photo or pattern.", busy, f'<img src="{U(lg)}" alt="" style="{base}">'),
      t("put a border, ring, outline or frame around it.", "#fff", f'<div style="border:3px solid #000;border-radius:50%;padding:12px 10px"><img src="{U(lg)}" alt="" style="width:110px;display:block"></div>'),
      t("put it in a circle, box or badge.", "#fff", f'<div style="width:84px;height:84px;border-radius:42px;background:#e2dddb;display:flex;align-items:center;justify-content:center"><img src="{U(lg)}" alt="" style="width:62px;display:block"></div>'),
      t("retype it in another font.", "#fff", f'<span style="font-family:Georgia,serif;font-style:italic;font-weight:700;font-size:26px;color:#000">{name}</span>'),
      t("crop it or crowd it.", "#fff", f'<div style="position:absolute;left:-30px;top:44px"><img src="{U(lg)}" alt="" style="width:230px;display:block"></div><div style="position:absolute;right:6px;top:8px;font:700 11px Arial,sans-serif;background:#000;color:#fff;padding:3px 6px">NEW</div>'),
    ]
    good = [
      (f'<img src="{U(lg)}" alt="" style="{base}">', "#fff", "Use it as supplied, on its approved ground."),
      (f'<img src="{U(lg.replace("black","white").replace("_b","_w") if k!="internal" else "in_word_w")}" alt="" style="{base}">', {"majeurs": "#000", "mande": "#0c4d2b", "internal": "#14110e"}[k], "Switch to the white logo on dark grounds."),
      (f'<div style="padding:18px;border:1px dashed #2563eb">{img(lg, 120)}</div>', "#fff", "Leave the full clear space, with no border or ring."),
    ]
    gt = "".join(f'<div>{stage(v, bg, 96)}<div style="display:flex;gap:7px;align-items:flex-start;margin-top:7px;font-size:11px;line-height:1.4">{badge(True)}<span><b style="color:{OK}">Do</b> {tx}</span></div></div>' for v, bg, tx in good)
    return f'''{title("Logo: do and don't", "Ten mistakes we see most often, and the right way. The logo never wears a border or ring: the clear space is its protection.", T)}
{h2("Do", T, 20)}<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px">{gt}</div>
{h2("Don't", T)}<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px">{"".join(tiles)}</div>'''

def partner_page(T):
    k = T["id"]
    lgb = {"majeurs": "mj_black", "mande": "md_black", "internal": "in_word_b"}[k]
    lgw = {"majeurs": "mj_white", "mande": "md_white", "internal": "in_word_w"}[k]
    dark = {"majeurs": "#000", "mande": "#0c4d2b", "internal": "#14110e"}[k]
    W = 112
    def pn(c="#000", size=17, ls=2, extra=""):
        return f'<span style="font:700 {size}px Georgia,serif;letter-spacing:{ls}px;color:{c};white-space:nowrap;{extra}">PARTNER</span>'
    def sep(c="#000", h=36): return f'<span style="display:block;width:1px;height:{h}px;background:{c};flex:none"></span>'
    def row(inner, gap=24): return f'<div style="display:flex;align-items:center;gap:{gap}px">{inner}</div>'
    good = [
      (row(f'{img(lgb, W)}{sep()}{pn()}'), "#fff", "Ours first, a thin divider, then the partner. Gap of 2x each side of the divider; equal visual height."),
      (row(f'{img(lgw, W)}{sep("#fff")}{pn("#fff")}'), dark, "On dark grounds both logos switch to white (or the partner's own white version)."),
    ]
    gt = "".join(f'<div>{stage(v, bg, 96)}<div style="display:flex;gap:7px;align-items:flex-start;margin-top:7px;font-size:11px;line-height:1.4">{badge(True)}<span><b style="color:{OK}">Do</b> {tx}</span></div></div>' for v, bg, tx in good)
    def t(label, inner):
        return f'<div>{stage(inner, "#fff", 84)}<div style="display:flex;gap:7px;align-items:flex-start;margin-top:7px;font-size:11px;line-height:1.4">{badge(False)}<span><b style="color:{BAD}">Don\'t</b> {label}</span></div></div>'
    tiles = [
      t("make one logo much bigger than the other.", row(f'{img(lgb, 70)}{sep(h=44)}{pn(size=30)}', 18)),
      t("crowd them: no gap and no divider.", row(f'{img(lgb, W)}{pn()}', 4)),
      t("box, ring or frame the pair.", f'<div style="border:2px solid #000;border-radius:8px;padding:12px 16px">{row(f"{img(lgb, 90)}{sep(h=30)}{pn(size=15)}", 16)}</div>'),
      t("put the partner first, or swap the order.", row(f'{pn()}{sep()}{img(lgb, W)}')),
      t("recolour the partner logo to our brand colour.", row(f'{img(lgb, W)}{sep()}{pn(T["accent"] if k != "majeurs" else "#b2902f")}')),
      t("misalign them or build your own version.", f'<div style="display:flex;align-items:flex-start;gap:24px">{img(lgb, W)}<span style="display:block;width:1px;height:36px;background:#000;margin-top:14px"></span><span style="margin-top:22px">{pn(size=14)}</span></div>'),
    ]
    rules = ["Only use a lockup file approved by the marketing team lead. Designers never assemble one.",
             "Order: our logo first, partner second. The same order on every piece.",
             "Gap: 2x on each side of the divider, where x is the clear-space unit from the logo page. Divider: a 1 px line in the logo colour, about 1.4 times the logo height.",
             "Size: equal visual height. If the partner logo is square or round, make it slightly smaller so the weight matches.",
             "Colour: black on light grounds, white on dark. Use the partner's one-colour version; never tint it with our colours.",
             "Placement: a footer or a &ldquo;with&rdquo; line. A partner logo never replaces ours or sits inside our clear space.",
             "Check the partner's own guidelines, and get approval before anything is released."]
    rl = "".join(f'<li style="margin-bottom:4px">{x}</li>' for x in rules)
    return ("Partner logos", title("Partner and co-branding logos", "Our logo next to another company's. The partner shown here is a placeholder.", T) + f'''{h2("Do", T, 16)}<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px">{gt}</div>
{h2("Don't", T, 18)}<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 14px">{"".join(tiles)}</div>
{h2("The rules", T, 16)}<ul style="margin:0 0 0 18px;padding:0;font-size:11.5px;line-height:1.45;color:#222">{rl}</ul>''', False)

def palette_pages(T):
    groups = DATA[T["id"]]["palettes"]
    pages, cur, rows = [], [], 0
    for g in groups:
        sw = g["swatches"]; r = -(-len(sw) // 4)
        if rows + r + .5 > 6.6 and cur:
            pages.append(cur); cur, rows = [], 0
        cur.append(g); rows += r + .5
    if cur: pages.append(cur)
    out = []
    for i, gs in enumerate(pages):
        body = ""
        for g in gs:
            tiles = "".join(f'<div style="min-width:0"><div style="height:74px;background:{s["hex"]};color:{text_on(s["hex"])};border-radius:{0 if T["id"]=="majeurs" else 6}px;border:1px solid #0002;padding:7px 8px;box-sizing:border-box;font-size:9.5px;line-height:1.35;display:flex;flex-direction:column;justify-content:flex-end"><b style="font-size:10.5px">{e(s["name"])}</b>{s["hex"].upper()}<br>RGB {", ".join(map(str, rgb(s["hex"])))}<br>CMYK {cmyk(s["hex"])}</div><div style="font-size:10px;line-height:1.35;color:#444;margin-top:5px">{e(s["role"])}</div></div>' for s in g["swatches"])
            body += f'<h2 style="margin:18px 0 9px;font-size:13px;letter-spacing:.04em;text-transform:uppercase;color:{T["ink"]}">{e(g["title"])}</h2><div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px">{tiles}</div>'
        sub = "HEX is for screens and video, RGB for editing software, CMYK for print. CMYK values are starting points converted from the screen colours: always proof before a print run. Never match a colour by eye." if i == 0 else "Continued."
        extra = ""
        if i == len(pages) - 1:
            extra = small("Print is CMYK. Get a printed proof and have the marketing team lead approve it before a run.", 14)
        out.append(("Colour palette", title("Colour palette" + (f" ({i+1} of {len(pages)})" if len(pages) > 1 else ""), sub, T) + body + extra, False))
    return out

def pairings_page(T):
    allsw = {s["name"]: s["hex"] for g in DATA[T["id"]]["palettes"] for s in g["swatches"]}
    allsw.setdefault("White", "#ffffff")
    tiles = []
    for fg, bg in DATA[T["id"]]["pairings"]:
        r = contrast(allsw[fg], allsw[bg])
        v = ("AAA", OK, "Good for all text") if r >= 7 else ("AA", OK, "Good for body text") if r >= 4.5 else ("Large only", WARN, "Large text, field edges, icons") if r >= 3 else ("Fails", BAD, "Do not use for text")
        tiles.append(f'<div><div style="height:78px;background:{allsw[bg]};color:{allsw[fg]};border:1px solid #0002;border-radius:{0 if T["id"]=="majeurs" else 6}px;padding:10px 12px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:center;gap:2px"><span style="font-size:26px;font-weight:700;line-height:1">Aa</span><span style="font-size:10.5px;line-height:1.3">{e(fg)} on {e(bg)}</span></div><div style="font-size:11px;margin-top:6px"><b style="color:{v[1]}">{v[0]}</b> {r:.1f}:1<br><span style="color:#555">{v[2]}</span></div></div>')
    gaps = {"majeurs": "<b>Two pairings on the live site are below the standard:</b> white on the WhatsApp green button (2.0:1) and white on the gold hover state of black buttons (3.0:1). Recommendation for the marketing team lead: black text on the WhatsApp green (10.6:1) and a darker hover colour. Until decided, do not use these pairings in new work.",
            "mande": "<b>Two things on the live product are below the standard:</b> the thin field border (1.2:1 on white; 3:1 is recommended for the edge of a form field) and slate text on the grey ground (4.4:1). Recommendation: a darker field border such as Slate (4.8:1), and Ink text whenever the background is grey.",
            "internal": "<b>Rule:</b> use the &ldquo;control edge&rdquo; colour (3.9:1) for the edges of fields and quiet buttons. The thin line colour (1.2:1) is for dividers only. Check both light and dark themes."}[T["id"]]
    prop = {"majeurs": [("White", 60, "#fff"), ("Sand", 25, "#e2dddb"), ("Black", 12, "#000"), ("Gold", 3, "#b2902f")],
            "mande": [("White and grey", 80, "#f4f5f6"), ("Green", 12, "#08783e"), ("Red", 3, "#8c3232"), ("Other", 5, "#34a96c")],
            "internal": [("Neutrals", 90, "#faf9f8"), ("Brown", 6, "#6e4022"), ("Status", 4, "#e4f9e8")]}[T["id"]]
    bar = '<div style="display:flex;height:34px;border:1px solid #0002;border-radius:4px;overflow:hidden">' + "".join(f'<div style="width:{w}%;background:{c};color:{text_on(c)};font-size:10px;display:flex;align-items:center;justify-content:center;white-space:nowrap">{w}%</div>' for n, w, c in prop) + '</div><div style="display:flex;gap:16px;margin-top:6px;font-size:10.5px;color:#444">' + "".join(f'<span>{n} {w}%</span>' for n, w, c in prop) + '</div>'
    return ("Colour pairings", title("Readable colour pairings", "The ratio is the standard accessibility measure (WCAG): 4.5:1 or more is good for normal text; 3:1 is the minimum for very large text. Ratios on this page are calculated from the HEX values.", T) + f'<div style="margin-top:20px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px">{"".join(tiles)}</div><div style="margin-top:18px;padding:12px 14px;background:{"#fff7e6" if T["id"]!="internal" else "#eaf4ff"};border-left:3px solid {WARN if T["id"]!="internal" else "#004f8a"};font-size:11.5px;line-height:1.55;color:#222">{gaps}</div>' + h2("Proportions on a typical screen (proposal)", T, 18) + bar, False)

# ---------------- brand-specific do/don't content ----------------
def dd_colour(T):
    k = T["id"]
    if k == "majeurs":
        P = [
         (mj_btn("Add to cart"), "Pressable things are black.", mj_btn("Add to cart", "gold"), "fill buttons or backgrounds with gold."),
         (f'<div style="background:#e2dddb;padding:14px 18px;font:13px Arial,sans-serif">Trade programme details</div>', "Separate sections with sand bands.", f'<div style="font:13px Arial,sans-serif;display:flex;gap:10px;align-items:center"><span style="color:#2563eb;text-decoration:underline">Learn more</span><span style="background:#16a34a;color:#fff;padding:3px 8px;border-radius:3px">SALE</span></div>', "add new accents such as blue links or green tags."),
         (f'<div style="font-family:Arial,sans-serif"><div style="font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#7a6a3f;margin-bottom:4px">New arrivals</div><div style="font-size:22px">Dining chairs</div></div>', "Use muted gold for small labels above a heading.", f'<div style="font-family:Arial,sans-serif;font-size:22px;color:#b2902f">Dining chairs</div>', "set headings or body text in gold."),
         (mj_btn("Buy on WhatsApp", "wa"), "Black text on the WhatsApp green button.", mj_btn("Buy on WhatsApp", "wa_bad"), "use white text on WhatsApp green (2.0:1)."),
         (f'<div style="font:13px Arial,sans-serif;color:#4d4d4d">Delivery in 6 weeks. Charcoal text reads clearly.</div>', "Use charcoal or ink for readable text.", f'<div style="font:13px Arial,sans-serif;color:#aaa">Delivery in 6 weeks. Grey text fades.</div>', "use grey (#AAAAAA) for text on white (2.3:1)."),
         (f'<div style="font:12px Arial,sans-serif;width:170px"><div style="border:1px solid #d9534f;padding:6px 8px;display:flex;gap:6px;align-items:center;color:#d9534f"><b>!</b> Enter a valid phone number</div></div>', "Show an error with red, words and an icon.", f'<div style="font:12px Arial,sans-serif;width:170px"><div style="border:1px solid #d9534f;padding:6px 8px;color:#999">0803</div></div>', "show an error with a red outline alone."),
        ]
    elif k == "mande":
        P = [
         (f'<div style="display:flex;gap:8px">{md_btn("Save changes")}{md_btn("Cancel", "outline")}</div>', "One green main action per screen.", f'<div style="display:flex;gap:8px">{md_btn("Save changes", "red")}{md_btn("Cancel", "primary")}</div>', "make the main action red, or two green buttons."),
         (f'<div style="display:flex;gap:14px;font:12px Inter,Arial,sans-serif;border-bottom:1px solid #e2e8f0"><span style="padding:6px 0;border-bottom:2px solid #8c3232;color:#8c3232;font-weight:600">Active</span><span style="padding:6px 0;color:#64748b">Drafts</span><span style="padding:6px 0;color:#64748b">Closed</span></div>', "Use red only to show state: the active tab, switch on, unread dot.", f'<div style="background:#8c3232;color:#fff;padding:14px 18px;border-radius:10px;font:600 13px Inter,Arial,sans-serif">Big summer sale!</div>', "use red as decoration or for promotions."),
         (f'<div style="font:12px Inter,Arial,sans-serif;background:#ebf8f0;border:1px solid #08783e55;border-radius:8px;padding:9px 12px">Selected row: Dining chairs</div>', "Use the green tint behind selected items.", f'<div style="font:600 12px Inter,Arial,sans-serif;background:#08783e;color:#fff;border-radius:8px;padding:22px 18px;width:180px">Selected row</div>', "fill large areas with saturated green."),
         (f'<div style="font:12px Inter,Arial,sans-serif;color:#171717;background:#f4f5f6;padding:12px 14px;border-radius:8px">Ink text on a grey ground</div>', "Use Ink text whenever the ground is grey.", f'<div style="font:12px Inter,Arial,sans-serif;color:#64748b;background:#f4f5f6;padding:12px 14px;border-radius:8px">Slate text on a grey ground (4.4:1)</div>', "put slate text on grey grounds."),
         (md_field("#64748b"), "Give fields a visible edge (Slate, 4.8:1).", md_field("#e2e8f0"), "use the thin line colour for a field edge (1.2:1)."),
         (f'<div style="font:12px Inter,Arial,sans-serif;display:flex;gap:8px;align-items:center"><span style="padding:3px 9px;border-radius:999px;background:#fef3c7;color:#92400e;font-weight:600">Awaiting approval</span></div>', "Pair status colours with a word.", f'<div style="font:12px Inter,Arial,sans-serif;color:#d97706">Awaiting approval</div>', "set orange text straight on white (3.2:1)."),
        ]
    else:
        P = [
         (f'<div style="display:flex;gap:8px">{in_btn("Save quote")}{in_btn("Cancel", "secondary")}</div>', "One brown button per screen.", f'<div style="display:flex;gap:6px">{in_btn("Save")}{in_btn("Print")}{in_btn("Send")}</div>', "brown-fill several buttons on one screen."),
         (f'<div style="display:flex;gap:8px">{in_status("Delivered","success")}{in_status("In progress","warning")}</div>', "Put a word beside every status colour.", f'<div style="display:flex;gap:14px;font:12px Arial,sans-serif;align-items:center">{in_status("", "success", dot_only=True)}{in_status("", "warning", dot_only=True)}</div>', "show a status with a coloured dot alone."),
         (in_field("#857f79"), "Use the control-edge colour for field edges (3.9:1).", in_field("#e8e6e3"), "use the thin line colour for a field edge (1.2:1)."),
         (f'{in_status("Delivered","success")}', "Keep each status text on its own tint.", f'{in_status("Cancelled","danger",mismatch=True)}', "mix a status text colour with another status tint."),
         (f'<div style="display:flex;gap:8px"><div style="padding:8px;background:#faf9f8;border:1px solid #e8e6e3;border-radius:6px;font:11px Arial,sans-serif;color:#211d1a">Light</div><div style="padding:8px;background:#14110e;border:1px solid #393530;border-radius:6px;font:11px Arial,sans-serif;color:#faf9f8">Dark</div></div>', "Use the paired light and dark colours.", f'<div style="padding:8px 14px;background:#050505;border-radius:6px;font:11px Arial,sans-serif;color:#adc">Inverted by hand</div>', "invert colours by hand for dark mode."),
         (in_btn("Save quote"), "Keep gold in the logo artwork only.", in_btn("Save quote", "gold"), "use brand gold as a fill, highlight or link colour."),
        ]
    return ("Colour in use", title("Colour: do and don't", "How the palette behaves in real interfaces.", T) + '<div style="margin-top:20px"></div>' + pairs_grid(P, T, 2, 100), False)

def dd_type(T):
    k = T["id"]
    F = {"majeurs": "Arial,sans-serif", "mande": "Inter,Arial,sans-serif", "internal": "Arial,sans-serif"}[k]
    spec = {"majeurs": ([("Display", "Nordique Pro Regular", "64 / 70", "Hero statements"), ("Heading 1", "Nordique Pro Regular", "56 / 64", "Page titles"), ("Heading 2", "Nordique Pro Regular", "40 / 48", "Section titles"), ("Heading 3", "Nordique Pro Regular", "32 / 40", ""), ("Heading 4", "Nordique Pro Regular", "24 / 31", ""), ("Lead", "Helvetica Neue", "18", "Intro paragraphs"), ("Body", "Helvetica Neue Light", "16", "Light on white"), ("Small", "Helvetica Neue", "14", "Captions, notes"), ("Eyebrow", "Helvetica Neue", "14, capitals, +2 px", "Muted gold label"), ("Button", "Helvetica Neue Bold", "14, capitals, +1 px", "")],
                           "Two typefaces: Nordique Pro (headings, Regular only) and Helvetica Neue (everything else). Both are commercially licensed and supplied by the marketing team lead; they are not in the shared files. Helvetica or Arial is the stand-in. The naira sign does not exist in either typeface, so prices show it in Arial."),
            "mande": ([("Heading", "Inter Semibold", "20 to 24", "Page and card titles"), ("Body", "Inter Regular", "14 / 21", "Default text"), ("Button", "Inter Medium", "14", "Sentence case"), ("Table header", "Inter Semibold", "12, capitals", "The one place for capitals"), ("Big number", "Inter Semibold", "24", "Overview figures"), ("Text wordmark", "Inter ExtraBold", "letter-spaced", "Sidebar and phone bar only")],
                      "One typeface: Inter, open source and free to download and use (fonts.google.com/specimen/Inter). Weights: Regular, Medium, Semibold, Bold. The naira sign is included."),
            "internal": ([("Page title", "Helvetica Now Display Bold", "28 / 32, -0.01 em", "One per screen"), ("Big total", "Helvetica Now Display Bold", "24 / 29", "Overview figures"), ("Section title", "Helvetica Now Display Bold", "20 / 25", ""), ("Small title", "Helvetica Now Text Bold", "16 / 21", ""), ("Body", "Helvetica Now Text Regular", "14", "Default"), ("Button", "Helvetica Now Text Bold", "14, sentence case", "No letter-spacing")],
                         "Two typefaces from the Helvetica Now family: Display (Medium, Bold) and Text (Regular, Medium, Bold). Commercially licensed and supplied by the marketing team lead; not in the shared files. Helvetica or Arial is the stand-in.")}[k]
    rows = [(f"<b>{a}</b>", b, c, d) for a, b, c, d in spec[0]]
    tb = table(rows, ["Style", "Typeface", "Size / leading (px)", "Notes"], ["20%", "32%", "24%", "24%"], T, 11)
    if k == "majeurs":
        P = [(f'<div style="font:400 26px {F}">Dining chairs</div>', "Headings in Nordique Pro Regular.", f'<div style="font:700 26px {F}">Dining chairs</div>', "make the display face bold."),
             (f'<div style="font:11px {F};letter-spacing:2px;text-transform:uppercase;color:#7a6a3f">Trade programme</div>', "Capitals only for small eyebrows and buttons.", f'<div style="font:600 13px {F};text-transform:uppercase;line-height:1.4;width:200px">Furniture built to order for hotels and offices</div>', "set whole paragraphs in capitals."),
             (f'<div style="font:300 13px {F};color:#1f252c;width:190px;line-height:1.5">Body copy at 16 px, light weight, on white.</div>', "Body copy dark on white.", f'<div style="font:300 10px {F};color:#aaa;width:190px;line-height:1.5">Body copy at 10 px, light grey on white.</div>', "go below 14 px, or use light grey."),
             (f'<div style="font:600 18px Arial,sans-serif">From &#8358;611,178.93</div>', "Show the naira first, with separators.", f'<div style="font:600 18px Arial,sans-serif">NGN 611178.93</div>', "write NGN, N or drop the separators.")]
    elif k == "mande":
        P = [(f'<div style="font:600 18px {F}">Create a new job</div>', "Sentence case for headings.", f'<div style="font:800 15px {F};text-transform:uppercase;letter-spacing:1px">CREATE A NEW JOB</div>', "use capitals or ExtraBold for headings."),
             (md_btn("Add product"), "Buttons: verb, sentence case, Medium weight.", md_btn("Add product", "caps"), "capitalise button labels."),
             (f'<div style="font:12.5px {F};width:170px;display:flex;justify-content:space-between"><span>Chairs</span><b>&#8358;2,450,000</b></div>', "Right-align money, with &#8358; and separators.", f'<div style="font:12.5px {F};width:170px;display:flex;justify-content:space-between"><b>2450000</b><span>Chairs</span></div>', "left-align figures or drop the &#8358;."),
             (f'<div style="font:12px {F};color:#171717;width:190px;line-height:1.5">Body text at 14 px in Ink.</div>', "Keep reading text 14 px or larger.", f'<div style="font:10px {F};color:#94a3b8;width:190px;line-height:1.5">Body text at 10 px in pale slate.</div>', "set body text below 12 px.")]
    else:
        P = [(f'<div style="font:700 24px {F};letter-spacing:-.01em">&#8358;2,450,000</div>', "Show totals large and bold so they scan.", f'<div style="font:400 11px {F}">&#8358;2,450,000</div>', "bury key figures in body-sized text."),
             (in_btn("Save quote"), "Sentence case labels and buttons.", in_btn("Save quote", "caps"), "use ALL CAPS for labels or buttons."),
             (f'<div style="font:700 20px {F}">Quote MJ-1042</div>', "Display weight for page and dialog titles.", f'<div style="font:700 20px {F}">MJ-1042 &nbsp; <span style="font-weight:700">Adeyemi &nbsp; 12 Jan</span></div>', "use Display for table rows or buttons."),
             (f'<div style="font:12px {F};color:#514c47;width:190px;line-height:1.5">Caption in the quieter grey, readable on the page colour.</div>', "Captions in the quieter grey (8.1:1).", f'<div style="font:11px {F};color:#cfcbc7;width:190px;line-height:1.5">Caption grey on grey, hard to read.</div>', "set captions in pale grey.")]
    return [("Typography", title("Typography", spec[1], T) + '<div style="margin-top:14px"></div>' + tb, False),
            ("Typography in use", title("Typography: do and don't", "Examples drawn with Arial or Inter stand-ins where the licensed typefaces are not available.", T) + '<div style="margin-top:20px"></div>' + pairs_grid(P, T, 2, 96), False)]

def dd_shape(T):
    k = T["id"]
    if k == "majeurs":
        P = [(mj_card(f'{prod(w=128, h=30, label="Product")}<div style="height:6px"></div>{mj_btn("View")}'), "Keep every corner square.", mj_card(f'{prod(w=128, h=30, label="Product")}<div style="height:6px"></div>{mj_btn("View","round")}', rounded=True), "round corners to &ldquo;soften&rdquo; the look."),
             (f'<div style="width:240px;font:11px Arial,sans-serif"><div style="background:#e2dddb;padding:10px 12px;margin-bottom:6px">Section A (sand band)</div><div style="border-top:1px solid #e2dddb;padding:10px 12px">Section B (thin sand line)</div></div>', "Separate with sand bands and thin lines.", f'<div style="display:flex;gap:10px">{mj_card("<div style='display:flex;align-items:center;justify-content:center;height:30px;font-size:11px'>Card A</div>", shadow=True, w=100)}{mj_card("<div style='display:flex;align-items:center;justify-content:center;height:30px;font-size:11px'>Card B</div>", shadow=True, w=100)}</div>', "add drop shadows to cards or buttons."),
             (prod("#f1eeed", 150, 80, "Product on sand 50%"), "Show products on the soft sand backdrop.", prod("#2b6cb0", 150, 80, "<span style='color:#fff'>Product on blue</span>"), "use a coloured or patterned backdrop."),
             (f'<div style="font:11px Arial,sans-serif;width:200px;line-height:1.6"><b style="font-size:14px">Dining chairs</b><div style="height:10px"></div>Space before each element lets it breathe.</div>', "Use whitespace before adding a divider.", f'<div style="font:11px Arial,sans-serif;width:200px;line-height:1.2;border:1px solid #000;padding:2px"><b style="font-size:14px">Dining chairs</b><div style="border-top:2px solid #000;margin:2px 0"></div>Everything has a line, a border and a badge.<div style="border-top:2px solid #000;margin:2px 0"></div>Crowded.</div>', "fill every gap with decoration."),
             (f'<div style="width:230px;height:90px;border:1px solid #0003;background:#fff;position:relative;font:10px Arial,sans-serif"><div style="position:absolute;left:20px;right:20px;top:14px;bottom:14px;background:#e2dddb;display:flex;align-items:center;justify-content:center">1,440 px box, 20 px margins</div></div>', "Centre the page in a 1,440 px box with 20 px margins (10 px on mobile).", f'<div style="width:230px;height:90px;border:1px solid #0003;background:#fff;position:relative;font:10px Arial,sans-serif"><div style="position:absolute;left:0;right:0;top:14px;bottom:14px;background:#e2dddb;display:flex;align-items:center;justify-content:center">Touches the edges</div></div>', "run content to the edge of the screen."),
             (f'<div style="display:flex;gap:10px">{prod("#f1eeed", 60, 60, "Sq")}{prod("#f1eeed", 60, 60, "Sq")}</div>', "Crop photos square or in rectangles.", f'<div style="display:flex;gap:10px"><div style="width:60px;height:60px;border-radius:30px;background:#f1eeed;display:flex;align-items:center;justify-content:center;font:10px Arial,sans-serif;color:#555">Circle</div></div>', "crop product photos into circles (avatars only).")]
    elif k == "mande":
        P = [(f'<div style="display:flex;gap:10px;align-items:flex-end">{md_btn("Save")}{md_card("<div style='display:flex;align-items:center;justify-content:center;height:30px;text-align:center'><b>Card</b></div>", 14, 70)}{md_card("<div style='display:flex;align-items:center;justify-content:center;height:30px;text-align:center'><b>Panel</b></div>", 10, 70)}</div>', "Match the corner to the element: 8 controls, 10 panels, 14 to 18 cards.", f'<div style="display:flex;gap:10px;align-items:flex-end">{md_btn("Save","pill")}{md_card("<div style='display:flex;align-items:center;justify-content:center;height:30px;text-align:center'><b>Card</b></div>", 0, 70)}{md_card("<div style='display:flex;align-items:center;justify-content:center;height:30px;text-align:center'><b>Panel</b></div>", 30, 70)}</div>', "use one corner everywhere, or square corners."),
             (f'<div style="display:flex;flex-direction:column;gap:8px;width:200px">{md_field(w=200)}{md_field(label="Quantity", val="24", w=200)}</div>', "Space things in steps: 4, 8, 12, 16, 24, 32.", f'<div style="display:flex;flex-direction:column;gap:3px;width:200px">{md_field(w=200)}<div style="height:19px"></div>{md_field(label="Quantity", val="24", w=200)}</div>', "use arbitrary gaps such as 13 or 22 px."),
             (md_card("<b>Jobs this week</b><div style='color:#64748b;margin-top:4px'>24 open</div>", 14, 170), "Group content in a bordered card with a light shadow.", md_card("<b>Jobs this week</b><div style='color:#64748b;margin-top:4px'>24 open</div>", 14, 170, "0 14px 24px rgba(0,0,0,.45), 0 4px 0 rgba(0,0,0,.4)", "transparent"), "stack heavy shadows to make things pop."),
             (f'<div style="width:250px;height:92px;border:1px solid #e2e8f0;border-radius:8px;display:flex;overflow:hidden;font:10px Inter,Arial,sans-serif"><div style="width:62px;background:#f4f5f6;padding:8px">Sidebar</div><div style="flex:1;display:flex;flex-direction:column"><div style="height:20px;border-bottom:1px solid #e2e8f0;padding:4px 8px">Top bar</div><div style="padding:8px">Content</div></div></div>', "Keep the dashboard frame the same on every page.", f'<div style="width:250px;height:92px;border:1px solid #e2e8f0;border-radius:8px;display:flex;overflow:hidden;font:10px Inter,Arial,sans-serif"><div style="flex:1;display:flex;flex-direction:column"><div style="padding:8px">Content</div><div style="height:20px;border-top:1px solid #e2e8f0;padding:4px 8px">Top bar (moved)</div></div><div style="width:40px;background:#f4f5f6;padding:8px">Nav</div></div>', "move the sidebar or top bar between pages.")]
    else:
        P = [(f'<div style="display:flex;gap:10px;align-items:flex-end">{in_btn("Save")}{in_card("<div style='display:flex;align-items:center;justify-content:center;height:30px;text-align:center'><b>Card</b></div>", 80)}</div>', "Corners 6 px for controls, 10 px for cards and panels.", f'<div style="display:flex;gap:10px;align-items:flex-end">{in_btn("Save")}{in_card("<div style='display:flex;align-items:center;justify-content:center;height:30px;text-align:center'><b>Card</b></div>", 80, 0)}{in_card("<div style='display:flex;align-items:center;justify-content:center;height:30px;text-align:center'><b>Card</b></div>", 80, 24)}</div>', "mix square and heavily rounded corners."),
             (f'<div style="width:240px;border:1px solid #e8e6e3;border-radius:10px;background:#fefdfd;font:11px Arial,sans-serif;overflow:hidden"><div style="display:grid;grid-template-columns:1fr 1fr 1fr;background:#f4f2f1;padding:6px 10px;font-weight:700"><span>Quote</span><span>Client</span><span>Total</span></div><div style="display:grid;grid-template-columns:1fr 1fr 1fr;padding:6px 10px;border-top:1px solid #e8e6e3"><span>MJ-1042</span><span>Adeyemi</span><span>&#8358;2.4m</span></div><div style="display:grid;grid-template-columns:1fr 1fr 1fr;padding:6px 10px;border-top:1px solid #e8e6e3"><span>MJ-1043</span><span>Okoro</span><span>&#8358;880k</span></div></div>', "Use tables for records.", f'<div style="display:flex;flex-direction:column;gap:6px">{in_card("<b>MJ-1042</b> Adeyemi", 230)}{in_card("<b>MJ-1043</b> Okoro", 230)}</div>', "turn every record into a large card."),
             (f'<div style="width:250px;font:11px Arial,sans-serif"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><b style="font-size:15px">Quotes</b>{in_btn("New quote")}</div>{in_card("Content", 250)}</div>', "Main action top-right of the page.", f'<div style="width:250px;font:11px Arial,sans-serif;display:flex;flex-direction:column;gap:6px"><div style="display:flex;justify-content:space-between"><b style="font-size:15px">Quotes</b>{in_btn("Export","secondary")}</div>{in_card("Content", 250)}<div>{in_btn("New quote")}</div></div>', "scatter main actions through the page."),
             (f'<div style="display:flex;gap:10px;align-items:flex-end">{in_card("<b>Light</b><div style='color:#514c47;margin-top:4px'>Card</div>", 100)}{in_card("<b>Dark</b><div style='color:#d8d4d0;margin-top:4px'>Card</div>", 100, 10, True)}</div>', "Design every screen in light and dark.", f'<div style="background:#14110e;border-radius:10px;padding:10px"><div style="width:100px;box-sizing:border-box;background:#14110e;border:1px solid #393530;border-radius:10px;padding:12px;font:12px Arial,sans-serif;color:#211d1a"><b>Quote</b><div style="margin-top:4px">MJ-1042</div></div></div>', "ship a screen that only works in one theme.")]
    return ("Shape and layout", title("Shape and layout: do and don't", "Corners, depth, spacing and page structure.", T) + '<div style="margin-top:20px"></div>' + pairs_grid(P, T, 2, 112), False)

def dd_borders(T):
    k = T["id"]
    if k == "majeurs":
        P = [(f'<div style="font:11px Arial,sans-serif;width:220px"><div style="padding:9px 0;border-bottom:1px solid #e2dddb">Dining chairs</div><div style="padding:9px 0;border-bottom:1px solid #e2dddb">Side tables</div><div style="padding:9px 0">Storage</div></div>', "Use a 1 px sand line (#E2DDDB) between rows and sections.",
              f'<div style="font:11px Arial,sans-serif;width:220px;border:3px solid #000"><div style="padding:8px;border-bottom:3px solid #000">Dining chairs</div><div style="padding:8px;border-bottom:3px solid #000">Side tables</div><div style="padding:8px">Storage</div></div>', "frame everything in heavy black lines."),
             (f'<div style="display:flex;gap:10px">{mj_btn("Learn more","outline")}{mj_btn("Add to cart")}</div>', "Use a 1 px black outline for the secondary button.",
              f'<div style="display:flex;gap:10px"><span style="display:inline-flex;align-items:center;height:36px;padding:0 18px;font:700 12px Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;border:4px solid #000;border-radius:18px;background:#fff">Learn more</span>{mj_btn("Add to cart")}</div>', "make outline buttons thick or rounded."),
             (f'<div style="padding:5px;border-radius:0;outline:2px solid #b2902f;outline-offset:3px">{mj_btn("Add to cart")}</div>', "Use the gold outline only as the keyboard focus ring, offset from the element.",
              f'<div style="display:flex;gap:10px">{mj_btn("Add to cart","gold")}<span style="display:inline-flex;align-items:center;height:36px;padding:0 14px;line-height:1;font:700 12px Arial,sans-serif;border:2px solid #b2902f">Sale</span></div>', "leave a gold border on anything as decoration."),
             (prod("#f1eeed", 140, 70, "Product, no border"), "Let product photos sit on the sand backdrop with no border.",
              f'<div style="border:4px solid #000;padding:6px;background:#fff">{prod("#f1eeed", 132, 60, "Product")}</div>', "put a border or frame around a product photo."),
             (f'<div style="display:flex;gap:10px">{mj_card("<div style='display:flex;align-items:center;justify-content:center;height:30px;font-size:11px;font-weight:700'>Card</div>", w=100)}{mj_card("<div style='display:flex;align-items:center;justify-content:center;height:30px;font-size:11px;font-weight:700'>Card</div>", w=100)}</div>', "Keep every bordered shape square-cornered.",
              f'<div style="display:flex;gap:10px">{mj_card("<div style='display:flex;align-items:center;justify-content:center;height:30px;font-size:11px;font-weight:700'>Card</div>", rounded=True, w=100)}{mj_card("<div style='display:flex;align-items:center;justify-content:center;height:30px;font-size:11px;font-weight:700'>Card</div>", rounded=True, w=100)}</div>', "round the corners of a bordered box."),
             (f'<div style="width:200px;height:56px;background:#fff;display:flex;align-items:center;justify-content:center">{img("mj_black", 120)}</div>', "Leave the logo clean: the clear space is its only frame.",
              f'<div style="border:3px solid #000;border-radius:50%;padding:12px 8px">{img("mj_black", 110)}</div>', "ring or box the logo.")]
    elif k == "mande":
        P = [(md_card("<b>Quote QT-1042</b><div style='color:#64748b;margin-top:4px'>Due Friday</div>", 14, 180), "Use a 1 px Line border (#E2E8F0) around cards and panels.",
              f'<div style="width:180px;box-sizing:border-box;background:#fff;border:3px solid #08783e;border-left-width:8px;border-radius:14px;padding:12px;font:12px Inter,Arial,sans-serif"><b>Quote QT-1042</b><div style="color:#64748b;margin-top:4px">Due Friday</div></div>', "add thick coloured edges or coloured left stripes to cards."),
             (md_field(w=200), "Give form fields a Slate edge (#64748B, 4.8:1).",
              md_field(edge="#e2e8f0", w=200), "use the pale Line colour as a field edge (1.2:1)."),
             (f'<div style="display:flex;flex-direction:column;gap:6px">{md_field(w=200)}</div>'.replace('border:1px solid #64748b', 'border:1px solid #08783e;box-shadow:0 0 0 3px #08783e55'), "Show focus with the soft green ring, separate from the border.",
              md_field(edge="#64748b", w=200).replace('border:1px solid #64748b', 'outline:none;border:1px solid #64748b'), "remove the focus ring, or swap it for a thicker border."),
             (f'<div style="width:180px;box-sizing:border-box;background:#e8f5ee;border:1px solid #08783e;border-radius:10px;padding:10px 12px;font:12px Inter,Arial,sans-serif"><b>Selected</b></div>', "Mark selection with a green tint and a 1 px green border.",
              f'<div style="width:180px;box-sizing:border-box;background:#fff;border:4px solid #0ea255;border-radius:10px;padding:10px 12px;font:12px Inter,Arial,sans-serif"><b>Selected</b></div>', "mark selection with a thick saturated green border."),
             (f'<div style="width:220px;font:11px Inter,Arial,sans-serif"><div style="display:grid;grid-template-columns:1fr 1fr;padding:7px 4px;border-bottom:1px solid #e2e8f0"><span>QT-1042</span><span>Open</span></div><div style="display:grid;grid-template-columns:1fr 1fr;padding:7px 4px;border-bottom:1px solid #e2e8f0"><span>QT-1043</span><span>Paid</span></div></div>', "Separate table rows with 1 px dividers.",
              f'<div style="width:220px;font:11px Inter,Arial,sans-serif;border:1px solid #64748b;border-collapse:collapse"><div style="display:grid;grid-template-columns:1fr 1fr"><span style="padding:7px 4px;border:1px solid #64748b">QT-1042</span><span style="padding:7px 4px;border:1px solid #64748b">Open</span></div><div style="display:grid;grid-template-columns:1fr 1fr"><span style="padding:7px 4px;border:1px solid #64748b">QT-1043</span><span style="padding:7px 4px;border:1px solid #64748b">Paid</span></div></div>', "box every table cell."),
             (f'<div style="width:200px;height:56px;background:#fff;display:flex;align-items:center;justify-content:center">{img("md_black", 120)}</div>', "Leave the logo clean: the clear space is its only frame.",
              f'<div style="border:3px solid #08783e;border-radius:50%;padding:12px 8px">{img("md_black", 110)}</div>', "ring or box the logo.")]
    else:
        P = [(in_card("<b>Quote MJ-1042</b><div style='color:#514c47;margin-top:4px'>Adeyemi</div>", 180), "Use a 1 px Line border (#E8E6E3) on cards and dividers.",
              f'<div style="width:180px;box-sizing:border-box;background:#fefdfd;border:3px solid #6e4022;border-radius:10px;padding:12px;font:12px Arial,sans-serif"><b>Quote MJ-1042</b><div style="color:#514c47;margin-top:4px">Adeyemi</div></div>', "use thick or coloured borders on cards."),
             (in_field(w=200), "Use the Control edge (#857F79, 3.9:1) on fields and quiet buttons.",
              in_field(edge="#e8e6e3", w=200), "use the Line colour as a field edge (1.2:1)."),
             (f'<div style="padding:5px;border-radius:8px;outline:2px solid #6e4022;outline-offset:2px">{in_btn("Save")}</div>', "Show focus with a 2 px ring, offset from the element.",
              f'<div style="display:flex;gap:10px">{in_btn("Save","gold")}<span style="display:inline-flex;align-items:center;height:36px;padding:0 14px;line-height:1;font:700 12px Arial,sans-serif;border:2px solid #b5933e;border-radius:6px">Draft</span></div>', "use brand gold as a border or highlight."),
             (f'<div style="width:230px;font:11px Arial,sans-serif;border:1px solid #e8e6e3;border-radius:10px;overflow:hidden"><div style="display:grid;grid-template-columns:1fr 1fr;padding:7px 10px;border-bottom:1px solid #e8e6e3"><span>MJ-1042</span><span>Approved</span></div><div style="display:grid;grid-template-columns:1fr 1fr;padding:7px 10px"><span>MJ-1043</span><span>Draft</span></div></div>', "Separate table rows with horizontal dividers.",
              f'<div style="width:230px;font:11px Arial,sans-serif"><div style="display:grid;grid-template-columns:1fr 1fr"><span style="padding:7px 10px;border:1px solid #857f79">MJ-1042</span><span style="padding:7px 10px;border:1px solid #857f79">Approved</span></div><div style="display:grid;grid-template-columns:1fr 1fr"><span style="padding:7px 10px;border:1px solid #857f79">MJ-1043</span><span style="padding:7px 10px;border:1px solid #857f79">Draft</span></div></div>', "draw a box around every table cell."),
             (f'<div style="display:flex;gap:10px">{in_card("<b>Light</b>", 90)}{in_card("<b>Dark</b>", 90, 10, True)}</div>', "Use the dark-theme border (#393530) in dark mode.",
              f'<div style="background:#14110e;padding:10px;border-radius:10px"><div style="width:100px;box-sizing:border-box;background:#14110e;border:1px solid #e8e6e3;border-radius:10px;padding:12px;font:12px Arial,sans-serif;color:#faf9f8"><b>Dark</b></div></div>', "reuse light-theme borders on dark backgrounds."),
             (f'<div style="width:200px;height:56px;background:#faf9f8;display:flex;align-items:center;justify-content:center">{img("in_word_b", 120)}</div>', "Leave the logo clean: the clear space is its only frame.",
              f'<div style="border:3px solid #6e4022;border-radius:50%;padding:12px 8px">{img("in_word_b", 110)}</div>', "ring or box the logo.")]
    return ("Borders", title("Borders: do and don't", "Where lines belong, and one firm rule: never a border or ring around the logo.", T) + '<div style="margin-top:20px"></div>' + pairs_grid(P, T, 2, 80), False)

def dd_buttons(T):
    k = T["id"]
    if k == "majeurs":
        P = [(f'<div style="display:flex;gap:8px">{mj_btn("Request a quote")}{mj_btn("See range", "outline")}</div>', "One black button per section; secondary in outline.", f'<div style="display:flex;gap:8px">{mj_btn("Request a quote")}{mj_btn("See range")}</div>', "put two black buttons side by side."),
             (mj_btn("Add to cart"), "Short verb labels, in capitals by design.", mj_btn("Click here to learn more", "soft"), "use vague labels or sentence-case light buttons."),
             (mj_btn("Join trade programme", "brown"), "Brown is for the trade programme only.", f'<div style="display:flex;gap:8px">{mj_btn("Add to cart", "brown")}</div>', "use brown for ordinary calls to action."),
             (mj_btn("Add to cart", "focus"), "Keep a visible gold focus outline for keyboard users.", mj_btn("Add to cart"), "remove outlines for looks."),
             (mj_btn("Sold out", "disabled"), "A disabled button is grey and says why.", mj_btn("Add to cart", "shadow"), "add shadows or glows."),
             (f'<div style="display:flex;gap:8px">{mj_btn("Add", "primary")}{mj_btn("Buy on WhatsApp","wa")}</div>', "Green only for the WhatsApp button.", f'<div style="display:flex;gap:8px">{mj_btn("Subscribe","wa")}</div>', "use WhatsApp green for other actions.")]
    elif k == "mande":
        P = [(f'<div style="display:flex;gap:8px">{md_btn("Save changes")}{md_btn("Cancel", "outline")}</div>', "Outline or text-only for the less important action.", f'<div style="display:flex;gap:8px">{md_btn("Cancel")}{md_btn("Save changes", "outline")}</div>', "style the cancel as the main button."),
             (md_btn("Add product"), "Label with a verb.", md_btn("OK"), "use OK, Submit or Click here."),
             (md_btn("Save", "focus"), "Keep the soft green focus ring visible.", md_btn("Save"), "remove outlines for looks."),
             (f'<div style="font:11px Inter,Arial,sans-serif;display:flex;flex-direction:column;gap:6px;align-items:flex-start">{md_btn("Publish","disabled")}<span style="color:#64748b">Add a photo to publish.</span></div>', "Say why a button is disabled.", md_btn("Publish", "disabled"), "leave a disabled button unexplained."),
             (f'<div style="display:flex;gap:8px">{md_btn("Mark as read","red")}</div>', "Red button only for state-related secondary actions.", f'<div style="display:flex;gap:8px">{md_btn("Buy now","red")}</div>', "use red as a second call to action."),
             (md_btn("Add product", "primary"), "32 px tall, 8 px corners.", md_btn("Add product", "pill"), "use pill-shaped buttons.")]
    else:
        P = [(f'<div style="display:flex;gap:8px">{in_btn("Save quote")}{in_btn("Cancel","secondary")}</div>', "Primary brown plus a secondary with a visible edge.", f'<div style="display:flex;gap:8px">{in_btn("Save quote")}{in_btn("Cancel","ghost")}</div>', "hide an important action as a ghost button."),
             (in_card(f'<b>Delete quote MJ-1042?</b><div style="margin:6px 0 10px;color:#514c47">This cannot be undone.</div><div style="display:flex;gap:6px">{in_btn("Cancel","secondary")}{in_btn("Delete","danger_solid")}</div>', 210), "Confirm destructive actions in a dialog that names the item.", f'<div style="display:flex;gap:8px">{in_btn("Delete","danger_solid")}</div>', "delete on a single click."),
             (in_btn("Save quote"), "Say what the button does: Save quote.", in_btn("Submit"), "use OK or Submit."),
             (f'<div style="display:flex;flex-direction:column;gap:6px;align-items:flex-start;font:11px Arial,sans-serif">{in_btn("Mark as shipped","disabled")}<span style="color:#514c47">Add a tracking number to continue.</span></div>', "Say why a button is disabled.", in_btn("Mark as shipped","disabled"), "leave a disabled button without a reason."),
             (f'<div style="display:flex;gap:8px">{in_btn("Delete draft","danger")}</div>', "Red outline for delete; solid red only to confirm.", f'<div style="display:flex;gap:8px">{in_btn("Delete draft")}</div>', "use brown for delete, or red for save."),
             (in_btn("Save quote"), "40 px tall (36 in this sheet), 6 px corners, bold labels.", in_btn("SAVE QUOTE", "caps"), "set labels in capitals with tracking.")]
    return ("Buttons in use", title("Buttons: do and don't", "The button is the clearest expression of each brand. Keep to these rules.", T) + '<div style="margin-top:20px"></div>' + pairs_grid(P, T, 2, 100), False)

def dd_voice(T):
    k = T["id"]
    if k == "majeurs":
        P = [(f'<div style="font:13px Arial,sans-serif;width:200px;line-height:1.4"><b style="font-size:15px">Built to order, in volume.</b></div>', "Lead with the fact.", f'<div style="font:13px Arial,sans-serif;width:200px;line-height:1.4"><b style="font-size:15px">Amazing handcrafted pieces you will love!</b></div>', "lead with superlatives or call us a furniture maker."),
             (mj_btn("Request a quote"), "Plain verbs.", mj_btn("Click here to get a quote"), "write vague labels."),
             (f'<div style="font:12px Arial,sans-serif;width:210px;border-left:0;border:1px solid #d9534f;padding:8px 10px;line-height:1.4">We could not place the order. Try again, or contact us.</div>', "Say what happened and what to do.", f'<div style="font:12px Arial,sans-serif;width:210px;border:1px solid #d9534f;padding:8px 10px">Oops, something went wrong :(</div>', "use slang, emoji or exclamation marks."),
             (f'<div style="font:600 18px Arial,sans-serif">From &#8358;611,178.93</div>', "Naira first, with separators.", f'<div style="font:600 18px Arial,sans-serif;color:#d9534f">SALE!!! BUY NOW NGN 611178</div>', "shout, or drop the &#8358;.")]
    elif k == "mande":
        P = [(md_btn("Save changes"), "Name the action.", md_btn("Submit"), "use generic labels."),
             (f'<div style="font:12px Inter,Arial,sans-serif;width:210px;border:1px solid #fecaca;background:#fef2f2;border-radius:8px;padding:9px 11px;line-height:1.45;color:#7f1d1d">We could not save this job. Try again, or contact support.</div>', "Say what happened and how to fix it.", f'<div style="font:12px Inter,Arial,sans-serif;width:210px;border:1px solid #fecaca;background:#fef2f2;border-radius:8px;padding:9px 11px;color:#7f1d1d">ERROR 500: Operation failed</div>', "show codes and blame."),
             (f'<div style="font:12px Inter,Arial,sans-serif;width:200px;text-align:center;color:#171717"><b>No jobs yet</b><div style="color:#64748b;margin:3px 0 8px">Create your first job to get started.</div>{md_btn("Create job")}</div>', "Empty screens say what the area is for and give the next action.", f'<div style="font:12px Inter,Arial,sans-serif;color:#64748b">No data</div>', "leave an empty screen blank."),
             (f'<div style="font:12px Inter,Arial,sans-serif;width:200px;color:#171717;line-height:1.5">Delete this job? This cannot be undone.</div>', "Name the object and the result.", f'<div style="font:12px Inter,Arial,sans-serif;width:200px;line-height:1.5">Are you sure you want to proceed?</div>', "use vague pronouns or generic confirmations.")]
    else:
        P = [(f'<div style="font:12px Arial,sans-serif;width:210px;line-height:1.45">Quote MJ-1042 not found.</div>', "Name the record.", f'<div style="font:12px Arial,sans-serif;width:210px;line-height:1.45">Oops! We couldn&rsquo;t find that.</div>', "use jokes or marketing language."),
             (f'<div style="font:12px Arial,sans-serif;width:215px;line-height:1.45">Cancel quote MJ-1042? The client will not be notified.</div>', "State the consequence before a destructive action.", f'<div style="font:12px Arial,sans-serif;width:215px">Are you sure?</div>', "hide consequences behind &ldquo;Are you sure?&rdquo;."),
             (f'<div style="display:flex;gap:6px">{in_status("Draft","info")}{in_status("Shipped","info")}{in_status("Delivered","success")}</div>', "Use one fixed set of status words.", f'<div style="display:flex;gap:6px">{in_status("Done","success")}{in_status("Finished","success")}</div>', "say Done on one screen and Delivered on another."),
             (f'<div style="font:12px Arial,sans-serif;width:200px;text-align:center"><b>No quotes yet.</b><div style="margin:6px 0">{in_btn("Create a quote")}</div></div>', "Give the next action.", f'<div style="font:12px Arial,sans-serif;width:200px;text-align:center">Nothing here yet.</div>', "leave an empty state with no action.")]
    return ("Voice and tone", title("Voice and tone", {"majeurs": "Confident, restrained, factual. We say what a thing is, what it costs and what happens next. We build for scale, so we talk about volume, repeatability and reliability, not adjectives.", "mande": "Plain, helpful, direct. Mande is used to get work done, so say what is happening and what to do next. &#9671; Say &ldquo;you&rdquo; for the person and &ldquo;Mande&rdquo; for the platform.", "internal": "Terse, factual, specific. Staff are mid-task: name the thing, give the number, state the status. &#9671; No exclamation marks, jokes or marketing language."}[k], T) + '<div style="margin-top:20px"></div>' + pairs_grid(P, T, 2, 100) + small("The tagline is <b>We build for scale.</b> with the full stop. It is the only company line. It is not &ldquo;handcrafted African furniture&rdquo;. Money is always written with &#8358; and separators (&#8358;2,450,000), never NGN or N.", 16), False)

def motion_video(T):
    k = T["id"]
    rows = {"majeurs": [("Colour change, hover", .3, ".3 to .35 s"), ("Menus, drawers, dialogs sliding in", .3, "about .3 s"), ("Product image zoom", .7, ".7 s")],
            "mande": [("Hover, colour change", .18, ".15 to .2 s &#9671;"), ("Menus, popovers, panels, dialogs", .3, "under .3 s"), ("Tab underline sliding", .25, "about .25 s &#9671;")],
            "internal": [("Menus and popovers", .18, ".15 to .2 s &#9671;"), ("Side panels, dialogs", .3, "under .3 s"), ("Sidebar collapse", .25, "about .25 s &#9671;")]}[k]
    bars = "".join(f'<div style="display:grid;grid-template-columns:200px 1fr 90px;gap:10px;align-items:center;font-size:11.5px;margin-bottom:5px"><span>{a}</span><div style="height:12px;background:#0001;border-radius:6px"><div style="width:{b/0.8*100:.0f}%;height:12px;background:{T["accent"] if k!="internal" else "#6e4022"};border-radius:6px"></div></div><span style="color:#444">{c}</span></div>' for a, b, c in rows)
    curve = ""
    if k == "majeurs":
        curve = '<div style="display:flex;gap:16px;align-items:center;margin-top:8px"><svg width="110" height="110" viewBox="0 0 110 110" role="img" aria-label="Ease in, ease out curve"><rect x="5" y="5" width="100" height="100" fill="none" stroke="#0003"/><path d="M5 105 C47 105 63 5 105 5" fill="none" stroke="#000" stroke-width="2.5"/></svg><div style="font-size:11.5px;line-height:1.5;color:#333"><b>One easing everywhere:</b> ease in, ease out: a gentle start, quickest in the middle, a soft landing (in code, ease-in-out). In video software use &ldquo;Easy Ease&rdquo; or &ldquo;Ease In and Out&rdquo;.</div></div>'
    else:
        curve = small("Use ease in, ease out for every move in video and animation: a gentle start, a soft landing (&ldquo;Easy Ease&rdquo; in most video software). Simple fades and slides; no bounce, spin or looping motion.", 8)
    # video mock-ups
    if k == "majeurs":
        endcard = f'<div style="aspect-ratio:16/9;background:#000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px">{img("mj_white", 150)}<div style="font:300 11px Arial,sans-serif;color:#fff">We build for scale.</div></div>'
        lower = '<div style="aspect-ratio:16/9;background:#4a4744;position:relative;font:10px Arial,sans-serif;color:#bbb"><span style="position:absolute;left:8px;top:6px">Footage</span><div style="position:absolute;left:0;bottom:16px;background:#000;color:#fff;padding:7px 14px"><b style="letter-spacing:1px">AMARA OKORO</b><br>Head of production</div></div>'
        bad = f'<div style="aspect-ratio:16/9;background:repeating-linear-gradient(45deg,#d9a441 0 10px,#2b6cb0 10px 20px,#e8e1d5 20px 30px);display:flex;align-items:flex-end;justify-content:flex-end;padding:8px">{img("mj_black", 70)}</div>'
        good = f'<div style="aspect-ratio:16/9;background:repeating-linear-gradient(45deg,#d9a441 0 10px,#2b6cb0 10px 20px,#e8e1d5 20px 30px);display:flex;align-items:flex-end;justify-content:flex-end;padding:0"><div style="background:#000;padding:6px 10px">{img("mj_white", 70)}</div></div>'
        tips = ["End card: black background, white logo centred with full clear space, tagline beneath.", "Lower thirds: square-cornered black bar with white text, or white bar with black text. No gold bars.", "Titles: Nordique Pro Regular for headlines, Helvetica Neue for supporting lines."]
    elif k == "mande":
        endcard = f'<div style="aspect-ratio:16/9;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;border:1px solid #0002">{img("md_black", 150)}<div style="font:500 11px Inter,Arial,sans-serif;color:#171717">We build for scale.</div></div>'
        lower = '<div style="aspect-ratio:16/9;background:#4a4744;position:relative;font:10px Inter,Arial,sans-serif;color:#bbb"><span style="position:absolute;left:8px;top:6px">Footage</span><div style="position:absolute;left:10px;bottom:14px;background:#fff;color:#171717;padding:7px 12px;border-radius:8px"><b>Amara Okoro</b><br>Head of production</div></div>'
        bad = f'<div style="aspect-ratio:16/9;background:#08783e;display:flex;align-items:flex-end;justify-content:flex-end;padding:8px">{img("md_white", 70)}</div>'
        good = f'<div style="aspect-ratio:16/9;background:#0c4d2b;display:flex;align-items:flex-end;justify-content:flex-end;padding:8px">{img("md_white", 70)}</div>'
        tips = ["End card: white or deep-green background, logo centred with clear space, tagline in Inter Medium.", "Lower thirds: rounded 8 px bar, white with Ink text, or green with white text. Red for emphasis only.", "Titles: Inter Semibold for headlines, Inter Regular for supporting lines."]
    else:
        endcard = f'<div style="aspect-ratio:16/9;background:#faf9f8;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;border:1px solid #0002">{img("in_mark", 44)}{img("in_word_b", 120)}<div style="font:11px Arial,sans-serif;color:#211d1a">We build for scale.</div></div>'
        lower = '<div style="aspect-ratio:16/9;background:#4a4744;position:relative;font:10px Arial,sans-serif;color:#bbb"><span style="position:absolute;left:8px;top:6px">Screen recording</span><div style="position:absolute;left:14px;top:30px;border:2px solid #6e4022;border-radius:6px;width:80px;height:24px"></div><div style="position:absolute;left:8px;top:22px;width:18px;height:18px;border-radius:9px;background:#6e4022;color:#fff;font:700 11px Arial;display:flex;align-items:center;justify-content:center">1</div></div>'
        bad = f'<div style="aspect-ratio:16/9;background:#4a4744;position:relative;font:10px Arial,sans-serif;color:#bbb"><div style="position:absolute;left:14px;top:30px;border:2px solid #b5933e;border-radius:6px;width:80px;height:24px"></div></div>'
        good = f'<div style="aspect-ratio:16/9;background:#4a4744;position:relative;font:10px Arial,sans-serif;color:#bbb"><div style="position:absolute;left:14px;top:30px;border:2px solid #d19c7d;border-radius:6px;width:80px;height:24px"></div></div>'
        tips = ["Training videos: show the real tool in the light theme; use dark only when teaching it. Add captions.", "End card: Page colour background, shield mark or wordmark centred with clear space, tagline beneath.", "Callouts on screen recordings: a brown outline or numbered badge. Never gold."]
    vcap = {"majeurs": ("Logo on busy footage: sit it on a solid black band.", "Logo straight on busy footage."), "mande": ("Use the white logo on the deep green.", "White logo on Mande green: the marks lose contrast."), "internal": ("Callout in brown (on dark footage, the light brown).", "Callout in brand gold.")}[k]
    vg = f'<div><div style="border-top:3px solid {OK}">{good}</div>{cap(True, vcap[0], T)}</div>'
    vb = f'<div><div style="border-top:3px solid {BAD}">{bad}</div>{cap(False, vcap[1], T)}</div>'
    lb = '<div style="font-size:11px;margin-top:6px;color:#444">&#9671; Lower thirds / callouts</div>'
    tl = "".join(f'<li style="margin-bottom:5px">{t}</li>' for t in tips)
    return ("Motion, video and social", title("Motion, video and social", "Starting points for editors and motion designers. &#9671; The video and social guidance is proposed; the timings come from the live product.", T) + f'''{h2("Motion timing", T, 14)}{bars}{curve}
{h2("End card and lower third (16:9) &#9671;", T, 16)}<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px"><div>{endcard}<div style="font-size:11px;margin-top:6px;color:#444">End card</div></div><div>{lower}{lb}</div></div>
{h2("Logo on footage", T, 14)}<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">{vg}{vb}</div>
<ul style="margin:14px 0 0 18px;padding:0;font-size:11.5px;line-height:1.5;color:#222">{tl}<li>Colour: use the HEX or RGB values in this guide. Do not eyeball colours.</li><li>Provide a still version of any animation, and captions on every video.</li></ul>''', False)

def checklist(T):
    k = T["id"]
    L = {"majeurs": ["Anything pressable is black (brown only for trade, green only for WhatsApp).", "No rounded corners, no drop shadows on cards.", "Gold appears only on hover, focus or link states.", "Headings are Nordique Pro Regular; the rest is Helvetica Neue.", "Prices show &#8358; first with separators.", "No grey text on white, no white text on gold or WhatsApp green.", "One main button per section, with a verb label.", "The logo is the right colour for its ground, with full clear space.", "The tagline reads We build for scale."],
         "mande": ["One green main action per screen; red only for state.", "Corners follow the sizes on the shape page.", "Everything is Inter, in sentence case (table headers excepted).", "No slate text on grey, no orange or light-green text on white.", "Form fields have a visible edge and a visible focus ring.", "Money shows &#8358; with separators and is right-aligned in tables.", "Empty and error screens say what to do next.", "The right logo for the ground, with clear space, marks unaltered.", "The tagline reads We build for scale."],
         "internal": ["Exactly one brown main button on the screen.", "Every status has its word as well as its colour.", "Fields and quiet buttons have a clearly visible edge.", "The design works in both light and dark, using the paired colours.", "Gold and charcoal appear only in the logo.", "Records are in a table, summaries in cards; corners 6 and 10 px.", "Destructive actions use the red outline and confirm with the item named.", "Copy is short, uses the fixed status words, and &#8358; with separators.", "The tagline reads We build for scale."]}[k]
    items = "".join(f'<div style="display:flex;gap:10px;padding:8px 0;border-bottom:1px solid #0002;font-size:12px;line-height:1.45"><span style="width:14px;height:14px;border:1.5px solid #222;border-radius:3px;flex:none;margin-top:1px"></span><span>{t}</span></div>' for t in L)
    nd = ["Print is CMYK. Use the CMYK values in this guide as starting points, and always get a printed proof approved by the marketing team lead.", "Partner logos only appear as approved lockup files (see the partner page). Never assemble one yourself.", "Never put a border, ring, outline, frame, circle or badge around any logo.", "All motion eases in and out (ease-in-out, &ldquo;Easy Ease&rdquo;).", {"majeurs": None, "mande": "Nothing else is outstanding for Mande; ask the marketing team lead if a case is not covered.", "internal": None}[k]]
    ndl = "".join(f'<li style="margin-bottom:5px">{t}</li>' for t in nd if t)
    first = ["Read this guide once, end to end.", "Get the logo files and fonts from the marketing team lead.", "Build one practice layout using only the palette and type styles here.", "Run it against the checklist, then ask for a review before anything goes out."]
    fl = "".join(f'<li style="margin-bottom:5px">{t}</li>' for t in first)
    return ("Checklist", title("Pre-flight checklist", "Run every piece of work through this list before it is shared.", T) + f'<div style="margin-top:14px">{items}</div>' + h2("Ground rules and open items", T, 22) + p("These apply to everything made for this brand:", T, 11.5) + f'<ul style="margin:0 0 0 18px;padding:0;font-size:11.5px;line-height:1.5">{ndl}</ul>' + h2("Your first week", T, 18) + f'<ol style="margin:0 0 0 18px;padding:0;font-size:11.5px;line-height:1.5">{fl}</ol>', False)

# =====================================================================
def build(T):
    k = T["id"]
    pages = [("Cover", cover(T), True), ("Welcome", welcome(T), False), ("Logo", logo_main(T), False), ("Logo on backgrounds", logo_bg(T), False), ("Clear space and size", logo_space(T), False), ("Logo do and don't", logo_misuse(T), False), partner_page(T)]
    pages += palette_pages(T)
    pages.append(pairings_page(T))
    pages.append(dd_colour(T))
    pages += dd_type(T)
    pages.append(dd_shape(T))
    pages.append(dd_borders(T))
    pages.append(dd_buttons(T))
    pages.append(dd_voice(T))
    pages.append(motion_video(T))
    pages.append(checklist(T))
    total = len(pages)
    files = []
    for i, (sec, body, dark) in enumerate(pages, 1):
        if sec == "Cover":
            html_ = frame(T, "Version 1.0", body, i, total, dark=True) if T["id"] != "mande" else frame(T, "Version 1.0", body, i, total, dark=False)
        else:
            html_ = frame(T, sec, body, i, total)
        name = f"{k}-{i:02d}.dc.html"
        files.append((name, f"{T['name']} brand guide: {sec}", html_))
    return files

if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    manifest = {}
    for k, T in THEMES.items():
        for name, ttl, body in build(T):
            doc = SKEL % dict(title=e(ttl), link=T["link"], body=body)
            if LOCAL:
                doc = doc.replace('<script src="./support.js"></script>', "").replace("<x-dc>", "").replace("</x-dc>", "").replace("<helmet>", "").replace("</helmet>", "")
            open(os.path.join(OUT, name), "w").write(doc)
            manifest.setdefault(k, []).append(name)
    json.dump(manifest, open(os.path.join(OUT, "manifest.json"), "w"), indent=1)
    print({k: len(v) for k, v in manifest.items()})
