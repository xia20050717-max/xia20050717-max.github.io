// 樓下的店：跟老闆說話。每一夜把能問的都問完、回答他，隔天他要記得。node pc/test/shop_talk.js game.html（build.py --game 的輸出）
const { chromium } = require('playwright');
const H = process.argv[2], O = '/tmp/w/shop_u.html';
require('./inj.js')(H, O);
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 960, height: 540 } });
  let bad = 0, W = 'p';
  p.on('pageerror', e => { bad++; console.log('ERR', e.message); });
  p.setDefaultTimeout(2500);
  await p.goto('file://' + O);
  await p.waitForTimeout(800);
  const E = c => p.evaluate(c => window.__e(c), c);
  const ok = (t, v, x = '') => { if (!v) { bad++; console.log('✗', t, x); } };
  const go = async (n, x) => {
    await E(`S=window.__b(${n}+1);S.n=${n};S.ph='pay';S.buy=[];S.stock=null;S.gone=[];S.gift='n';S.dfn=0;S.m=60;S.f.water='${W}';AR.hidden=true;${x};pay()`);
    await p.waitForTimeout(250);
  };
  const say = () => p.evaluate(() => { const e = document.querySelector('#ssy'); return e && !e.hidden ? e.getAttribute('aria-label') : ''; });
  const over = () => p.evaluate(() => { const e = document.querySelector('#snt'); return e.scrollHeight - e.clientHeight; });
  for (W of ['p', 'k']) { let clk = '{}'; for (let n = 0; n < (W == 'p' ? 4 : 3); n++) {
    await go(n, `S.clk=${clk}`);
    const seen = [], said = [];
    await p.click('#smn');
    said.push(await say());
    for (let k = 0; k < 6; k++) {
      const e = await p.$('#snt [data-q]');
      if (!e) break;
      ok(n + ' 小紙太長', await over() <= 2);
      seen.push(await e.innerText());
      await e.click();
      await p.waitForTimeout(60);
      said.push(await say());
      if (n == 1 && k == 1) { await p.waitForTimeout(500); await p.screenshot({ path: '/tmp/w/shop_ask.png' }); }
    }
    ok(W + n + ' 三個問題', seen.length >= 3, seen.join('/'));
    await p.waitForTimeout(3300);
    await p.click('#smn');
    await p.waitForTimeout(100);
    said.push(await say());
    const r = await p.$$('#snt [data-q]');
    ok(n + ' 換他問', r.length == 2, r.length);
    if (r.length) await r[n == 0 ? 1 : 0].click();
    await p.waitForTimeout(100);
    said.push(await say());
    ok(n + ' 記住了', !!(await E('S.clk.a' + n)));
    clk = await E('JSON.stringify(S.clk)');
    console.log(W, n, seen.join(' / '), '｜', said.join(' '));
  } }
  W = 'p';
  for (const n of [1, 2, 3]) {
    await go(n, 'S.clk={}');
    const c = await p.$$('.crt');
    ok('蓋著的水 ' + n, c.length == (n == 1 ? 1 : 2), c.length);
    ok('只有一疊露出一箱 ' + n, (await p.$$('.crt:not(.ok)')).length == 1);
    if (n == 2) await p.screenshot({ path: '/tmp/w/shop_open.png' });
    for (const e of c.slice(0, 1)) { await e.click(); await p.waitForTimeout(1250); ok('蓋好了 ' + n, (await e.getAttribute('class')).includes('ok')); ok('裝傻 ' + n, (await say()).includes('報紙'), await say()); if (n == 2) await p.screenshot({ path: '/tmp/w/shop_cover.png' }); await p.waitForTimeout(300); }
    await c[0].click(); ok('再點 ' + n, (await say()).includes('不要摸'), await say());
    await p.click('#smn'); ok('之後還能跟他說話 ' + n, (await say()) != '');
  }
  W = 'k';
  await go(3, 'S.clk={};S.stock=mkStock();S.stock.food=4');
  ok('第四夜他沒來', await p.$('#snb') && !(await p.$('#smn')));
  for (let k = 0; k < 2; k++) await p.click('.sl[data-i=food]');
  ok('沒有人攔', await E("S.buy.filter(i=>i=='food').length") == 2, await E('S.buy.join()'));
  await p.click('#home'); await p.waitForTimeout(400);
  ok('照樣能回家', !(await p.$('#shp')));
  W = 'p';
  await go(1, 'S.clk={}');
  await p.click('.sl[data-i=smoke]');
  await p.waitForTimeout(700);
  ok('買東西他會說話', (await say()).includes('送人'), await say());
  await p.waitForTimeout(3600);
  await p.click('#bskt .in button');
  await p.waitForTimeout(500);
  ok('放回去他會說話', (await say()).includes('不要了'), await say());
  await go(2, 'S.clk={ins:1}');
  await p.click('#smn');
  ok('記得昨天堅持買', (await say()).includes('留一點'), await say());
  console.log(bad ? bad + ' 個問題' : 'OK');
  await b.close();
})();
