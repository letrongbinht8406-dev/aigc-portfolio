import sys, os
from playwright.sync_api import sync_playwright

BASE = r"E:\AI\dsh\aigc-portfolio\assets\posters"
HTML = os.path.join(BASE, "compose.html")
TARGETS = sys.argv[1:] or ["p1", "p2", "p3", "p4", "p5", "p6"]

with sync_playwright() as p:
    b = p.chromium.launch(headless=True)
    pg = b.new_page(viewport={"width": 1200, "height": 1600}, device_scale_factor=1)
    pg.goto("file:///" + HTML.replace("\\", "/"))
    pg.wait_for_timeout(1200)
    for t in TARGETS:
        pg.evaluate("(c) => { document.body.className=''; const el=document.querySelector('.poster.'+c); el.style.display='block'; }", t)
        pg.wait_for_timeout(300)
        el = pg.query_selector(".poster." + t)
        out = os.path.join(BASE, "final_" + t + ".png")
        el.screenshot(path=out)
        pg.evaluate("(c) => document.querySelector('.poster.'+c).style.display=''", t)
        print("rendered", os.path.basename(out), os.path.getsize(out))
    b.close()
