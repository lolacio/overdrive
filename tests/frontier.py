"""Smoke test the three new regions sequentially in the same browser."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright
import os
import shutil
import threading


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def run(page, url):
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
    page.set_default_timeout(135000)

    def click(action):
        page.locator(f'[data-do="{action}"]').first.evaluate("button=>button.click()")

    def capture(name):
        folder = os.getenv('OVERDRIVE_SHOTS')
        if folder:
            page.screenshot(path=os.path.join(folder, name+'.png'))

    page.goto(url)
    page.wait_for_selector('#loader',state='hidden')
    for i, name, location, tire in [(3,"Black Ice",3,"Winter"),(4,"Paradise Island",7,"Trail"),(2,"Emerald Hills",6,"Trail")]:
        click('worlds')
        assert page.locator('.worldCard').count()==5
        click('world'+str(i))
        assert name in page.locator('.dialog h2').text_content()
        click('outpost'+str(location))
        click('explore')
        page.wait_for_selector('#loader',state='hidden')
        assert page.locator('#lap').text_content()==tire
        capture(name.replace(' ','-'))
        click('map')
        click('outpost0')
        click('travel')
        assert page.locator('#rank').text_content()=='Asphalt'
        capture('Town-'+str(i))
        click('map')
        click('dustRun')
        assert '1/' in page.locator('#message').text_content()
        if i==3:
            capture('Polar-Express')
        click('map')
        click('endTrial')
        page.keyboard.press('Escape')
        click('exit')
        assert not errors,errors
        print('Passed travel, night trial and exit in',name,flush=True)


with ThreadingHTTPServer(('127.0.0.1',0),Handler) as server, sync_playwright() as playwright:
    threading.Thread(target=server.serve_forever,daemon=True).start()
    with playwright.chromium.launch(executable_path=shutil.which('chromium'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader']) as browser:
        run(browser.new_page(viewport=dict(width=1060,height=596),service_workers='block'),f'http://127.0.0.1:{server.server_port}/')
    server.shutdown()
