"""Optional browser integration test. Run from the repository root with Playwright and Chromium installed."""
import functools
import json
import shutil
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def check(page):
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.set_default_timeout(60000)

    def click(name):
        page.locator(f'[data-do="{name}"]').first.tap()

    def save():
        return page.evaluate('JSON.parse(localStorage.getItem("overdrive-1"))')

    page.wait_for_selector('#loader', state='hidden')
    click('career')
    def prize():
        return page.locator('.brief .detail strong').inner_text()
    for level, expected in [(0,'750 CR'),(3,'1,500 CR'),(2,'1,250 CR')]:
        click('difficulty'+str(level))
        assert prize()==expected,prize()
    click('entry1')
    assert page.locator('[data-do="difficulty1"]').get_attribute('aria-pressed')=='true'
    click('difficulty0')
    click('entry0')
    assert prize()=='1,250 CR'
    assert save()['missionDifficulty'][:3]==[2,0,1]
    click('chapter3')
    click('stage2')
    click('entry59')
    assert page.locator('[data-do="careerStart"]').is_disabled()
    for width, height in [(1280,720),(1024,768),(390,844),(844,390)]:
        page.set_viewport_size(dict(width=width, height=height))
        sizes=page.locator('.dialog').evaluate('(d)=>[d.scrollWidth,d.clientWidth,d.scrollHeight,d.clientHeight]')
        assert sizes[0]==sizes[1] and sizes[2]==sizes[3],(width,height,sizes)
    page.wait_for_function("document.getElementById('offline').textContent.toLowerCase().includes('offline ready')")
    legacy = dict(money=16000000,career={0:dict(win=True),5:dict(win=True),35:dict(win=True)},levels={0:[1,1,1,0],35:[2,1,2,1]},id=35)
    page.evaluate("s=>localStorage.setItem('overdrive-1',s)",json.dumps(legacy))
    page.reload()
    page.wait_for_selector('#loader', state='hidden')
    click('career')
    click('chapter0')
    click('entry4')
    click('difficulty2')
    assert save()['career']['14']['win'] and '35' not in save()['career']
    assert save()['levels']['0'] == [1,1,1,0]
    click('close')
    click('garage')
    click('catalog')
    assert page.locator('#inventory button').count()==18
    assert page.locator('[data-do="show35"]').count()==0
    assert save()['id']==0 and save()['levels']['35']==[2,1,2,1]
    click('show44')
    page.get_by_text('Senka GT',exact=True).first.wait_for()
    click('buy')
    assert save()['money']==15948000 and save()['id']==44
    page.context.set_offline(True)
    page.reload()
    page.wait_for_selector('#loader',state='hidden')
    click('career')
    click('chapter0')
    click('entry0')
    page.keyboard.press('ArrowUp')
    assert page.locator('.rounds .selected').get_attribute('data-do')=='entry14'
    page.keyboard.press('ArrowDown')
    click('entry4')
    assert page.locator('[data-do="difficulty2"]').get_attribute('aria-pressed')=='true'
    click('careerStart')
    page.wait_for_selector('#speed',timeout=90000)
    assert 'DRIFT 0 / 56' in page.locator('#hud').inner_text().upper()
    assert not errors, errors
    print('Passed responsive layout, difficulty, migration, starter purchase and offline drift trial')


with ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory=str(Path.cwd()))) as server, sync_playwright() as playwright:
    threading.Thread(target=server.serve_forever,daemon=True).start()
    with playwright.chromium.launch(executable_path=shutil.which('chromium'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader']) as browser:
        page=browser.new_page(viewport=dict(width=844,height=390),has_touch=True)
        page.goto(f'http://127.0.0.1:{server.server_port}/')
        check(page)
    server.shutdown()
