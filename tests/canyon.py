"""Drive the canyon through the public UI and check return to the West Coast menu."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright
import shutil
import threading


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def run(page, url):
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('console', lambda msg: errors.append(msg.text) if msg.type == 'error' else None)
    page.set_default_timeout(90000)

    def click(name):
        page.locator(f'[data-do="{name}"]').first.evaluate('b=>b.click()')

    def text(selector):
        return page.locator(selector).first.inner_text().lower()

    page.goto(url)
    page.wait_for_selector('#loader', state='hidden')
    click('worlds')
    click('world1')
    assert page.locator('.outpost').count() == 8
    for width, height in [(1280,720),(1024,768),(390,844),(844,390)]:
        page.set_viewport_size(dict(width=width, height=height))
        sizes = page.locator('.dialog').evaluate('d=>[d.scrollWidth,d.clientWidth,d.scrollHeight,d.clientHeight]')
        print(width, height, sizes, flush=True)
        assert sizes[0] == sizes[1] and sizes[2] == sizes[3]
    click('kit0')
    assert page.locator('[data-do=kit0]').get_attribute('aria-pressed') == 'true'
    click('kit1')
    click('explore')
    page.wait_for_selector('#speed')
    assert text('#rank') == 'asphalt' and text('#lap') == 'off-road'
    page.keyboard.down('w')
    page.wait_for_function("Number(document.getElementById('speed').textContent)>2")
    page.keyboard.up('w')
    page.keyboard.press('m')
    click('dustRun')
    assert '1/14' in text('#message')
    page.keyboard.press('m')
    click('endTrial')
    page.keyboard.press('m')
    click('outpost2')
    click('navigate')
    page.wait_for_function("document.getElementById('message').textContent.includes('Eagle Point')")
    page.keyboard.press('m')
    click('outpost5')
    click('travel')
    assert text('#rank') == 'gravel' and text('#clock') == '97 m'
    page.keyboard.press('r')
    assert text('#speed') == '0'
    page.keyboard.press('Escape')
    click('exit')
    click('career')
    assert page.locator('.brief .detail').count()
    assert not errors,errors
    print('Passed Red Canyon controls, map, travel, reset and exit')


with ThreadingHTTPServer(('127.0.0.1',0),Handler) as server, sync_playwright() as playwright:
    threading.Thread(target=server.serve_forever,daemon=True).start()
    with playwright.chromium.launch(executable_path=shutil.which('chromium'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader']) as browser:
        run(browser.new_page(has_touch=True,service_workers='block'),f'http://127.0.0.1:{server.server_port}/')
    server.shutdown()
