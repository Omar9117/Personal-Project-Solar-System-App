/* Cosmo: the Solar System Explorer assistant. One script, every page.
   Talks to a small Cloudflare Worker. No API key lives in this file. */
(function () {
  var me = document.currentScript;
  var base = me ? me.src.replace(/js\/assistant\.js.*$/, '') : '';
  // PASTE YOUR WORKER URL BETWEEN THE QUOTES (see the guide):
  var WORKER_URL = 'https://solar-system-explorer.omar20111109.workers.dev/';

  var css = '\
#cosmo-btn{position:fixed;right:18px;bottom:18px;z-index:9999;width:58px;height:58px;border-radius:50%;border:1px solid rgba(103,232,249,.5);background:radial-gradient(circle at 30% 30%,#1b3a6b,#070c20);color:#67e8f9;font-size:26px;cursor:pointer;box-shadow:0 0 22px rgba(103,232,249,.35)}\
#cosmo-btn:hover{box-shadow:0 0 30px rgba(103,232,249,.7)}\
#cosmo{position:fixed;right:18px;bottom:88px;z-index:9999;width:min(380px,calc(100vw - 36px));height:min(540px,calc(100vh - 120px));display:flex;flex-direction:column;border:1px solid rgba(103,232,249,.28);border-radius:18px;background:rgba(7,12,32,.96);box-shadow:0 18px 60px rgba(0,0,0,.5);backdrop-filter:blur(16px);color:#e0e7ff;font:14px/1.55 system-ui,sans-serif}\
#cosmo[hidden]{display:none}\
#cosmo .cosmo-h{display:flex;position:static;width:auto;height:auto;align-items:center;justify-content:space-between;padding:12px 16px;border-bottom:1px solid rgba(255,255,255,.08)}\
#cosmo .cosmo-h b{font-size:13px;letter-spacing:.12em;color:#67e8f9}\
#cosmo .cosmo-h button{background:none;border:0;color:#9aa6d6;font-size:22px;cursor:pointer}\
#cosmo-log{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px}\
.cosmo-m{max-width:88%;padding:9px 13px;border-radius:14px;white-space:pre-wrap;word-wrap:break-word}\
.cosmo-m.bot{align-self:flex-start;background:rgba(255,255,255,.07)}\
.cosmo-m.me{align-self:flex-end;background:rgba(103,232,249,.18)}\
#cosmo-chips{display:flex;flex-wrap:wrap;gap:6px;padding:0 14px 8px}\
#cosmo-chips button{border:1px solid rgba(103,232,249,.35);background:transparent;color:#67e8f9;border-radius:99px;padding:5px 11px;font-size:12px;cursor:pointer}\
#cosmo form{display:flex;gap:8px;padding:10px 12px;border-top:1px solid rgba(255,255,255,.08)}\
#cosmo input{flex:1;min-width:0;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.05);color:#fff;border-radius:10px;padding:9px 11px;font-size:14px}\
#cosmo form button{border:0;border-radius:10px;background:#67e8f9;color:#050816;font-weight:700;padding:0 14px;cursor:pointer}\
#cosmo form button:disabled{opacity:.5}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var btn = document.createElement('button');
  btn.id = 'cosmo-btn'; btn.type = 'button'; btn.title = 'Ask Cosmo'; btn.setAttribute('aria-label', 'Open the Cosmo assistant'); btn.textContent = '✦';
  var box = document.createElement('div');
  box.id = 'cosmo'; box.hidden = true;
  box.innerHTML = '<div class="cosmo-h"><b>COSMO · SPACE GUIDE</b><button type="button" aria-label="Close">×</button></div>' +
    '<div id="cosmo-log"></div><div id="cosmo-chips"></div>' +
    '<form><input id="cosmo-in" placeholder="Ask about the solar system..." autocomplete="off"><button type="submit">Send</button></form>';
  document.body.appendChild(btn); document.body.appendChild(box);

  var log = box.querySelector('#cosmo-log'), chips = box.querySelector('#cosmo-chips');
  var input = box.querySelector('#cosmo-in'), form = box.querySelector('form'), send = form.querySelector('button');
  var history = [], busy = false;

  function add(text, who) {
    var d = document.createElement('div'); d.className = 'cosmo-m ' + who; d.textContent = text;
    log.appendChild(d); log.scrollTop = log.scrollHeight; return d;
  }
  function pageText() {
    var main = document.querySelector('main') || document.body;
    var c = main.cloneNode(true);
    c.querySelectorAll('script,style,#cosmo,#cosmo-btn,nav,header,footer').forEach(function (n) { n.remove(); });
    return (c.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 6000);
  }
  function ask(q) {
    if (busy || !q) return; busy = true; send.disabled = true;
    add(q, 'me'); history.push({ role: 'user', content: q });
    var wait = add('Thinking...', 'bot');
    var fail = function (msg) { wait.textContent = msg; history.pop(); };
    if (WORKER_URL.indexOf('http') !== 0) {
      fail('Cosmo is not connected yet. The site owner needs to paste the Worker URL into js/assistant.js.');
      busy = false; send.disabled = false; return;
    }
    fetch(WORKER_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages: history.slice(-8),
        page: { title: document.title, text: pageText() }
      })
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok, d: d }; });
    }).then(function (x) {
      if (x.ok && x.d.answer) {
        wait.textContent = x.d.answer; history.push({ role: 'assistant', content: x.d.answer });
      } else {
        fail(x.d.error || 'Something went wrong. Please try again.');
      }
    }).catch(function () {
      fail('I could not reach Cosmo. Check your connection and try again.');
    }).then(function () { busy = false; send.disabled = false; log.scrollTop = log.scrollHeight; input.focus(); });
  }

  function chip(label, q) {
    var b = document.createElement('button'); b.type = 'button'; b.textContent = label;
    b.onclick = function () { ask(q); }; chips.appendChild(b);
  }
  chip('Summarize this page', 'Summarize this page in 4 short bullet points.');
  chip('Fun fact', 'Tell me one surprising fun fact related to this page.');
  chip('Explain simply', 'Explain what is on this page like I am 12.');

  var greeted = false;
  function toggle(open) {
    box.hidden = open === undefined ? !box.hidden : !open;
    if (!box.hidden) {
      if (!greeted) { greeted = true; add('Hi, I am Cosmo. Ask me anything about the planets, or tap a button to summarize this page.', 'bot'); }
      input.focus();
    }
  }
  btn.onclick = function () { toggle(); };
  box.querySelector(".cosmo-h button").onclick = function () { toggle(false); };
  form.onsubmit = function (e) { e.preventDefault(); var q = input.value.trim(); input.value = ''; ask(q); };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) toggle(false); });
})();
