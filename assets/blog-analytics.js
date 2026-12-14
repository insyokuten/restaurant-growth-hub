(() => {
  'use strict';
  const measurementId = 'G-2K3HEHDNS0';
  const base = '/restaurant-growth-hub';
  const path = location.pathname;
  if (location.hostname !== 'insyokuten.github.io') return;
  const blogPage = path === base || path === base + '/' ||
    path === base + '/index.html' || path.startsWith(base + '/articles/') ||
    path.startsWith(base + '/tools/');
  const settings = document.getElementById('blog-analytics-settings');
  if (!blogPage && !settings) return;
  const storageKey = 'restaurant-growth-hub:analytics:v1';
  let previouslyAllowed = false;
  let choice;
  try { choice = localStorage.getItem(storageKey); } catch (_) {}
  const pageLocation = location.origin + path;
  let referrer = '';
  try {
    const ref = new URL(document.referrer);
    if (ref.protocol === 'https:' || ref.protocol === 'http:') referrer = ref.origin + '/';
  } catch (_) {}
  function tag() { (window.dataLayer = window.dataLayer || []).push(arguments); }
  function enable() {
    if (!blogPage || previouslyAllowed) return;
    previouslyAllowed = true;
    window['ga-disable-' + measurementId] = false;
    tag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied' });
    tag('js', new Date());
    tag('config', measurementId, { send_page_view: false, allow_google_signals: false,
      allow_ad_personalization_signals: false, page_location: pageLocation, page_referrer: referrer });
    tag('event', 'page_view', { page_location: pageLocation, page_referrer: referrer });
    const js = document.createElement('script');
    js.async = true;
    js.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
    document.head.append(js);
  }
  function recordClick(event) {
    if (choice !== 'allow' || !previouslyAllowed || event.defaultPrevented ||
        (event.type === 'auxclick' && event.button !== 1)) return;
    const target = event.target.closest?.('a[href]');
    if (!target) return;
    try {
      const destination = new URL(target.href);
      if (destination.origin !== 'https://s.lmes.jp' ||
          destination.pathname !== '/landing-qr/2011246046-wwYg1mao' ||
          destination.searchParams.get('uLand') !== 'HYND0b') return;
      tag('event', 'official_line_click', { page_location: pageLocation, transport_type: 'beacon' });
    } catch (_) {}
  }
  document.addEventListener('click', recordClick);
  document.addEventListener('auxclick', recordClick);
  if (choice === 'allow') enable();
  let panel;
  function save(next) {
    choice = next;
    try { localStorage.setItem(storageKey, next); } catch (_) {}
    if (next === 'allow') {
      if (previouslyAllowed) {
        window['ga-disable-' + measurementId] = false;
        tag('consent', 'update', { analytics_storage: 'granted' });
      } else enable();
    } else {
      window['ga-disable-' + measurementId] = true;
      if (previouslyAllowed) tag('consent', 'update', { analytics_storage: 'denied' });
      for (const key of ['_ga', '_ga_' + measurementId.slice(2)]) {
        for (const cookiePath of ['/', base + '/']) {
          document.cookie = key + '=; Max-Age=0; Path=' + cookiePath + '; SameSite=Lax';
          document.cookie = key + '=; Max-Age=0; Path=' + cookiePath + '; Domain=insyokuten.github.io; SameSite=Lax';
        }
      }
    }
    panel?.remove();
    panel = null;
    if (settings) {
      settings.textContent = 'アクセス解析の設定（' + (next === 'allow' ? '許可中' : '停止中') + '）';
      settings.focus();
    }
  }
  function showChoices() {
    if (panel) return;
    panel = document.createElement('section');
    panel.setAttribute('aria-label', 'アクセス解析');
    panel.style.cssText = 'position:fixed;box-sizing:border-box;z-index:1000;right:12px;bottom:12px;left:auto;width:min(390px,calc(100% - 24px));padding:14px;border:1px solid #c8d2df;border-radius:12px;background:#fff;color:#1b2a4a;box-shadow:0 3px 16px #1b2a4a26;font:14px/1.5 system-ui,sans-serif';
    const note = document.createElement('p');
    note.style.margin = '0 0 9px';
    note.textContent = 'サイト改善のため、ページ閲覧と公式LINEへのクリックをGoogle アナリティクスで測定してもよいですか？';
    const more = document.createElement('a');
    more.href = base + '/privacy/#blog-analytics';
    more.textContent = '詳しく';
    more.style.marginRight = '12px';
    const actions = document.createElement('div');
    actions.style.cssText = 'display:flex;align-items:center;gap:8px;flex-wrap:wrap';
    actions.append(more);
    for (const [value, label] of [['allow', '許可する'], ['deny', '許可しない']]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.style.cssText = 'min-height:40px;padding:4px 10px;border:1px solid #1b2a4a;border-radius:6px;background:white;color:#1b2a4a;font:inherit;cursor:pointer';
      button.textContent = label;
      button.addEventListener('click', () => save(value));
      actions.append(button);
    }
    panel.append(note, actions);
    document.body.append(panel);
  }
  if (settings) {
    if (choice) settings.textContent = 'アクセス解析の設定（' + (choice === 'allow' ? '許可中' : '停止中') + '）';
    settings.addEventListener('click', showChoices);
  }
  if (blogPage && choice !== 'allow' && choice !== 'deny') showChoices();
})();
