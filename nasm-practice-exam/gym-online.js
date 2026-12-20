// ============================================================
// ONLINE EXTRAS — cloud sync, in-page confirm, desktop widget.
// The app sets window.GYM before this file loads. On the local file there is
// no window.claude, so everything here quietly does nothing.
// ============================================================
(function () {
  const C = window.GYM;
  const UKEY = C.key + '-updated';
  const ls = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} },
  };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  window.gymEsc = esc;

  // ---------- styles ----------
  const css = document.createElement('style');
  css.textContent = `
  .gym-pill{display:inline-flex;align-items:center;gap:6px;font:600 12px/1 system-ui,-apple-system,"Segoe UI",sans-serif;padding:6px 10px;border-radius:999px;border:1px solid ${C.colors.pillBorder||C.colors.border};color:${C.colors.pillText||C.colors.muted};background:transparent;white-space:nowrap}
  .gym-pill.ok{color:${C.colors.good};border-color:${C.colors.good}}
  button.gym-pill{cursor:pointer}
  button.gym-pill:hover{color:${C.colors.text};border-color:${C.colors.accent}}
  .gym-modal{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.55)}
  .gym-modal .box{background:${C.colors.card};color:${C.colors.text};border:1px solid ${C.colors.border};border-radius:12px;padding:20px;max-width:380px;width:100%;font:15px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.35)}
  .gym-modal .row{display:flex;gap:10px;justify-content:flex-end;margin-top:16px}
  .gym-modal button{font:600 14px system-ui,sans-serif;padding:9px 16px;border-radius:8px;border:1px solid ${C.colors.border};background:transparent;color:${C.colors.text};cursor:pointer}
  .gym-modal button.yes{background:${C.colors.accent};border-color:${C.colors.accent};color:#fff}
  body.gym-widget > *:not(#gymWidget):not(script):not(style){display:none!important}
  body.gym-widget{background:${C.colors.bg}!important;margin:0}
  #gymWidget{font:14px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif;color:${C.colors.text};background:${C.colors.bg};min-height:100vh}
  #gymWidget .bar{display:flex;align-items:center;gap:8px;padding:8px 10px 8px 12px;background:${C.colors.bar};color:${C.colors.barText};font-weight:700;app-region:drag;-webkit-app-region:drag;position:sticky;top:0}
  #gymWidget .bar .sp{flex:1}
  #gymWidget .bar button{app-region:no-drag;-webkit-app-region:no-drag;background:none;border:1px solid rgba(255,255,255,.35);color:inherit;border-radius:6px;font:600 12px system-ui,sans-serif;padding:3px 8px;cursor:pointer}
  #gymWidget .bar button.on{background:rgba(255,255,255,.18)}
  #gymWidget .body{display:flex;flex-direction:column;gap:12px;padding:12px}
  #gymWidget .big{font-size:28px;font-weight:800;line-height:1.1}
  #gymWidget .muted{color:${C.colors.muted};font-size:12px}
  #gymWidget .bar2{height:8px;border-radius:4px;background:${C.colors.border};overflow:hidden;margin-top:6px}
  #gymWidget .bar2 i{display:block;height:100%;background:${C.colors.accent}}
  #gymWidget .kv{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;text-align:center;font-variant-numeric:tabular-nums}
  #gymWidget .kv b{display:block;font-size:18px}
  #gymWidget .kv span{font-size:11px;color:${C.colors.muted}}
  #gymWidget .card{border:1px solid ${C.colors.border};background:${C.colors.card};border-radius:10px;padding:10px 12px}
  #gymWidget .go{display:block;width:100%;text-align:left;font:700 14px system-ui,sans-serif;padding:10px 12px;border-radius:10px;border:1px solid ${C.colors.accent};background:transparent;color:${C.colors.accent};cursor:pointer}
  #gymWidget .go:hover{background:${C.colors.accent};color:#fff}
  #gymWidget .flip{cursor:pointer}
  #gymWidget .flip .a{margin-top:6px;color:${C.colors.muted}}`;
  document.head.appendChild(css);

  // ---------- in-page confirm / notice (the online viewer blocks alert/confirm) ----------
  window.gymConfirm = function (msg, onYes, yesLabel) {
    const m = document.createElement('div'); m.className = 'gym-modal';
    m.innerHTML = `<div class="box" role="dialog" aria-modal="true"><div>${esc(msg)}</div><div class="row"><button class="no">Cancel</button><button class="yes">${esc(yesLabel || 'Yes')}</button></div></div>`;
    m.querySelector('.no').onclick = () => m.remove();
    m.querySelector('.yes').onclick = () => { m.remove(); onYes(); };
    m.onclick = e => { if (e.target === m) m.remove(); };
    document.body.appendChild(m); m.querySelector('.yes').focus();
  };
  window.gymNotice = function (msg) {
    const m = document.createElement('div'); m.className = 'gym-modal';
    m.innerHTML = `<div class="box"><div>${esc(msg)}</div><div class="row"><button class="yes">OK</button></div></div>`;
    m.querySelector('.yes').onclick = () => m.remove(); m.onclick = e => { if (e.target === m) m.remove(); };
    document.body.appendChild(m);
  };

  // ---------- sync pill ----------
  let pill = null;
  function setSync(text, ok) { if (pill) { pill.textContent = text; pill.classList.toggle('ok', !!ok); } }
  function addToHost(el) { const h = document.querySelector(C.pillHost); if (h) h.appendChild(el); }

  // ---------- cloud sync: one private doc holding the whole saved state ----------
  const CLOUD = { db: null, uid: null, ready: false, busy: false, again: false, timer: null };
  const docRef = () => CLOUD.db.doc(`data/users/${CLOUD.uid}/${C.doc}`);
  // every local save stamps a time and queues a cloud save
  const origSave = window.saveState;
  window.saveState = function () {
    const r = origSave.apply(this, arguments);
    ls.set(UKEY, String(Date.now()));
    push();
    return r;
  };
  function push() {
    if (!CLOUD.ready) return;
    clearTimeout(CLOUD.timer);
    CLOUD.timer = setTimeout(async () => {
      if (CLOUD.busy) { CLOUD.again = true; return; }
      const raw = ls.get(C.key); if (!raw) return;
      CLOUD.busy = true; setSync('Saving…', true);
      try { await docRef().set({ updated: Number(ls.get(UKEY)) || Date.now(), json: raw }); setSync('Synced', true); }
      catch (e) { setSync('Not synced. Saved on this device', false); }
      CLOUD.busy = false;
      if (CLOUD.again) { CLOUD.again = false; push(); }
    }, 1200);
  }
  async function pull(first) {
    const snap = await docRef().get();
    if (snap.metadata && snap.metadata.fromCache) { setSync('Offline. Saved on this device', false); return; }
    const remote = snap.exists ? snap.data() : null;
    const lU = Number(ls.get(UKEY)) || 0, rU = remote ? Number(remote.updated) || 0 : 0;
    CLOUD.ready = true; setSync('Synced', true);
    if (remote && remote.json && rU > lU) {
      ls.set(C.key, remote.json); ls.set(UKEY, String(rU));
      C.applyRemote(JSON.parse(remote.json));
      if (DESK.widget) renderWidget();
    } else if (ls.get(C.key) && (first || lU > rU)) {
      if (!lU) ls.set(UKEY, String(Date.now()));
      push();
    }
  }
  async function cloudInit() {
    setSync('Connecting…', false);
    const giveUp = setTimeout(() => { if (!CLOUD.ready) setSync('This device only', false); }, 15000);
    try {
      const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
      const uid = user && await user.id();
      clearTimeout(giveUp);
      if (!db || !uid) { setSync('This device only', false); return; }
      CLOUD.db = db; CLOUD.uid = uid;
      await pull(true);
    } catch (e) { clearTimeout(giveUp); setSync('This device only', false); }
  }
  // pick up work done on the other device when this one comes back into view
  document.addEventListener('visibilitychange', () => { if (!document.hidden && CLOUD.ready) pull(false).catch(() => {}); });
  setInterval(() => { if (DESK.widget && CLOUD.ready && !document.hidden) pull(false).catch(() => {}); }, 10 * 60 * 1000);

  // ---------- desktop app + widget ----------
  const DESK = { api: null, widget: ls.get(C.key + '-widget') === '1', pin: ls.get(C.key + '-pin') === '1' };
  const deskOptions = () => DESK.widget ? Object.assign({ frame: false, dragHeight: 0, resizable: true, minWidth: 280, minHeight: 320, backgroundColor: C.colors.bg }, DESK.pin ? { alwaysOnTop: true } : {}) : {};
  window.gymDeskSwitch = function (widget, pin, action) {
    ls.set(C.key + '-widget', widget ? '1' : '0'); ls.set(C.key + '-pin', pin ? '1' : '0');
    if (widget !== DESK.widget) ls.set(C.key + '-place', widget ? 'widget' : 'full');
    if (action) ls.set(C.key + '-action', action);
    DESK.widget = widget; DESK.pin = pin;
    DESK.api.window.setOptions(deskOptions()).then(r => { if (!r.reloading) location.reload(); }).catch(() => location.reload());
  };
  function renderWidget() {
    let root = document.getElementById('gymWidget');
    if (!root) { root = document.createElement('div'); root.id = 'gymWidget'; document.body.appendChild(root); }
    document.body.classList.add('gym-widget');
    root.innerHTML = `<div class="bar"><span>${esc(C.title)}</span><span class="sp"></span>
      <button class="${DESK.pin ? 'on' : ''}" title="Keep the widget above other windows" onclick="gymDeskSwitch(true, ${!DESK.pin})">${DESK.pin ? 'Pinned' : 'Pin'}</button>
      <button title="Open the full app" onclick="gymDeskSwitch(false, ${DESK.pin})">Open</button></div>
      <div class="body">${C.widget()}<div class="muted">${esc(pill ? pill.textContent : '')}</div></div>`;
  }
  window.gymRenderWidget = renderWidget;
  async function deskInit() {
    const d = await claude.use('desktop').catch(() => null);
    if (!d) return;
    if (!d.window) {
      const st = await d.install.state().catch(() => 'unavailable');
      if (st !== 'available' && !(st === 'installed' && d.install.open)) return;
      const b = document.createElement('button'); b.className = 'gym-pill';
      b.title = 'Put this on your desktop as its own app with a widget mode';
      b.textContent = st === 'installed' ? 'Open app' : 'Install app';
      b.onclick = () => d.install[st === 'installed' ? 'open' : 'request']().catch(() => {});
      addToHost(b); return;
    }
    DESK.api = d;
    try {
      const cur = await d.window.getOptions();
      if (JSON.stringify(cur.options || {}) !== JSON.stringify(deskOptions())) {
        const r = await d.window.setOptions(deskOptions());
        if (r.reloading) return;
      }
    } catch (e) {}
    const place = ls.get(C.key + '-place'); ls.del(C.key + '-place');
    if (place === 'widget') d.window.place({ anchor: 'top_right', margin: 24, width: 320, height: 480 }).catch(() => {});
    if (place === 'full') d.window.place({ anchor: 'center', width: 1100, height: 820 }).catch(() => {});
    if (DESK.widget) { renderWidget(); return; }
    const action = ls.get(C.key + '-action'); ls.del(C.key + '-action');
    if (action && C.actions[action]) { try { C.actions[action](); } catch (e) {} }
    const b = document.createElement('button'); b.className = 'gym-pill'; b.textContent = 'Widget';
    b.title = 'Shrink to a small desktop widget';
    b.onclick = () => gymDeskSwitch(true, DESK.pin);
    addToHost(b);
  }
  window.gymAction = name => { if (DESK.widget) gymDeskSwitch(false, DESK.pin, name); else if (C.actions[name]) C.actions[name](); };

  function start() {
    if (!window.claude || !claude.use) return;
    pill = document.createElement('span'); pill.className = 'gym-pill'; pill.title = 'Where your progress is saved'; pill.textContent = 'This device only';
    addToHost(pill);
    cloudInit(); deskInit();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
