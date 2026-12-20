// Friends-test extras: offline install, progress backup/restore, "Install app" button.
// The app sets window.BETA = { name, keys: [...localStorage keys], colors } before this loads.
(function () {
  const B = window.BETA || { name: document.title, keys: [] };
  const c = Object.assign({ bg: '#111827', text: '#f3f4f6', muted: '#9ca3af', accent: '#3b82f6', border: '#374151' }, B.colors || {});
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});

  let deferred = null;
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; render(); });
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);

  const st = document.createElement('style');
  st.textContent = `
  #betaPill{position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:9000;display:flex;gap:6px;font:600 12px/1 system-ui,-apple-system,"Segoe UI",sans-serif}
  #betaPill button{border:1px solid ${c.border};background:${c.bg};color:${c.text};border-radius:999px;padding:8px 12px;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.25);font:inherit}
  #betaPill button.main{background:${c.accent};border-color:${c.accent};color:#fff}
  #betaBox{position:fixed;inset:0;z-index:9500;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:16px}
  #betaBox .in{background:${c.bg};color:${c.text};border:1px solid ${c.border};border-radius:12px;max-width:420px;width:100%;padding:20px;font:15px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif;max-height:90vh;overflow:auto}
  #betaBox h3{margin:0 0 6px;font-size:18px}
  #betaBox p{margin:8px 0;color:${c.muted};font-size:14px}
  #betaBox .row{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}
  #betaBox button,#betaBox label.b{border:1px solid ${c.border};background:transparent;color:${c.text};border-radius:8px;padding:9px 14px;cursor:pointer;font:600 14px system-ui,sans-serif}
  #betaBox button.p{background:${c.accent};border-color:${c.accent};color:#fff}
  #betaBox .msg{color:${c.accent};font-weight:600;min-height:1.2em}`;
  document.head.appendChild(st);

  function render() {
    let p = document.getElementById('betaPill');
    if (!p) { p = document.createElement('div'); p.id = 'betaPill'; document.body.appendChild(p); }
    const canInstall = !standalone && (deferred || ios);
    p.innerHTML = (canInstall ? '<button class="main" data-a="install">Install app</button>' : '') + '<button data-a="menu" title="Back up or move your progress">Beta · Backup</button>';
    p.querySelectorAll('button').forEach(b => b.onclick = () => b.dataset.a === 'install' ? install() : menu());
  }
  async function install() {
    if (deferred) { deferred.prompt(); await deferred.userChoice.catch(() => {}); deferred = null; render(); return; }
    box(`<h3>Install ${esc(B.name)}</h3><p>On iPhone or iPad: tap the <b>Share</b> button at the bottom of Safari, then <b>Add to Home Screen</b>.</p><div class="row"><button class="p" data-x>OK</button></div>`);
  }
  const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  function box(html) {
    const b = document.createElement('div'); b.id = 'betaBox'; b.innerHTML = `<div class="in">${html}</div>`;
    b.onclick = e => { if (e.target === b || e.target.hasAttribute('data-x')) b.remove(); };
    document.body.appendChild(b); return b;
  }
  function snapshot() {
    const out = { app: B.name, saved: new Date().toISOString(), data: {} };
    B.keys.forEach(k => { try { const v = localStorage.getItem(k); if (v !== null) out.data[k] = v; } catch (e) {} });
    return out;
  }
  function menu() {
    const b = box(`<h3>${esc(B.name)}: test version</h3>
      <p>Thanks for testing! Your progress saves on this device only. To move it to another phone or computer, or to keep a safe copy, make a backup file and open it on the other device.</p>
      <div class="row"><button class="p" data-a="save">Download backup</button><label class="b">Restore a backup<input type="file" accept=".json,application/json" hidden></label></div>
      <div class="msg"></div>
      <div class="row"><button data-x>Close</button></div>`);
    const msg = b.querySelector('.msg');
    b.querySelector('[data-a=save]').onclick = () => {
      const blob = new Blob([JSON.stringify(snapshot())], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
      a.download = B.name.replace(/\W+/g, '-').toLowerCase() + '-backup-' + new Date().toISOString().slice(0, 10) + '.json';
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      msg.textContent = 'Backup downloaded.';
    };
    b.querySelector('input[type=file]').onchange = async e => {
      const f = e.target.files[0]; if (!f) return;
      try {
        const txt = await new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsText(f); });
        const j = JSON.parse(txt);
        if (!j || j.app !== B.name || typeof j.data !== 'object') throw new Error('That backup is from a different app.');
        Object.entries(j.data).forEach(([k, v]) => { if (B.keys.includes(k)) localStorage.setItem(k, v); });
        msg.textContent = 'Restored. Reloading…'; setTimeout(() => location.reload(), 700);
      } catch (err) { msg.textContent = err.message.startsWith('That') ? err.message : 'That file is not a backup from this app.'; }
    };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render); else render();
})();
