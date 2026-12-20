/* 未竟之章 · 网文番外盲盒 —— 概念站交互
 * 原生 JavaScript，无第三方依赖；所有体验数据仅保存在浏览器本机。
 */
(function () {
  'use strict';

  const DATA = window.WJ_DATA;
  const CHARACTERS = DATA.characters;
  const CHARACTER_MAP = Object.fromEntries(CHARACTERS.map(function (c) { return [c.id, c]; }));
  const STORAGE_KEY = 'weijingzhang_concept_v1';
  const $ = function (sel, root) { return (root || document).querySelector(sel); };
  const $$ = function (sel, root) { return Array.from((root || document).querySelectorAll(sel)); };

  /* ------------------------------------------------------------------ *
   *  Icons
   * ------------------------------------------------------------------ */
  const ICON_PATHS = {
    'arrow-right': '<path d="M4 12h15M13 6l6 6-6 6"/>',
    'arrow-up-right': '<path d="M7 17L17 7M8 7h9v9"/>',
    'arrow-up': '<path d="M12 20V5M6 11l6-6 6 6"/>',
    'arrow-down': '<path d="M12 4v15M6 13l6 6 6-6"/>',
    'chevron-right': '<path d="M9 5l7 7-7 7"/>',
    'book': '<path d="M12 6.5C10 5 7.5 4.5 4 5v14c3.5-.5 6 0 8 1.5 2-1.5 4.5-2 8-1.5V5c-3.5-.5-6 0-8 1.5z"/><path d="M12 6.5v14"/>',
    'sparkle': '<path d="M12 2.5c.65 5.3 3.9 8.55 9.5 9.5-5.6.95-8.85 4.2-9.5 9.5-.65-5.3-3.9-8.55-9.5-9.5 5.6-.95 8.85-4.2 9.5-9.5z" fill="currentColor" stroke="none"/>',
    'vote': '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    'swap': '<path d="M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4"/>',
    'gift': '<rect x="4" y="9" width="16" height="11" rx="2"/><path d="M12 9v11M4 13h16M12 9c-2-4-6-4-6-1.5S9 9 12 9zm0 0c2-4 6-4 6-1.5S15 9 12 9z"/>',
    'bookmark': '<path d="M7 4h10v16l-5-3.5L7 20V4z"/>',
    'lock': '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 018 0v3"/>',
    'check': '<path d="M5 12.5l4.5 4.5L19 7"/>',
    'x': '<path d="M6 6l12 12M18 6L6 18"/>',
    'menu': '<path d="M4 7h16M4 12h16M4 17h16"/>',
    'clock': '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3.2 2"/>',
    'copy': '<rect x="8" y="8" width="11" height="11" rx="2"/><path d="M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2"/>',
    'minus': '<path d="M5 12h14"/>',
    'plus': '<path d="M12 5v14M5 12h14"/>',
    'reset': '<path d="M4 4v5h5"/><path d="M4.6 9A8 8 0 1112 20a8 8 0 01-6.6-3.5"/>',
    'shield': '<path d="M12 3l7 3v5c0 4.5-2.8 8-7 10-4.2-2-7-5.5-7-10V6l7-3z"/><path d="M8.5 12l2.5 2.5 4.5-4.5"/>',
    'heart': '<path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/>',
    'help': '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.2a2.7 2.7 0 115 1.5c-.9.8-2 1.2-2.3 2.5M12 16.8h.01"/>',
    'info': '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6h.01"/>',
    'eye': '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
    'book-open': '<path d="M3 5.5c3-1 6-.8 9 1.2 3-2 6-2.2 9-1.2v13c-3-1-6-.8-9 1.2-3-2-6-2.2-9-1.2v-13z"/><path d="M12 6.7v13"/>'
  };

  function icon(name, cls) {
    const inner = ICON_PATHS[name] || ICON_PATHS.sparkle;
    return '<svg class="icon ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + inner + '</svg>';
  }

  function logoMark() {
    return '<svg class="brand-mark" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' +
      '<path d="M7 14.5c6-2.5 10.8-2.2 15.3 1.5 4.5-3.7 9.3-4 15.3-1.5v20.8c-6-2.4-10.8-2.1-15.3 1.5-4.5-3.6-9.3-3.9-15.3-1.5V14.5z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>' +
      '<path d="M22.3 16v20.8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>' +
      '<path d="M24 4.5c.5 3.6 2.5 5.6 6.2 6.2-3.7.6-5.7 2.6-6.2 6.2-.5-3.6-2.5-5.6-6.2-6.2 3.7-.6 5.7-2.6 6.2-6.2z" fill="currentColor"/>' +
      '</svg>';
  }

  function brandLogo() {
    return '<a class="brand" href="#/" aria-label="未竟之章 · 返回首页">' + logoMark() +
      '<span class="brand__text"><strong>未竟之章</strong><small>网文番外盲盒 · THE UNFINISHED CHAPTER</small></span></a>';
  }

  function sealSvg() {
    return '<svg viewBox="0 0 132 132" aria-hidden="true" focusable="false">' +
      '<defs><path id="seal-path" d="M 66,66 m -47,0 a 47,47 0 1,1 94,0 a 47,47 0 1,1 -94,0"/></defs>' +
      '<circle cx="66" cy="66" r="64" fill="none" stroke="currentColor" stroke-opacity=".5" stroke-width=".8"/>' +
      '<circle cx="66" cy="66" r="34" fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width=".8"/>' +
      '<text class="seal-text"><textPath href="#seal-path" startOffset="0">从小说里掉出来的一页 · 未竟之章 · 网文番外盲盒 · </textPath></text>' +
      '<path d="M66 48c1.5 10 6.5 15 16 16.5-9.5 1.5-14.5 6.5-16 16.5-1.5-10-6.5-15-16-16.5 9.5-1.5 14.5-6.5 16-16.5z" fill="currentColor"/>' +
      '</svg>';
  }

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function clamp(n, min, max) { return Math.min(Math.max(n, min), max); }

  /* ------------------------------------------------------------------ *
   *  Persistent local state
   * ------------------------------------------------------------------ */
  const DEFAULT_STATE = {
    owned: {},
    hiddenOwned: 0,
    unboxed: 0,
    codes: [],
    myVote: null,
    nominations: []
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(DEFAULT_STATE));
      const parsed = JSON.parse(raw);
      const state = JSON.parse(JSON.stringify(DEFAULT_STATE));
      if (parsed && typeof parsed === 'object') {
        if (parsed.owned && typeof parsed.owned === 'object') {
          Object.keys(parsed.owned).forEach(function (id) {
            if (CHARACTER_MAP[id]) state.owned[id] = Math.max(0, Math.floor(Number(parsed.owned[id]) || 0));
          });
        }
        state.hiddenOwned = Math.max(0, Math.floor(Number(parsed.hiddenOwned) || 0));
        state.unboxed = Math.max(0, Math.floor(Number(parsed.unboxed) || 0));
        if (Array.isArray(parsed.codes)) {
          state.codes = parsed.codes.filter(function (c) { return c && typeof c.code === 'string' && CHARACTER_MAP[c.charId]; }).slice(0, 80);
        }
        if (parsed.myVote && CHARACTER_MAP[parsed.myVote]) state.myVote = parsed.myVote;
        if (Array.isArray(parsed.nominations)) {
          state.nominations = parsed.nominations.filter(function (n) { return n && typeof n.name === 'string' && typeof n.reason === 'string'; }).slice(0, 20);
        }
      }
      return state;
    } catch (err) {
      return JSON.parse(JSON.stringify(DEFAULT_STATE));
    }
  }

  let state = loadState();

  function persist() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (err) { /* 本地存储不可用时，体验仍可继续 */ }
  }

  function ownedCharacters() {
    return CHARACTERS.filter(function (c) { return state.owned[c.id] > 0; });
  }

  function distinctCount() {
    return ownedCharacters().length;
  }

  function endingUnlocked() {
    return distinctCount() >= 3;
  }

  function lastCodeFor(id) {
    for (let i = state.codes.length - 1; i >= 0; i--) {
      if (state.codes[i].charId === id) return state.codes[i].code;
    }
    return '';
  }

  /* ------------------------------------------------------------------ *
   *  Toast
   * ------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(message) {
    const region = $('#toast-region');
    if (!region) return;
    region.innerHTML = '<span class="toast__star">' + icon('sparkle') + '</span><span>' + esc(message) + '</span>';
    region.classList.add('is-show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { region.classList.remove('is-show'); }, 3400);
  }

  /* ------------------------------------------------------------------ *
   *  Header, footer, navigation
   * ------------------------------------------------------------------ */
  const NAV_ITEMS = [
    { route: 'home', label: '首页' },
    { route: 'collection', label: '第一弹' },
    { route: 'unbox', label: '拆一盒' },
    { route: 'library', label: '阅览室' },
    { route: 'vote', label: '角色票选' },
    { route: 'plan', label: '企划手记' }
  ];

  function renderHeader() {
    const header = $('#site-header');
    if (!header) return;
    header.innerHTML =
      '<div class="container site-header__inner">' +
        brandLogo() +
        '<nav class="primary-nav" aria-label="主导航">' +
          NAV_ITEMS.map(function (n) { return '<a href="#/' + n.route + '" data-route="' + n.route + '">' + n.label + '</a>'; }).join('') +
        '</nav>' +
        '<div class="header-actions">' +
          '<button class="collection-pill" type="button" data-open-drawer aria-label="打开我的藏书票">' + icon('bookmark') + '<span class="collection-pill__label">我的藏书票</span><strong id="header-progress-text">0/6</strong></button>' +
          '<a href="#/unbox" class="btn btn--gold btn--sm header-unbox-btn">拆一盒' + icon('sparkle') + '</a>' +
          '<button class="nav-toggle" type="button" id="nav-toggle" aria-label="打开导航菜单" aria-expanded="false" aria-controls="mobile-nav">' + icon('menu') + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="mobile-nav" id="mobile-nav" aria-hidden="true">' +
        '<nav class="mobile-nav__links" aria-label="移动端导航">' +
          NAV_ITEMS.map(function (n, i) { return '<a href="#/' + n.route + '" data-route="' + n.route + '"><span>0' + (i + 1) + '</span>' + n.label + '</a>'; }).join('') +
        '</nav>' +
        '<div class="mobile-nav__foot"><p>正文没写的，这里接着写。</p><small>课程概念站 · 非真实售卖</small></div>' +
      '</div>';

    const toggle = $('#nav-toggle');
    if (toggle) toggle.addEventListener('click', function () { setMobileNav(!header.classList.contains('nav-open')); });
  }

  function setMobileNav(open) {
    const header = $('#site-header');
    if (!header) return;
    header.classList.toggle('nav-open', open);
    document.body.classList.toggle('nav-open', open);
    const toggle = $('#nav-toggle');
    if (toggle) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');
      toggle.innerHTML = icon(open ? 'x' : 'menu');
    }
    const mobileNav = $('#mobile-nav');
    if (mobileNav) mobileNav.setAttribute('aria-hidden', open ? 'false' : 'true');
  }

  function updateHeaderActive(page) {
    $$('#site-header [data-route]').forEach(function (a) {
      const active = a.getAttribute('data-route') === page;
      a.classList.toggle('is-active', active);
      if (active) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }

  function updateHeaderProgress() {
    const el = $('#header-progress-text');
    if (el) el.textContent = distinctCount() + '/6';
  }

  function renderFooter() {
    const footer = $('#site-footer');
    if (!footer) return;
    footer.innerHTML =
      '<div class="footer-glow" aria-hidden="true"></div>' +
      '<div class="container site-footer__inner">' +
        '<div class="footer-top">' +
          '<div class="footer-brand">' +
            brandLogo() +
            '<p class="footer-brand__slogan">有些故事在“全文完”处合上了书页，<br>有些名字却在心里迟迟没有退场。</p>' +
            '<p class="footer-brand__line">正文没写的，这里接着写。</p>' +
          '</div>' +
          '<div class="footer-col footer-col--nav">' +
            '<h3>翻阅这本小书</h3>' +
            '<a href="#/">首页 <span>封面</span></a>' +
            '<a href="#/collection">第一弹 · 意难平 <span>角色档案</span></a>' +
            '<a href="#/unbox">拆一盒 <span>互动体验</span></a>' +
            '<a href="#/library">番外阅览室 <span>读一个后来</span></a>' +
            '<a href="#/vote">角色票选 <span>下一章由你定</span></a>' +
            '<a href="#/plan">企划手记 <span>生意与底线</span></a>' +
          '</div>' +
          '<div class="footer-col footer-col--notice">' +
            '<p class="eyebrow eyebrow--gold">CONCEPT PROTOTYPE / 概念说明</p>' +
            '<h3>这是一本还在等待被授权的书。</h3>' +
            '<p>本站是课程商业计划书的概念展示与交互样机，不提供真实支付、发货或兑换服务，也不收集个人信息。角色图样由生成式 AI 辅助绘制，仅用于说明视觉方向；正式商品以作者书面授权、打样确认与量产结果为准。</p>' +
          '</div>' +
        '</div>' +
        '<div class="footer-meta">' +
          '<span>课程：媒介经营与管理 · 2026—2027 学年第 1 学期</span>' +
          '<span>西北民族大学新闻传播学院 · 2024 级新闻学 2 班第 11 组</span>' +
        '</div>' +
        '<div class="footer-bottom">' +
          '<span>© 2026 未竟之章 · 网文番外盲盒概念站</span>' +
          '<span class="footer-bottom__dot">课程作业 · 非商业用途</span>' +
          '<button type="button" class="footer-top-btn" data-back-to-top>回到顶部 ' + icon('arrow-up') + '</button>' +
        '</div>' +
      '</div>';
  }

  /* ------------------------------------------------------------------ *
   *  Dialogs: character file, collection drawer, confirm
   * ------------------------------------------------------------------ */
  let confirmCallback = null;

  function openCharacterDialog(id) {
    const c = CHARACTER_MAP[id];
    const dialog = $('#character-dialog');
    const content = $('#character-dialog-content');
    if (!c || !dialog || !content) return;
    const hasCard = state.owned[c.id] > 0;
    content.innerHTML =
      '<button type="button" class="modal__close" data-close-dialog aria-label="关闭角色档案">' + icon('x') + '</button>' +
      '<div class="character-modal__visual" style="--accent:' + c.color + '">' +
        '<span class="character-modal__num">NO. ' + c.no + '</span>' +
        '<span class="character-modal__ring character-modal__ring--a"></span>' +
        '<span class="character-modal__ring character-modal__ring--b"></span>' +
        '<img class="character-modal__badge" src="' + c.image + '" alt="' + esc(c.archetype + c.name) + '概念徽章" width="640" height="640">' +
        '<span class="character-modal__genre">' + c.genre + '</span>' +
        '<span class="character-modal__caption">' + icon('sparkle') + ' 概念视觉样板 · AI 辅助绘制</span>' +
      '</div>' +
      '<div class="character-modal__content">' +
        '<p class="eyebrow">CHARACTER FILE / 角色档案</p>' +
        '<h2 id="character-dialog-title">' + c.name + '<span>' + c.archetype + '</span></h2>' +
        '<p class="character-modal__story-title">收录番外《' + c.storyTitle + '》<span class="' + (hasCard ? 'is-owned' : '') + '">' + (hasCard ? icon('check') + ' 已收入你的藏书票' : '未兑换 · 可试读节选') + '</span></p>' +
        '<blockquote class="character-modal__quote">“' + c.quote + '”</blockquote>' +
        '<div class="character-modal__facts">' +
          '<div><h3><span>01</span>人物设定</h3><p>' + c.profile + '</p></div>' +
          '<div><h3><span>02</span>意难平</h3><p>' + c.regret + '</p></div>' +
        '</div>' +
        '<div class="character-modal__preview">' +
          '<span class="character-modal__preview-label">后来，他……</span>' +
          '<p>' + esc(c.story[0]) + '</p>' +
          '<p>' + esc(c.story[1]) + '……</p>' +
        '</div>' +
        '<div class="modal__actions">' +
          '<a class="btn btn--primary" href="#/library?story=' + c.id + '&preview=1" data-close-dialog>' + icon('book') + '试读这段后来</a>' +
          '<a class="btn btn--outline-dark" href="#/unbox">去拆一盒' + icon('arrow-up-right') + '</a>' +
        '</div>' +
        '<p class="fineprint">以上为概念样板角色与原创示例文本，并非最终发售阵容或正式商品内容。</p>' +
      '</div>';
    if (!dialog.open) dialog.showModal();
  }

  function renderCollectionDrawer() {
    const content = $('#collection-dialog-content');
    if (!content) return;
    const count = distinctCount();
    const remaining = Math.max(0, 3 - count);
    const unlocked = endingUnlocked();
    content.innerHTML =
      '<div class="drawer__head">' +
        '<div><p class="eyebrow eyebrow--gold">MY COLLECTION</p><h2 id="collection-dialog-title">我的藏书票</h2></div>' +
        '<button type="button" class="drawer__close" data-close-dialog aria-label="关闭我的藏书票">' + icon('x') + '</button>' +
      '</div>' +
      '<div class="drawer__progress">' +
        '<div class="drawer__progress-row"><span>已集齐角色</span><strong>' + count + ' <i>/ 6</i></strong></div>' +
        '<div class="drawer__bar"><span style="width:' + Math.round(count / 6 * 100) + '%"></span></div>' +
      '</div>' +
      '<div class="drawer__shelf">' +
        CHARACTERS.map(function (c) {
          const n = state.owned[c.id] || 0;
          if (n > 0) {
            return '<div class="drawer-slot is-owned" style="--accent:' + c.color + '">' +
              '<div class="drawer-slot__img"><img src="' + c.thumb + '" alt="' + c.archetype + c.name + '徽章" width="640" height="640"></div>' +
              '<span class="drawer-slot__no">' + c.no + '</span><strong>' + c.name + '</strong><small>' + c.genre + '</small>' + (n > 1 ? '<em>×' + n + '</em>' : '') +
            '</div>';
          }
          return '<div class="drawer-slot is-empty">' +
            '<div class="drawer-slot__img"><span>' + c.cn + '</span></div>' +
            '<span class="drawer-slot__no">' + c.no + '</span><strong>等待相遇</strong><small>' + c.genre + '</small>' +
          '</div>';
        }).join('') +
      '</div>' +
      '<div class="drawer__hidden-row' + (state.hiddenOwned > 0 ? ' is-owned' : '') + '">' +
        '<div class="drawer__hidden-thumb">' + (state.hiddenOwned > 0 ? '<img src="assets/images/manuscript.webp" alt="作者手稿复刻卡概念样板" width="840" height="784">' : icon('sparkle')) + '</div>' +
        '<div><small>隐藏款 · 概率 1.39%</small><strong>作者手稿复刻卡</strong><span>' + (state.hiddenOwned > 0 ? '已相遇 ×' + state.hiddenOwned : '尚未相遇') + '</span></div>' +
      '</div>' +
      '<div class="drawer__ending' + (unlocked ? ' is-unlocked' : '') + '">' +
        '<div class="drawer__ending-icon">' + icon(unlocked ? 'book-open' : 'lock') + '</div>' +
        '<div><strong>' + (unlocked ? '隐藏结局已解锁' : '隐藏结局 · 还差 ' + remaining + ' 位角色') + '</strong>' +
        '<p>' + (unlocked ? '《第七页之后》已在阅览室为你翻开。' : '集齐 3 位不同角色，即可翻开《第七页之后》。') + '</p></div>' +
      '</div>' +
      '<div class="drawer__actions">' +
        '<a href="#/unbox" class="btn btn--gold btn--full" data-close-dialog>' + icon('gift') + '去拆一盒</a>' +
        '<a href="#/library' + (unlocked ? '?story=ending' : '') + '" class="btn btn--ghost btn--full" data-close-dialog>' + icon('book') + (unlocked ? '去读隐藏结局' : '打开阅览室') + '</a>' +
      '</div>' +
      '<div class="drawer__foot"><span>' + (state.unboxed > 0 ? '已体验拆开 ' + state.unboxed + ' 盒' : '还没有拆开第一盒') + ' · 数据仅保存在本机</span><button type="button" class="text-btn" id="drawer-reset">' + icon('reset') + '重置体验数据</button></div>';

    const resetBtn = $('#drawer-reset', content);
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        const d = $('#collection-dialog');
        if (d && d.open) d.close();
        openConfirm({
          title: '重置体验数据？',
          text: '已拆到的角色、兑换码、投票与提名都会从本机清除，且无法恢复。',
          confirmLabel: '确认重置',
          callback: function () {
            state = JSON.parse(JSON.stringify(DEFAULT_STATE));
            persist();
            updateHeaderProgress();
            renderRoute(currentRoute, true);
            showToast('体验数据已重置，你可以重新拆第一盒了。');
          }
        });
      });
    }
  }

  function openCollectionDrawer() {
    const dialog = $('#collection-dialog');
    if (!dialog) return;
    setMobileNav(false);
    renderCollectionDrawer();
    if (!dialog.open) dialog.showModal();
  }

  function openConfirm(opts) {
    const dialog = $('#confirm-dialog');
    if (!dialog) return;
    $('#confirm-dialog-title').textContent = opts.title || '请确认';
    $('#confirm-dialog-text').textContent = opts.text || '';
    $('#confirm-ok').textContent = opts.confirmLabel || '确认';
    const confirmIcon = $('#confirm-dialog-icon');
    if (confirmIcon) confirmIcon.innerHTML = icon(opts.icon || 'reset');
    confirmCallback = opts.callback || null;
    if (!dialog.open) dialog.showModal();
  }

  function closeDialogById(id) {
    const d = $('#' + id);
    if (d && d.open) d.close();
  }

  function bindDialogs() {
    ['character-dialog', 'collection-dialog', 'confirm-dialog'].forEach(function (id) {
      const d = document.getElementById(id);
      if (!d) return;
      d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
    });
    const ok = $('#confirm-ok');
    const cancel = $('#confirm-cancel');
    if (ok) ok.addEventListener('click', function () {
      const fn = confirmCallback;
      confirmCallback = null;
      closeDialogById('confirm-dialog');
      if (fn) fn();
    });
    if (cancel) cancel.addEventListener('click', function () { confirmCallback = null; closeDialogById('confirm-dialog'); });
    const confirmDialog = $('#confirm-dialog');
    if (confirmDialog) confirmDialog.addEventListener('close', function () { confirmCallback = null; });
  }

  function bindGlobalClicks() {
    document.addEventListener('click', function (e) {
      const openDrawer = e.target.closest('[data-open-drawer]');
      if (openDrawer) { e.preventDefault(); openCollectionDrawer(); return; }
      const openChar = e.target.closest('[data-open-character]');
      if (openChar) { e.preventDefault(); openCharacterDialog(openChar.getAttribute('data-open-character')); return; }
      const closeBtn = e.target.closest('[data-close-dialog]');
      if (closeBtn) {
        const d = closeBtn.closest('dialog');
        if (d) d.close();
        if (closeBtn.tagName === 'A') setMobileNav(false);
        if (closeBtn.tagName !== 'A') return;
      }
      const scrollBtn = e.target.closest('[data-scroll-to]');
      if (scrollBtn) {
        e.preventDefault();
        const target = document.querySelector(scrollBtn.getAttribute('data-scroll-to'));
        if (target) target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
        return;
      }
      const topBtn = e.target.closest('[data-back-to-top]');
      if (topBtn) {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
        return;
      }
      const routeLink = e.target.closest('a[href^="#/"]');
      if (routeLink) {
        setMobileNav(false);
        if (routeLink.getAttribute('href') === location.hash) {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
        }
      }
    });
    $$('#site-header [data-route]').forEach(function (a) { a.addEventListener('click', function () { setMobileNav(false); }); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && $('#site-header') && $('#site-header').classList.contains('nav-open')) setMobileNav(false);
    });
    window.addEventListener('resize', function () { if (window.innerWidth > 1060) setMobileNav(false); });
  }

  /* ------------------------------------------------------------------ *
   *  Reveal on scroll
   * ------------------------------------------------------------------ */
  let revealObserver = null;
  function initReveals() {
    const els = $$('[data-reveal]');
    if (!els.length) return;
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (el, i) {
      if (el.dataset.revealDelay) el.style.transitionDelay = el.dataset.revealDelay + 'ms';
      revealObserver.observe(el);
    });
  }

  /* ================================================================== *
   *  HOME
   * ================================================================== */
  const MARQUEE_ITEMS = [
    '正文没写的，这里接着写。',
    '第一弹「意难平」· 6 款常规 + 1 款隐藏',
    '一枚吧唧 × 一张番外卡 × 一段独家后来',
    '单盒 ¥39 · 端盒 ¥219 · 六盒不重复'
  ];

  function characterCard(c) {
    return '<button class="character-card" type="button" data-open-character="' + c.id + '" aria-label="查看' + c.name + '的角色档案" style="--accent:' + c.color + '">' +
      '<span class="character-card__top"><span class="character-card__no">NO. ' + c.no + '<i></i>' + c.cn + '</span><span class="character-card__genre">' + c.genre + '</span></span>' +
      '<span class="character-card__art"><span class="character-card__aura"></span><span class="character-card__orbit"></span><img src="' + c.image + '" alt="' + c.archetype + c.name + '概念徽章" width="640" height="640" loading="lazy"></span>' +
      '<span class="character-card__body"><span class="character-card__archetype">' + c.archetype + '</span><span class="character-card__name">' + c.name + '</span><span class="character-card__quote">' + c.tagline + '</span></span>' +
      '<span class="character-card__foot"><span>展开角色档案</span>' + icon('arrow-up-right') + '</span>' +
    '</button>';
  }

  function anatomyTabs() {
    return DATA.anatomy.map(function (a, i) {
      return '<button class="anatomy-tab' + (i === 0 ? ' is-active' : '') + '" type="button" role="tab" id="anatomy-tab-' + a.id + '" aria-selected="' + (i === 0 ? 'true' : 'false') + '" aria-controls="anatomy-panel-' + a.id + '" data-anatomy="' + a.id + '">' +
        '<span class="anatomy-tab__no">' + a.no + '</span>' +
        '<span class="anatomy-tab__text"><strong>' + a.label + '</strong><small>' + a.en + '</small></span>' +
        '<span class="anatomy-tab__arrow">' + icon('arrow-right') + '</span>' +
      '</button>';
    }).join('');
  }

  function anatomyPanels() {
    return DATA.anatomy.map(function (a, i) {
      return '<div class="anatomy-panel anatomy-panel--' + a.kind + (i === 0 ? ' is-active' : '') + '" id="anatomy-panel-' + a.id + '" role="tabpanel" aria-labelledby="anatomy-tab-' + a.id + '" data-anatomy-panel="' + a.id + '"' + (i === 0 ? '' : ' hidden') + '>' +
        '<div class="anatomy-panel__visual anatomy-panel__visual--' + a.kind + '">' +
          '<span class="anatomy-panel__glow" aria-hidden="true"></span>' +
          (a.kind === 'badge' ? '<span class="anatomy-panel__orbit" aria-hidden="true"></span>' : '') +
          '<img src="' + a.image + '" alt="' + a.label + '概念样板" loading="lazy" width="' + (a.kind === 'badge' ? 640 : 840) + '" height="' + (a.kind === 'badge' ? 640 : 747) + '">' +
          '<span class="anatomy-panel__tag">' + icon('sparkle') + ' 概念样板</span>' +
        '</div>' +
        '<div class="anatomy-panel__caption">' +
          '<p class="eyebrow eyebrow--gold">' + a.en + '</p>' +
          '<h3>' + a.title + '</h3>' +
          '<p>' + a.description + '</p>' +
          '<ul>' + a.facts.map(function (f) { return '<li>' + icon('sparkle') + f + '</li>'; }).join('') + '</ul>' +
          '<small>' + a.note + '</small>' +
        '</div>' +
      '</div>';
    }).join('');
  }

  function renderHome() {
    const stats = DATA.market.stats.slice(0, 4);
    return '' +
    '<div class="page page--home">' +
      '<section class="hero" aria-labelledby="hero-title">' +
        '<div class="hero__stars" aria-hidden="true"></div>' +
        '<div class="hero__glow hero__glow--one" aria-hidden="true"></div>' +
        '<div class="hero__glow hero__glow--two" aria-hidden="true"></div>' +
        '<div class="hero__watermark" aria-hidden="true">未竟</div>' +
        '<div class="container hero__inner">' +
          '<div class="hero__copy">' +
            '<p class="hero__eyebrow"><span class="hero__eyebrow-line"></span>' + DATA.brand.product + ' · VOL.01 <span class="hero__eyebrow-cn">第一弹「意难平」</span></p>' +
            '<h1 class="hero__title" id="hero-title">未竟之章</h1>' +
            '<div class="hero__subline"><span>THE UNFINISHED CHAPTER</span><i></i><span>' + DATA.brand.product + '</span></div>' +
            '<p class="hero__tagline">正文没写的，<em>这里接着写。</em></p>' +
            '<p class="hero__lead">有些故事在“全文完”处合上了书页，有些名字却在心里迟迟没有退场。我们把正文里没写的那一段，装进一只像旧书的盲盒里——拆开它，读完那个后来。</p>' +
            '<div class="hero__actions">' +
              '<a class="btn btn--gold btn--lg" href="#/unbox">' + icon('gift') + '拆开一页' + icon('arrow-right') + '</a>' +
              '<a class="btn btn--ghost btn--lg" href="#/library?story=rongshu&preview=1">' + icon('book') + '先读为快</a>' +
            '</div>' +
            '<div class="hero__meta">' +
              '<div><strong>¥' + DATA.brand.priceSingle + '</strong><span>单盒 · 一枚吧唧 + 一篇番外</span></div>' +
              '<i></i>' +
              '<div><strong>¥' + DATA.brand.priceCase + '</strong><span>端盒 6 盒不重复</span></div>' +
            '</div>' +
          '</div>' +
          '<div class="hero__stage">' +
            '<div class="hero-stage">' +
              '<span class="hero-stage__ring hero-stage__ring--one" aria-hidden="true"></span>' +
              '<span class="hero-stage__ring hero-stage__ring--two" aria-hidden="true"></span>' +
              '<span class="hero-stage__ring hero-stage__ring--three" aria-hidden="true"></span>' +
              '<span class="hero-stage__rays" aria-hidden="true"></span>' +
              '<div class="hero-book-frame">' +
                '<img class="hero-book" src="assets/images/box.webp" srcset="assets/images/box-480.webp 480w, assets/images/box.webp 820w" sizes="(max-width: 960px) 72vw, 390px" width="820" height="1175" alt="像一本旧书一样的盲盒外包装概念样板：深紫封面、暖金细线与书页形小窗" fetchpriority="high">' +
              '</div>' +
              '<img class="floating-badge floating-badge--one" src="assets/images/badges/jiangxu.webp" alt="" aria-hidden="true" width="640" height="640">' +
              '<img class="floating-badge floating-badge--two" src="assets/images/badges/yilan.webp" alt="" aria-hidden="true" width="640" height="640">' +
              '<img class="floating-badge floating-badge--three" src="assets/images/badges/rongshu.webp" alt="" aria-hidden="true" width="640" height="640">' +
              '<div class="hero-seal" aria-hidden="true">' + sealSvg() + '</div>' +
              '<div class="hero-stage__caption">' + icon('sparkle') + '<span>概念样板 · 生成式 AI 辅助绘制 · 非最终商品</span></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<button type="button" class="hero__scroll" data-scroll-to="#story" aria-label="向下翻阅，了解产品故事"><span>向下翻阅</span><i></i></button>' +
      '</section>' +

      '<div class="marquee" aria-hidden="true"><div class="marquee__track">' +
        [0, 1].map(function () {
          return '<div class="marquee__group">' + MARQUEE_ITEMS.map(function (t) { return '<span>' + t + '</span><i>' + icon('sparkle') + '</i>'; }).join('') + '</div>';
        }).join('') +
      '</div></div>' +

      '<section class="section section--paper story-section" id="story">' +
        '<div class="container story-grid">' +
          '<div class="story-copy" data-reveal>' +
            '<p class="eyebrow">01 / THE UNWRITTEN PAGE</p>' +
            '<h2 class="section-title">故事结束了，<br>他们的人生<em>还没有。</em></h2>' +
            '<p class="lead">我们卖的不是另一张印着角色的图，而是一段只在这次发售里出现的“后来”。</p>' +
            '<blockquote class="story-quote"><span class="story-quote__mark">“</span>读者未必愿意为“再读一章”付钱，<br>却可能愿意为<span>一段惦记了很久的后来</span>付钱。</blockquote>' +
            '<p>每盒 39 元，里面是一枚 58 mm 角色吧唧与一张带唯一兑换码的番外卡。扫码，就能读到这个角色在正文之外约一千字的故事；小概率，还会遇见作者签名手稿复刻卡。</p>' +
            '<p>角色由读者每月投票选出，番外由作者执笔并拿到稿费与分成。先有人惦记，再把它做出来——这是四个新闻系学生，想为免费阅读时代补上的一小页。</p>' +
            '<a class="text-link" href="#/collection">认识六位等待续写的角色' + icon('arrow-right') + '</a>' +
          '</div>' +
          '<div class="anatomy" data-reveal>' +
            '<div class="anatomy__tabs" role="tablist" aria-label="盲盒里有什么">' + anatomyTabs() + '</div>' +
            '<div class="anatomy__stage" id="anatomy-stage">' + anatomyPanels() + '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section section--ink volume-section">' +
        '<div class="container">' +
          '<div class="section-head section-head--split" data-reveal>' +
            '<div><p class="eyebrow eyebrow--gold">02 / VOL.01 — 意难平</p><h2 class="section-title">六种放不下，<br>等你<em>拆开其中一种。</em></h2></div>' +
            '<div class="section-head__side"><p>白衣、孤灯、晚风、星辉、旧书与星舰。六位概念样板角色，对应六种最常被读者提起的“意难平”。</p><p class="section-head__small">正式阵容将由读者票选与作者授权共同决定；当前角色仅作视觉与体验示意。</p></div>' +
          '</div>' +
          '<div class="character-grid">' + CHARACTERS.map(characterCard).join('') + '</div>' +
          '<div class="volume-foot" data-reveal>' +
            '<span>' + icon('sparkle') + '每一个角色，都带着一段没说完的话。</span>' +
            '<div class="volume-foot__actions"><a class="btn btn--gold" href="#/collection">走进第一弹 · 查看完整档案' + icon('arrow-right') + '</a><a class="btn btn--ghost" href="#/unbox">直接去拆一盒' + icon('gift') + '</a></div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section section--sand gameplay-section">' +
        '<div class="container">' +
          '<div class="section-head section-head--center" data-reveal>' +
            '<p class="eyebrow">03 / HOW IT PLAYS</p>' +
            '<h2 class="section-title">不止是拆开，<br><em>更是一起写完。</em></h2>' +
            '<p>盲盒只是开始。真正让人想再翻开一次的，是“还差一个”的惦记，和有人一起等后续的感觉。</p>' +
          '</div>' +
          '<ol class="play-grid">' +
            DATA.plays.map(function (p, i) {
              return '<li class="play-card" data-reveal data-reveal-delay="' + (i * 80) + '">' +
                '<span class="play-card__top"><span class="play-card__no">' + p.no + '</span><span class="play-card__icon">' + icon(p.icon) + '</span></span>' +
                '<span class="play-card__en">' + p.en + '</span><h3>' + p.title + '</h3><p>' + p.text + '</p>' +
              '</li>';
            }).join('') +
          '</ol>' +
          '<div class="unlock-banner" data-reveal>' +
            '<div class="unlock-banner__visual" aria-hidden="true">' +
              '<span class="unlock-banner__ring"></span>' +
              '<div class="unlock-slots"><span class="is-filled">' + icon('book-open') + '</span><i></i><span class="is-filled">' + icon('book-open') + '</span><i></i><span class="is-waiting">' + icon('sparkle') + '</span></div>' +
              '<strong>3<span>/3</span></strong><small>集齐三位不同角色</small>' +
            '</div>' +
            '<div class="unlock-banner__copy">' +
              '<p class="eyebrow eyebrow--gold">THE HIDDEN ENDING</p>' +
              '<h3>集齐三位角色，<br>就能翻开<em>《第七页之后》。</em></h3>' +
              '<p>同一弹内集齐三位不同角色的番外卡并绑定手机号，即可解锁约 3000 字的隐藏结局。进度常驻在你的藏书票里，不以弹窗打扰阅读。本概念站以免费试读样章演示解锁机制。</p>' +
              '<div class="unlock-banner__actions"><a class="btn btn--gold" href="#/unbox">从第一盒开始' + icon('arrow-right') + '</a><a class="btn btn--ghost" href="#/library?story=ending">看看隐藏结局' + icon('lock') + '</a></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section section--paper plan-teaser">' +
        '<div class="container">' +
          '<div class="section-head section-head--split" data-reveal>' +
            '<div><p class="eyebrow">04 / WHY IT MATTERS</p><h2 class="section-title">把喜欢，做成<br><em>一门小而认真的生意。</em></h2></div>' +
            '<div class="section-head__side"><p>两千多亿元的谷子经济、约 580 亿元的盲盒市场、82% 买过潮玩盲盒的青年——我们不缺为“喜欢”买单的人，缺的是把情感接住的内容。</p><a class="text-link" href="#/plan">翻开完整企划手记' + icon('arrow-right') + '</a></div>' +
          '</div>' +
          '<div class="stat-grid stat-grid--teaser">' +
            stats.map(function (s, i) {
              return '<div class="stat-card" data-reveal data-reveal-delay="' + (i * 70) + '"><span class="stat-card__index">0' + (i + 1) + '</span><div class="stat-card__value">' + s.value + '<small>' + s.unit + '</small></div><p class="stat-card__label">' + s.label + '</p><span class="stat-card__sub">' + s.sub + '</span></div>';
            }).join('') +
          '</div>' +
          '<div class="unit-strip" data-reveal>' +
            '<div class="unit-strip__intro"><p class="eyebrow eyebrow--gold">UNIT ECONOMICS / ¥39</p><h3>一盒的钱，<br>如何分成三份？</h3><p>留存不是净利润，还要覆盖打样、平台费用、退款与四个人的劳务。</p></div>' +
            '<div class="unit-strip__visual">' +
              '<div class="unit-bar" role="img" aria-label="单盒39元分配：物料与快递12元，作者稿费与分成5元，留存22元">' +
                '<span class="unit-bar__seg unit-bar__seg--cost" style="width:30.77%"><strong>¥12</strong><small>物料与快递</small></span>' +
                '<span class="unit-bar__seg unit-bar__seg--author" style="width:12.82%"><strong>¥5</strong><small>作者稿费与分成</small></span>' +
                '<span class="unit-bar__seg unit-bar__seg--retain" style="width:56.41%"><strong>¥22</strong><small>留存 · 打样 / 平台 / 劳务</small></span>' +
              '</div>' +
              '<div class="unit-strip__notes"><span>' + icon('sparkle') + '约 136 盒收回 3000 元前期投入</span><span>' + icon('sparkle') + '预售不足 50 盒即取消并原路退款</span><span>' + icon('sparkle') + '不借贷 · 不压货 · 先收款后生产</span></div>' +
            '</div>' +
            '<a href="#/plan" class="btn btn--dark unit-strip__btn">翻开完整企划' + icon('arrow-up-right') + '</a>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="closing">' +
        '<div class="closing__art" aria-hidden="true"><img src="assets/images/manuscript.webp" alt="" width="840" height="784" loading="lazy"></div>' +
        '<div class="closing__veil" aria-hidden="true"></div>' +
        '<div class="container closing__inner" data-reveal>' +
          '<span class="closing__star">' + icon('sparkle') + '</span>' +
          '<p class="eyebrow eyebrow--gold">ONE MORE PAGE</p>' +
          '<h2>有些后来，<br>值得被<em>装订成册。</em></h2>' +
          '<p>第一弹「意难平」，等你拆开第一页。</p>' +
          '<div class="closing__actions"><a href="#/unbox" class="btn btn--gold btn--lg">拆一盒试试' + icon('arrow-right') + '</a><a href="#/vote" class="btn btn--ghost btn--lg">为下一章投一票' + icon('vote') + '</a></div>' +
          '<small>概念体验 · 不产生真实交易 · 所有结果仅保存在本机</small>' +
        '</div>' +
      '</section>' +
    '</div>';
  }

  function initAnatomy() {
    const tabs = $$('.anatomy-tab');
    if (!tabs.length) return;
    function activate(id) {
      tabs.forEach(function (tab) {
        const on = tab.getAttribute('data-anatomy') === id;
        tab.classList.toggle('is-active', on);
        tab.setAttribute('aria-selected', on ? 'true' : 'false');
        tab.tabIndex = on ? 0 : -1;
      });
      $$('[data-anatomy-panel]').forEach(function (panel) {
        const on = panel.getAttribute('data-anatomy-panel') === id;
        panel.classList.toggle('is-active', on);
        if (on) panel.removeAttribute('hidden'); else panel.setAttribute('hidden', '');
      });
    }
    tabs.forEach(function (tab, i) {
      tab.tabIndex = i === 0 ? 0 : -1;
      tab.addEventListener('click', function () { activate(tab.getAttribute('data-anatomy')); });
      tab.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
        activate(next.getAttribute('data-anatomy'));
        next.focus();
      });
    });
  }

  function initHome() {
    initAnatomy();
  }

  /* ================================================================== *
   *  COLLECTION
   * ================================================================== */
  function catalogCard(c) {
    return '<button class="catalog-card" type="button" data-open-character="' + c.id + '" data-genre="' + c.genre + '" aria-label="翻开' + c.name + '的角色档案" style="--accent:' + c.color + '">' +
      '<span class="catalog-card__visual">' +
        '<span class="catalog-card__num">NO. ' + c.no + '</span>' +
        '<span class="catalog-card__genre">' + c.genre + '</span>' +
        '<span class="catalog-card__halo" aria-hidden="true"></span>' +
        '<span class="catalog-card__orbit" aria-hidden="true"></span>' +
        '<img src="' + c.image + '" alt="' + c.archetype + c.name + '概念徽章" width="640" height="640" loading="lazy">' +
        '<span class="catalog-card__seal" aria-hidden="true">' + c.cn + '</span>' +
      '</span>' +
      '<span class="catalog-card__body">' +
        '<span class="catalog-card__archetype">' + c.archetype + '</span>' +
        '<span class="catalog-card__name">' + c.name + '<em>《' + c.storyTitle + '》</em></span>' +
        '<span class="catalog-card__quote">“' + c.tagline + '”</span>' +
        '<span class="catalog-card__link">翻开角色档案' + icon('arrow-up-right') + '</span>' +
      '</span>' +
    '</button>';
  }

  function renderCollection() {
    const genres = ['全部'].concat(CHARACTERS.map(function (c) { return c.genre; }));
    return '' +
    '<div class="page page--collection">' +
      '<section class="page-hero page-hero--collection">' +
        '<div class="page-hero__stars" aria-hidden="true"></div>' +
        '<div class="container page-hero__inner">' +
          '<div class="page-hero__copy" data-reveal>' +
            '<p class="eyebrow eyebrow--gold">VOL.01 / CHARACTER COLLECTION</p>' +
            '<h1>第一弹 · <em>意难平</em></h1>' +
            '<p class="page-hero__lead">六位概念样板角色，六种最常被读者提起的放不下。白衣、孤灯、晚风、星辉、旧书与星舰——哪一种，是你心里的那一页？</p>' +
            '<div class="page-hero__meta"><span>' + icon('sparkle') + '6 款常规 + 1 款隐藏</span><span>' + icon('book') + '每款一篇独立番外</span><span>' + icon('clock') + '每篇约 4 分钟读完</span></div>' +
          '</div>' +
          '<div class="collection-orbit" aria-hidden="true">' +
            '<span class="collection-orbit__ring collection-orbit__ring--a"></span>' +
            '<span class="collection-orbit__ring collection-orbit__ring--b"></span>' +
            '<img class="orbit-badge orbit-badge--1" src="assets/images/badges/peizhao.webp" alt="" width="640" height="640">' +
            '<img class="orbit-badge orbit-badge--2" src="assets/images/badges/yilan.webp" alt="" width="640" height="640">' +
            '<img class="orbit-badge orbit-badge--3" src="assets/images/badges/jiangxu.webp" alt="" width="640" height="640">' +
            '<img class="orbit-badge orbit-badge--4" src="assets/images/badges/lujianchuan.webp" alt="" width="640" height="640">' +
            '<span class="collection-orbit__seal">' + sealSvg() + '</span>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section section--paper catalog-section">' +
        '<div class="container">' +
          '<div class="catalog-head" data-reveal>' +
            '<div><p class="eyebrow">CHARACTER FILES / 六页人物小传</p><h2 class="section-title">翻开<em>角色档案</em></h2></div>' +
            '<div class="filter-bar" role="group" aria-label="按题材筛选角色">' +
              genres.map(function (g, i) { return '<button type="button" class="filter-btn' + (i === 0 ? ' is-active' : '') + '" data-filter="' + g + '" aria-pressed="' + (i === 0 ? 'true' : 'false') + '">' + g + '</button>'; }).join('') +
            '</div>' +
          '</div>' +
          '<p class="catalog-note" data-reveal>' + icon('sparkle') + '六位样板分别对应仙侠、民国悬疑、都市治愈、西方奇幻、校园青春与科幻六类常见题材。正式上市的角色不固定为这六位，将由读者月度投票选出，并在取得作者授权后绘制正式图稿。</p>' +
          '<div class="catalog-grid" id="catalog-grid">' + CHARACTERS.map(catalogCard).join('') + '</div>' +
          '<p class="catalog-result" id="catalog-result" aria-live="polite">当前展示全部 6 位样板角色</p>' +
        '</div>' +
      '</section>' +

      '<section class="section section--ink rules-section">' +
        '<div class="container rules-grid">' +
          '<div class="rules-intro" data-reveal>' +
            '<p class="eyebrow eyebrow--gold">FAIR PLAY / 抽取规则</p>' +
            '<h2 class="section-title">明明白白，<br><em>拆开每一盒。</em></h2>' +
            '<p class="lead">款式、概率、数量与保底规则，在购买前一次说清。不设空盒，不暗中改概率。</p>' +
            '<div class="probability-card">' +
              '<div class="probability-card__head"><span>单盒概率公示</span><small>按企划书取近似值</small></div>' +
              '<div class="probability-bar" role="img" aria-label="单盒中六款常规角色合计概率约98.61%，隐藏款概率1.39%">' +
                [0, 1, 2, 3, 4, 5].map(function (i) { return '<span class="probability-bar__regular probability-bar__regular--' + (i + 1) + '" style="flex:' + DATA.brand.regularRate + '"></span>'; }).join('') +
                '<span class="probability-bar__hidden" style="flex:' + (DATA.brand.hiddenRate * 100) + '"></span>' +
              '</div>' +
              '<div class="probability-legend">' +
                '<div><i class="dot dot--regular"></i><span>6 款常规角色</span><strong>各约 ' + DATA.brand.regularRate + '%</strong></div>' +
                '<div><i class="dot dot--hidden"></i><span>1 款隐藏手稿</span><strong>' + DATA.brand.hiddenRateLabel + '（1/72）</strong></div>' +
              '</div>' +
            '</div>' +
            '<div class="rule-age">' +
              '<span class="rule-age__icon">' + icon('shield') + '</span>' +
              '<div><strong>未成年人提示</strong><p>不向未满 8 周岁的未成年人销售；8 周岁及以上未成年人购买，须经监护人同意。</p></div>' +
            '</div>' +
          '</div>' +
          '<div class="rules-side" data-reveal>' +
            '<div class="rules-table">' +
              DATA.rules.map(function (r) { return '<div class="rules-row"><span class="rules-row__key">' + r.item + '</span><span class="rules-row__val">' + r.rule + '</span></div>'; }).join('') +
            '</div>' +
            '<div class="rules-cta"><p>规则已读？去亲手拆开属于你的那一页。</p><a href="#/unbox" class="btn btn--gold">去拆一盒' + icon('gift') + '</a></div>' +
          '</div>' +
        '</div>' +
      '</section>' +
    '</div>';
  }

  function initCollection() {
    const filters = $$('.filter-btn');
    const cards = $$('.catalog-card');
    const result = $('#catalog-result');
    if (!filters.length) return;
    filters.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const genre = btn.getAttribute('data-filter');
        filters.forEach(function (b) {
          const on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        let shown = 0;
        cards.forEach(function (card) {
          const match = genre === '全部' || card.getAttribute('data-genre') === genre;
          card.hidden = !match;
          card.classList.toggle('is-filtered-in', match);
          if (match) shown += 1;
        });
        if (result) result.textContent = genre === '全部' ? '当前展示全部 ' + shown + ' 位样板角色' : '「' + genre + '」 · ' + shown + ' 位样板角色';
      });
    });
  }

  /* ================================================================== *
   *  UNBOX
   * ================================================================== */
  const unboxState = { spec: 'single', phase: 'idle', result: null, timer: null };
  const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

  function makeCode(usedSet) {
    let code = '';
    do {
      let tail = '';
      if (window.crypto && window.crypto.getRandomValues) {
        const buf = new Uint32Array(6);
        window.crypto.getRandomValues(buf);
        for (let i = 0; i < 6; i++) tail += CODE_ALPHABET[buf[i] % CODE_ALPHABET.length];
      } else {
        for (let i = 0; i < 6; i++) tail += CODE_ALPHABET[Math.floor(Math.random() * CODE_ALPHABET.length)];
      }
      code = 'WJ01-' + tail;
    } while (usedSet.has(code));
    usedSet.add(code);
    return code;
  }

  function sparkParticles(count, cls) {
    let html = '<div class="' + (cls || 'spark-particles') + '" aria-hidden="true">';
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (i % 3) * 0.28;
      const dist = 150 + ((i * 53) % 130);
      const x = Math.round(Math.cos(angle) * dist);
      const y = Math.round(Math.sin(angle) * dist);
      const delay = (i % 7) * 45;
      html += '<span style="--x:' + x + 'px;--y:' + y + 'px;--d:' + delay + 'ms"></span>';
    }
    return html + '</div>';
  }

  function unboxIdleStageHtml() {
    return '' +
      '<div class="unbox-halo" aria-hidden="true"></div>' +
      '<span class="unbox-axis unbox-axis--h" aria-hidden="true"></span>' +
      '<span class="unbox-axis unbox-axis--v" aria-hidden="true"></span>' +
      '<div class="unbox-flash" aria-hidden="true"></div>' +
      sparkParticles(14, 'unbox-particles') +
      '<div class="unbox-book-wrap">' +
        '<span class="unbox-book-aura" aria-hidden="true"></span>' +
        '<img class="unbox-book" src="assets/images/box.webp" srcset="assets/images/box-480.webp 480w, assets/images/box.webp 820w" sizes="(max-width: 640px) 62vw, 290px" width="820" height="1175" alt="深紫与暖金配色的旧书造型盲盒概念样板">' +
        '<div class="wax-seal" aria-hidden="true"><span>未<br>竟</span></div>' +
      '</div>' +
      '<div class="unbox-stage__hint">' + icon('sparkle') + '<span>一本没有写完的书，正等你翻开。</span></div>';
  }

  function miniProbabilityHtml() {
    return '<div class="mini-prob">' +
      '<div class="mini-prob__bar" aria-hidden="true">' +
        [0, 1, 2, 3, 4, 5].map(function (i) { return '<span style="background:rgba(216,181,123,' + (0.26 + i * 0.085) + ')"></span>'; }).join('') +
        '<span class="mini-prob__hidden"></span>' +
      '</div>' +
      '<div class="mini-prob__labels"><span>常规 6 款 · 各约 ' + DATA.brand.regularRate + '%</span><span>隐藏 ' + DATA.brand.hiddenRateLabel + '</span></div>' +
    '</div>';
  }

  function unboxIdlePanelHtml() {
    return '' +
      '<p class="eyebrow eyebrow--gold">STEP 01 / 选择规格</p>' +
      '<h2 class="unbox-panel__title">今天，想拆哪一盒？</h2>' +
      '<p class="unbox-panel__lead">选一种开启方式。先遇见角色，再翻开只属于你的那一页。</p>' +
      '<div class="spec-options" role="radiogroup" aria-label="选择盲盒规格">' +
        '<button type="button" class="spec-option' + (unboxState.spec === 'single' ? ' is-active' : '') + '" data-spec="single" role="radio" aria-checked="' + (unboxState.spec === 'single') + '">' +
          '<span class="spec-option__radio"></span>' +
          '<span class="spec-option__content"><span class="spec-option__top"><strong>单盒</strong><small>ONE BOX · 轻拆一盒</small></span><span class="spec-option__desc">1 枚角色吧唧 + 1 张带唯一兑换码的番外卡</span><span class="spec-option__note">可能遇见作者手稿复刻隐藏款</span></span>' +
          '<span class="spec-option__price"><small>¥</small>39</span>' +
        '</button>' +
        '<button type="button" class="spec-option' + (unboxState.spec === 'case' ? ' is-active' : '') + '" data-spec="case" role="radio" aria-checked="' + (unboxState.spec === 'case') + '">' +
          '<span class="spec-option__radio"></span>' +
          '<span class="spec-option__content"><span class="spec-option__top"><strong>端盒</strong><small>FULL CASE · 六封来信</small></span><span class="spec-option__desc">6 盒不重复，六位常规角色各一</span><span class="spec-option__note">若抽中隐藏款，随机替换其中 1 款常规</span></span>' +
          '<span class="spec-option__price"><small>¥</small>219</span>' +
        '</button>' +
      '</div>' +
      '<button type="button" class="btn btn--gold btn--lg btn--full unbox-start-btn" id="unbox-start">' + icon('sparkle') + (unboxState.spec === 'single' ? '启封单盒 · 翻开第一页' : '启封端盒 · 收下六封来信') + icon('arrow-right') + '</button>' +
      '<div class="unbox-prob">' + miniProbabilityHtml() + '</div>' +
      '<p class="fineprint fineprint--light">概念体验不扣款、不发货。拆盒结果按企划书公示概率随机生成，仅保存在本机浏览器；不设空盒、不操纵结果。</p>';
  }

  function unboxOpeningPanelHtml() {
    return '' +
      '<div class="unbox-loading">' +
        '<span class="unbox-loading__spinner" aria-hidden="true">' + icon('sparkle') + '</span>' +
        '<p class="eyebrow eyebrow--gold">STEP 02 / 封缄启封</p>' +
        '<h2 class="unbox-panel__title">封蜡正在裂开，<br>书页里有光透出来。</h2>' +
        '<p class="unbox-panel__lead">先出现角色，再呈上番外卡。请稍等片刻……</p>' +
        '<div class="unbox-loading__steps"><span class="is-on">角色</span><i></i><span>番外卡</span><i></i><span>那个后来</span></div>' +
      '</div>';
  }

  function unlockProgressHtml(newlyUnlocked) {
    const count = distinctCount();
    const unlocked = endingUnlocked();
    const filled = Math.min(count, 3);
    const remaining = Math.max(0, 3 - count);
    return '' +
      '<div class="unlock-progress' + (unlocked ? ' is-unlocked' : '') + (newlyUnlocked ? ' is-new' : '') + '">' +
        '<div class="unlock-progress__head"><span>' + icon(unlocked ? 'book-open' : 'lock') + (unlocked ? '隐藏结局已解锁' : '隐藏结局进度') + '</span><strong>' + filled + '<small>/3</small></strong></div>' +
        '<div class="unlock-progress__bar" aria-hidden="true">' + [0, 1, 2].map(function (i) { return '<span class="' + (i < filled ? 'is-on' : '') + '"></span>'; }).join('') + '</div>' +
        '<p>' + (unlocked
          ? (newlyUnlocked ? '三张不同的书页已经到齐。《第七页之后》在阅览室等你。' : '你已集齐三位不同角色，可以随时去阅览室翻看《第七页之后》。')
          : '再集齐 ' + remaining + ' 位不同角色，即可解锁隐藏结局。重复角色也会留在藏书票里。') + '</p>' +
      '</div>';
  }

  function unboxResultStageHtml(result) {
    if (result.type === 'regular') {
      const c = CHARACTER_MAP[result.charId];
      return '' +
        '<div class="unbox-halo unbox-halo--reveal" aria-hidden="true"></div>' +
        '<div class="unbox-rays" aria-hidden="true"></div>' +
        sparkParticles(18, 'reveal-particles') +
        '<div class="reveal-badge-wrap" style="--accent:' + c.color + '">' +
          '<span class="reveal-ring reveal-ring--a" aria-hidden="true"></span>' +
          '<span class="reveal-ring reveal-ring--b" aria-hidden="true"></span>' +
          '<img class="reveal-badge" src="' + c.image + '" alt="' + c.archetype + c.name + '概念徽章" width="640" height="640">' +
        '</div>' +
        '<p class="reveal-stage__kicker"><span>' + c.no + '</span>' + c.archetype + ' · ' + c.genre + '</p>';
    }
    if (result.type === 'hidden') {
      return '' +
        '<div class="unbox-halo unbox-halo--reveal" aria-hidden="true"></div>' +
        '<div class="unbox-rays unbox-rays--gold" aria-hidden="true"></div>' +
        sparkParticles(18, 'reveal-particles') +
        '<div class="reveal-manuscript">' +
          '<img src="assets/images/manuscript.webp" alt="作者手稿复刻卡概念样板：米白卡纸上烫金笔尖与流动墨线" width="840" height="784">' +
          '<span class="hidden-ribbon">' + icon('sparkle') + '隐藏款 · HIDDEN</span>' +
        '</div>' +
        '<p class="reveal-stage__kicker"><span>H</span>作者手稿复刻卡 · 1.39% 的相遇</p>';
    }
    const items = result.items.map(function (it, i) {
      if (it.type === 'hidden') {
        return '<div class="case-reveal__item case-reveal__item--hidden" style="--i:' + i + '">' +
          '<div class="case-reveal__img"><img src="assets/images/manuscript.webp" alt="作者手稿复刻卡概念样板" width="840" height="784"></div>' +
          '<strong>隐藏手稿</strong><small>随机替换 1 款常规</small>' +
        '</div>';
      }
      const c = CHARACTER_MAP[it.charId];
      return '<div class="case-reveal__item" style="--i:' + i + ';--accent:' + c.color + '">' +
        '<div class="case-reveal__img"><img src="' + c.image + '" alt="' + c.archetype + c.name + '概念徽章" width="640" height="640"></div>' +
        '<strong>' + c.name + '</strong><small>' + c.archetype + '</small>' +
      '</div>';
    }).join('');
    return '' +
      '<div class="unbox-halo unbox-halo--reveal" aria-hidden="true"></div>' +
      '<div class="unbox-rays unbox-rays--soft" aria-hidden="true"></div>' +
      '<div class="case-reveal">' + items + '</div>' +
      '<p class="reveal-stage__kicker reveal-stage__kicker--case"><span>' + (result.hidden ? '5 + 1' : '6 / 6') + '</span>' + (result.hidden ? '五封常规来信，一封意外之喜' : '六封来信，如约而至') + '</p>';
  }

  function unboxResultPanelHtml(result) {
    const progress = unlockProgressHtml(result.newlyUnlocked);
    if (result.type === 'regular') {
      const c = CHARACTER_MAP[result.charId];
      return '' +
        '<p class="eyebrow eyebrow--gold">STEP 03 / 角色揭晓</p>' +
        '<h2 class="unbox-result__name">' + c.name + '<span>' + c.archetype + '</span></h2>' +
        '<p class="unbox-result__meta">' + c.genre + ' · 收录番外《' + c.storyTitle + '》</p>' +
        '<blockquote class="unbox-result__quote">“' + c.quote + '”</blockquote>' +
        '<div class="code-ticket">' +
          '<div class="code-ticket__icon">' + icon('bookmark') + '</div>' +
          '<div class="code-ticket__body"><small>你的番外兑换码 · 一码对应一篇</small><strong>' + result.code + '</strong><span>已存入阅览室，可反复阅读这篇示例样章</span></div>' +
          '<span class="code-ticket__stamp">已收下</span>' +
        '</div>' +
        progress +
        '<div class="unbox-result__actions">' +
          '<a class="btn btn--gold btn--lg" href="#/library?story=' + c.id + '">' + icon('book') + '读这篇番外' + icon('arrow-right') + '</a>' +
          '<button class="btn btn--ghost" type="button" id="unbox-again">再拆一盒</button>' +
        '</div>' +
        '<p class="fineprint fineprint--light">角色样板由生成式 AI 辅助绘制；体验拆盒不产生真实扣款与发货。</p>';
    }
    if (result.type === 'hidden') {
      return '' +
        '<p class="eyebrow eyebrow--gold">STEP 03 / 隐藏款相遇</p>' +
        '<span class="hidden-chip">' + icon('sparkle') + 'HIDDEN · ' + DATA.brand.hiddenRateLabel + '</span>' +
        '<h2 class="unbox-result__name">作者手稿<br>复刻卡<span>作者签名隐藏款</span></h2>' +
        '<p class="unbox-result__meta">第一弹「意难平」· 1/72 的小概率</p>' +
        '<blockquote class="unbox-result__quote">“这一次，被留下的是写故事的人。”</blockquote>' +
        '<p class="unbox-result__desc">烫金笔尖与流动墨线，装进透明卡套与半透明信封。它不绘制具体角色，而以“写作”本身为纹样，是写给收藏者的一页彩蛋。隐藏款不含番外兑换码。</p>' +
        progress +
        '<div class="unbox-result__actions">' +
          '<button class="btn btn--gold btn--lg" type="button" id="unbox-again">' + icon('gift') + '再拆一盒' + icon('arrow-right') + '</button>' +
          '<a class="btn btn--ghost" href="#/collection">回第一弹看看</a>' +
        '</div>' +
        '<p class="fineprint fineprint--light">隐藏手稿为概念示意；正式商品以作者授权、打样与量产为准。</p>';
    }
    const rows = result.items.map(function (it, idx) {
      if (it.type === 'hidden') {
        return '<div class="case-row case-row--hidden">' +
          '<span class="case-row__no">H</span>' +
          '<div class="case-row__text"><strong>作者手稿复刻卡<em>隐藏款</em></strong><small>随机替换了 1 款常规 · 不含兑换码</small></div>' +
          '<span class="case-row__badge">' + icon('sparkle') + '隐藏</span>' +
        '</div>';
      }
      const c = CHARACTER_MAP[it.charId];
      return '<a class="case-row" href="#/library?story=' + c.id + '" style="--accent:' + c.color + '">' +
        '<span class="case-row__no">' + String(idx + 1).padStart(2, '0') + '</span>' +
        '<div class="case-row__text"><strong>' + c.name + '<em>' + c.archetype + '</em></strong><small>《' + c.storyTitle + '》· ' + it.code + '</small></div>' +
        '<span class="case-row__arrow">' + icon('arrow-right') + '</span>' +
      '</a>';
    }).join('');
    return '' +
      '<p class="eyebrow eyebrow--gold">STEP 03 / 端盒启封</p>' +
      '<h2 class="unbox-result__name unbox-result__name--case">' + (result.hidden ? '六封来信，<br>一封来自意外。' : '六封来信，<br>如约而至。') + '</h2>' +
      '<p class="unbox-result__meta">' + (result.hidden ? '端盒抽中隐藏款，随机替换了 1 款常规。本次收获 5 位常规角色 + 1 张隐藏手稿。' : '6 盒不重复，六位常规角色各一。现在，挑一封先读。') + '</p>' +
      '<div class="case-list">' + rows + '</div>' +
      progress +
      '<div class="unbox-result__actions">' +
        '<a class="btn btn--gold btn--lg" href="#/library">' + icon('book') + '去阅览室读番外' + icon('arrow-right') + '</a>' +
        '<button class="btn btn--ghost" type="button" id="unbox-again">' + (result.hidden ? '再拆一端' : '再拆一端') + '</button>' +
      '</div>' +
      '<p class="fineprint fineprint--light">端盒中隐藏款出现的演示概率为 1/12（6 盒 × 1/72）；正式规则以购买页公示为准。</p>';
  }

  function drawUnboxResult(spec) {
    const used = new Set(state.codes.map(function (c) { return c.code; }));
    if (spec === 'single') {
      const r = Math.random();
      if (r < DATA.brand.hiddenRate) return { type: 'hidden' };
      const idx = Math.min(CHARACTERS.length - 1, Math.floor((r - DATA.brand.hiddenRate) / (1 - DATA.brand.hiddenRate) * CHARACTERS.length));
      return { type: 'regular', charId: CHARACTERS[idx].id, code: makeCode(used) };
    }
    const ids = CHARACTERS.map(function (c) { return c.id; });
    const hitHidden = Math.random() < (CHARACTERS.length * DATA.brand.hiddenRate);
    if (hitHidden) {
      const replacedId = ids[Math.floor(Math.random() * ids.length)];
      return {
        type: 'case',
        hidden: true,
        replacedId: replacedId,
        items: ids.map(function (id) {
          return id === replacedId ? { type: 'hidden' } : { type: 'regular', charId: id, code: makeCode(used) };
        })
      };
    }
    return {
      type: 'case',
      hidden: false,
      replacedId: null,
      items: ids.map(function (id) { return { type: 'regular', charId: id, code: makeCode(used) }; })
    };
  }

  function applyUnboxResult(result) {
    const prevCount = distinctCount();
    const prevUnlocked = endingUnlocked();
    let gained = 0;
    function grant(id, code) {
      state.owned[id] = (state.owned[id] || 0) + 1;
      gained += 1;
      if (code) state.codes.unshift({ code: code, charId: id });
    }
    if (result.type === 'regular') {
      grant(result.charId, result.code);
    } else if (result.type === 'hidden') {
      state.hiddenOwned += 1;
      gained = 1;
    } else {
      result.items.forEach(function (it) {
        if (it.type === 'regular') grant(it.charId, it.code);
        else { state.hiddenOwned += 1; gained += 1; }
      });
    }
    state.unboxed += gained;
    state.codes = state.codes.slice(0, 80);
    const newCount = distinctCount();
    result.newlyUnlocked = newCount >= 3 && prevCount < 3 && !prevUnlocked;
    persist();
    updateHeaderProgress();
  }

  function renderUnboxPage() {
    return '' +
    '<div class="page page--unbox">' +
      '<section class="unbox-page">' +
        '<div class="unbox-page__stars" aria-hidden="true"></div>' +
        '<div class="container">' +
          '<header class="unbox-heading" data-reveal>' +
            '<div class="unbox-heading__copy">' +
              '<p class="eyebrow eyebrow--gold">UNBOXING / 第一弹 · 意难平</p>' +
              '<h1>拆开这一页，<br><em>看看是谁在等你。</em></h1>' +
              '<p>先遇见角色，再翻开番外卡。拆盒动画约 1.7 秒，把惊喜留给那一瞬间。</p>' +
            '</div>' +
            '<div class="unbox-heading__note">' +
              '<span class="concept-pill">' + icon('shield') + '概念拆盒体验 · 不扣款 · 不发货 · 仅保存在本机</span>' +
              '<p>第一次来？可以放心多拆几次，直到你遇见想读的那一位。</p>' +
            '</div>' +
          '</header>' +
          '<div class="unbox-shell" id="unbox-shell">' +
            '<div class="unbox-stage unbox-stage--idle" id="unbox-stage" aria-live="polite">' + unboxIdleStageHtml() + '</div>' +
            '<div class="unbox-panel" id="unbox-panel">' + unboxIdlePanelHtml() + '</div>' +
          '</div>' +
          '<div class="unbox-info-grid" data-reveal>' +
            '<div class="unbox-info"><span>' + icon('sparkle') + '</span><div><strong>一台只属于你的“拆盒机”</strong><p>单盒按 1.39% 隐藏、其余等概率分给 6 款常规角色；端盒 6 盒不重复，若抽中隐藏则随机替换 1 款常规。</p></div></div>' +
            '<div class="unbox-info"><span>' + icon('book') + '</span><div><strong>先角色，后卡面</strong><p>揭晓角色后生成唯一兑换码并自动存入阅览室；同一弹集齐 3 位不同角色，即可解锁隐藏结局样章。</p></div></div>' +
            '<div class="unbox-info"><span>' + icon('reset') + '</span><div><strong>可以重来，不必有负担</strong><p>这是概念样机，不是真实售卖。拆盒记录、兑换码与票选只留在本机，随时可在“我的藏书票”里重置。</p></div></div>' +
          '</div>' +
        '</div>' +
      '</section>' +
    '</div>';
  }

  function bindUnboxPanel() {
    const panel = $('#unbox-panel');
    if (!panel) return;
    $$('[data-spec]', panel).forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (unboxState.phase !== 'idle') return;
        unboxState.spec = btn.getAttribute('data-spec');
        $$('[data-spec]', panel).forEach(function (b) {
          const on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-checked', on ? 'true' : 'false');
        });
        const start = $('#unbox-start', panel);
        if (start) start.innerHTML = icon('sparkle') + (unboxState.spec === 'single' ? '启封单盒 · 翻开第一页' : '启封端盒 · 收下六封来信') + icon('arrow-right');
      });
    });
    const start = $('#unbox-start', panel);
    if (start) start.addEventListener('click', startUnbox);
    const again = $('#unbox-again', panel);
    if (again) again.addEventListener('click', resetUnbox);
  }

  function renderUnboxIdle() {
    const stage = $('#unbox-stage');
    const panel = $('#unbox-panel');
    if (!stage || !panel) return;
    stage.className = 'unbox-stage unbox-stage--idle';
    stage.removeAttribute('aria-busy');
    stage.innerHTML = unboxIdleStageHtml();
    panel.innerHTML = unboxIdlePanelHtml();
    bindUnboxPanel();
  }

  function resetUnbox() {
    if (unboxState.timer) { window.clearTimeout(unboxState.timer); unboxState.timer = null; }
    unboxState.phase = 'idle';
    unboxState.result = null;
    renderUnboxIdle();
    const shell = $('#unbox-shell');
    if (shell) shell.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'center' });
  }

  function startUnbox() {
    if (unboxState.phase !== 'idle') return;
    const stage = $('#unbox-stage');
    const panel = $('#unbox-panel');
    if (!stage || !panel) return;
    unboxState.phase = 'opening';
    const spec = unboxState.spec;
    stage.classList.add('is-opening');
    stage.setAttribute('aria-busy', 'true');
    stage.classList.toggle('is-opening-case', spec === 'case');
    panel.innerHTML = unboxOpeningPanelHtml();
    const delay = prefersReducedMotion() ? 300 : 1720;
    unboxState.timer = window.setTimeout(function () {
      unboxState.timer = null;
      const result = drawUnboxResult(spec);
      applyUnboxResult(result);
      unboxState.result = result;
      unboxState.phase = 'reveal';
      const currentStage = $('#unbox-stage');
      const currentPanel = $('#unbox-panel');
      if (!currentStage || !currentPanel || !unboxState.result) return;
      currentStage.className = 'unbox-stage unbox-stage--reveal unbox-stage--' + result.type;
      currentStage.removeAttribute('aria-busy');
      currentStage.innerHTML = unboxResultStageHtml(result);
      currentPanel.innerHTML = unboxResultPanelHtml(result);
      bindUnboxPanel();
    }, delay);
  }

  function initUnbox() {
    if (unboxState.timer) { window.clearTimeout(unboxState.timer); unboxState.timer = null; }
    unboxState.phase = 'idle';
    unboxState.result = null;
    renderUnboxIdle();
  }

  /* ================================================================== *
   *  LIBRARY / READER
   * ================================================================== */
  let readerFont = 18;
  let currentReader = null;
  let readerScrollBound = false;

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }

  function legacyCopy(text) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (err) { return false; }
  }

  function readerToolsHtml() {
    return '<div class="reader-tools">' +
      '<button type="button" class="reader-tool-btn reader-copy-btn" id="copy-excerpt" aria-label="复制本篇书摘">' + icon('copy') + '<span>复制书摘</span></button>' +
      '<span class="reader-tools__divider" aria-hidden="true"></span>' +
      '<div class="reader-font-tools" role="group" aria-label="调整正文字号">' +
        '<button type="button" class="reader-tool-btn reader-font-btn" id="font-decrease" aria-label="减小字号">' + icon('minus') + '</button>' +
        '<span class="reader-font-label" id="reader-font-label" aria-live="polite">' + readerFont + '</span>' +
        '<button type="button" class="reader-tool-btn reader-font-btn" id="font-increase" aria-label="增大字号">' + icon('plus') + '</button>' +
      '</div>' +
    '</div>';
  }

  function normalReaderHtml(c, isPreview) {
    const owned = state.owned[c.id] > 0;
    const paragraphs = owned ? c.story : c.story.slice(0, 2);
    const fullChars = c.story.join('').length;
    const previewChars = paragraphs.join('').length;
    const remaining = Math.max(0, Math.floor((fullChars - previewChars) / 50) * 50);
    const minutes = Math.max(2, Math.ceil(fullChars / 300));
    const code = lastCodeFor(c.id);
    currentReader = {
      title: c.storyTitle,
      text: '《' + c.storyTitle + '》｜' + c.name + '｜' + c.story[0]
    };
    return '' +
    '<article class="reader-paper" id="reader-pane" aria-labelledby="reader-story-title">' +
      '<div class="reading-progress" aria-hidden="true"><span id="reading-progress"></span></div>' +
      '<div class="reader-toolbar">' +
        (owned
          ? '<div class="reader-status reader-status--owned">' + icon('check') + '<span>已收入藏书票</span>' + (code ? '<code class="reader-code">' + code + '</code>' : '') + '</div>'
          : '<div class="reader-status">' + icon('eye') + '<span>公开试读 · 节选</span></div>') +
        readerToolsHtml() +
      '</div>' +
      '<div class="reader-content" id="reader-content">' +
        '<header class="reader-head">' +
          '<p class="reader-kicker">第一弹 · 意难平 <i></i> 番外 ' + c.no + '</p>' +
          '<h1 id="reader-story-title">' + c.storyTitle + '</h1>' +
          '<p class="reader-subtitle">' + c.name + ' · ' + c.archetype + ' · ' + c.genre + '</p>' +
          '<div class="reader-meta"><span>' + icon('clock') + '约 ' + minutes + ' 分钟</span><span>约 ' + fullChars + ' 字</span><span>' + (owned ? '可反复阅读' : '试读前两段') + '</span></div>' +
        '</header>' +
        '<div class="reader-ornament" aria-hidden="true"><i></i>' + icon('sparkle') + '<i></i></div>' +
        '<div class="story-body' + (owned ? '' : ' is-preview') + '">' + paragraphs.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>' +
        (owned
          ? '<div class="reader-end"><span>' + icon('sparkle') + '</span><p>已读至篇末 · 这一页，已收入你的藏书架</p><small>概念试读样章 · 非正式商品内容</small></div>'
          : '<div class="reader-cut"><span>……</span><p>后续约 ' + remaining + ' 字，封在第一弹的盲盒里</p></div>' +
            '<div class="reader-cta">' +
              '<div class="reader-cta__copy"><p class="eyebrow eyebrow--gold">THE REST IS IN THE BOX</p><h3>后来呢？<br>剩下的故事，等你亲手拆开。</h3><p>拆到 ' + c.name + ' 的番外卡，即可在这里读完这篇完整示例样章。</p></div>' +
              '<div class="reader-cta__actions"><a href="#/unbox" class="btn btn--gold btn--lg">' + icon('gift') + '去拆一盒' + icon('arrow-right') + '</a><a href="#/collection" class="btn btn--ghost">看看其他角色</a></div>' +
            '</div>') +
      '</div>' +
      '<div class="reader-watermark" aria-hidden="true">未竟之章 · 概念试读样章</div>' +
    '</article>';
  }

  function endingReaderHtml() {
    const unlocked = endingUnlocked();
    if (!unlocked) {
      const count = distinctCount();
      const remaining = Math.max(0, 3 - count);
      return '' +
      '<article class="reader-paper reader-paper--locked" aria-labelledby="ending-lock-title">' +
        '<div class="reader-toolbar reader-toolbar--plain"><div class="reader-status">' + icon('lock') + '<span>隐藏结局 · 尚未解锁</span></div><span class="reader-toolbar__hint">第一弹 · 意难平</span></div>' +
        '<div class="ending-lock">' +
          '<div class="ending-lock__visual">' +
            '<div class="ending-lock__glow" aria-hidden="true"></div>' +
            '<img src="assets/images/manuscript.webp" alt="作者手稿复刻卡概念样板" width="840" height="784">' +
            '<span class="ending-lock__seal" aria-hidden="true">' + icon('lock') + '</span>' +
          '</div>' +
          '<p class="eyebrow">THE HIDDEN ENDING / 第七页</p>' +
          '<h1 id="ending-lock-title">第七页之后</h1>' +
          '<p class="ending-lock__sub">' + DATA.ending.subtitle + '</p>' +
          '<div class="ending-slots" aria-label="集卡进度：' + Math.min(count, 3) + '/3">' +
            [0, 1, 2].map(function (i) { return '<span class="' + (i < count ? 'is-on' : '') + '">' + icon(i < count ? 'book-open' : 'lock') + '</span>'; }).join('') +
          '</div>' +
          '<p class="ending-lock__progress">已集齐 <strong>' + Math.min(count, 3) + ' / 3</strong> 位不同角色' + (remaining > 0 ? ' · 还差 ' + remaining + ' 位' : '') + '</p>' +
          '<p class="ending-lock__desc">同一弹内集齐三位不同角色的番外卡，就能翻开这一页。它不在任何一张单卡里，只属于把故事惦记到最后的人。</p>' +
          '<div class="ending-lock__actions">' +
            '<a href="#/unbox" class="btn btn--gold btn--lg">' + icon('gift') + '去拆一盒' + icon('arrow-right') + '</a>' +
            '<button type="button" class="btn btn--outline-dark btn--lg" data-open-drawer>' + icon('bookmark') + '查看我的藏书票</button>' +
          '</div>' +
          '<p class="ending-lock__note">正式企划中，集齐 3 款后解锁数字隐藏结局（企划定价 ¥6）；本概念站以免费试读样章演示解锁机制，不收集手机号，也不产生真实付费。</p>' +
        '</div>' +
      '</article>';
    }
    const fullChars = DATA.ending.story.join('').length;
    const minutes = Math.max(3, Math.ceil(fullChars / 300));
    currentReader = {
      title: DATA.ending.title,
      text: '《' + DATA.ending.title + '》｜隐藏结局｜' + DATA.ending.story[0]
    };
    return '' +
    '<article class="reader-paper reader-paper--ending" id="reader-pane" aria-labelledby="reader-story-title">' +
      '<div class="reading-progress" aria-hidden="true"><span id="reading-progress"></span></div>' +
      '<div class="reader-toolbar">' +
        '<div class="reader-status reader-status--ending">' + icon('book-open') + '<span>隐藏结局 · 已解锁</span></div>' +
        readerToolsHtml() +
      '</div>' +
      '<div class="reader-content" id="reader-content">' +
        '<header class="reader-head reader-head--ending">' +
          '<p class="reader-kicker">隐藏结局 <i></i> 集齐三页之后</p>' +
          '<h1 id="reader-story-title">' + DATA.ending.title + '</h1>' +
          '<p class="reader-subtitle">第一弹「意难平」群像 · ' + DATA.ending.subtitle + '</p>' +
          '<div class="reader-meta"><span>' + icon('clock') + '约 ' + minutes + ' 分钟</span><span>约 ' + fullChars + ' 字</span><span>集齐解锁 · 隐藏阅读</span></div>' +
        '</header>' +
        '<div class="reader-ornament reader-ornament--ending" aria-hidden="true"><i></i>' + icon('sparkle') + '<i></i></div>' +
        '<div class="story-body story-body--ending">' + DATA.ending.story.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>' +
        '<div class="reader-end reader-end--ending"><span>' + icon('sparkle') + '</span><p>— 隐藏结局 · 完 —</p><strong>第七页之后，是你们的故事。</strong><small>概念试读样章 · 非正式商品内容</small></div>' +
      '</div>' +
      '<div class="reader-watermark" aria-hidden="true">未竟之章 · 隐藏结局样章</div>' +
    '</article>';
  }

  function renderLibrary(query) {
    let selectedId = query.get('story') || '';
    if (selectedId !== 'ending' && !CHARACTER_MAP[selectedId]) selectedId = '';
    if (!selectedId) {
      const owned = ownedCharacters();
      selectedId = owned.length ? owned[0].id : 'rongshu';
    }
    const count = distinctCount();
    const unlocked = endingUnlocked();
    const shelf = CHARACTERS.map(function (c) {
      const owned = state.owned[c.id] > 0;
      const active = selectedId === c.id;
      return '<a class="shelf-item' + (owned ? ' is-owned' : '') + (active ? ' is-active' : '') + '" href="#/library?story=' + c.id + '"' + (active ? ' aria-current="true"' : '') + '>' +
        '<span class="shelf-item__thumb"><img src="' + c.thumb + '" alt="" width="640" height="640"></span>' +
        '<span class="shelf-item__text"><small>番外 ' + c.no + ' · ' + c.genre + '</small><strong>《' + c.storyTitle + '》</strong><em>' + c.name + ' · ' + (owned ? '已收藏' : '可试读') + '</em></span>' +
        '<span class="shelf-item__mark">' + icon(owned ? 'check' : 'eye') + '</span>' +
      '</a>';
    }).join('') +
    '<a class="shelf-item shelf-item--ending' + (unlocked ? ' is-owned' : '') + (selectedId === 'ending' ? ' is-active' : '') + '" href="#/library?story=ending"' + (selectedId === 'ending' ? ' aria-current="true"' : '') + '>' +
      '<span class="shelf-item__thumb shelf-item__thumb--ending">' + icon(unlocked ? 'book-open' : 'lock') + '</span>' +
      '<span class="shelf-item__text"><small>隐藏结局 · 集齐解锁</small><strong>《' + DATA.ending.title + '》</strong><em>' + (unlocked ? '已解锁 · 第七页为你翻开' : '还差 ' + Math.max(0, 3 - count) + ' 位角色') + '</em></span>' +
      '<span class="shelf-item__mark">' + icon(unlocked ? 'sparkle' : 'lock') + '</span>' +
    '</a>';

    let pane = '';
    if (selectedId === 'ending') {
      pane = endingReaderHtml();
    } else {
      const c = CHARACTER_MAP[selectedId];
      pane = normalReaderHtml(c, state.owned[c.id] === 0);
    }

    return '' +
    '<div class="page page--library">' +
      '<section class="library-page">' +
        '<div class="library-page__stars" aria-hidden="true"></div>' +
        '<div class="container library-layout">' +
          '<aside class="library-shelf" aria-label="藏书架">' +
            '<div class="shelf-head">' +
              '<p class="eyebrow eyebrow--gold">THE READING ROOM</p>' +
              '<h1>番外<em>阅览室</em></h1>' +
              '<p>每一张番外卡，都是一扇只为你打开的门。</p>' +
            '</div>' +
            '<div class="shelf-progress">' +
              '<div class="shelf-progress__row"><span>我的收藏</span><strong>' + count + '<i> / 6</i></strong></div>' +
              '<div class="shelf-progress__bar"><span style="width:' + Math.round(count / 6 * 100) + '%"></span></div>' +
              '<small>' + (unlocked ? '三页已集齐，隐藏结局已解锁。' : '试读无需拆盒；完整样章需先拆到对应角色。') + '</small>' +
            '</div>' +
            '<nav class="shelf-list" aria-label="选择要阅读的番外">' + shelf + '</nav>' +
            '<div class="shelf-foot">' +
              '<a href="#/unbox" class="btn btn--gold btn--full">' + icon('gift') + '去拆一盒' + icon('arrow-right') + '</a>' +
              '<p>' + icon('eye') + ' 未收集的角色可公开试读前两段</p>' +
            '</div>' +
          '</aside>' +
          '<div class="reader-column">' + pane + '</div>' +
        '</div>' +
      '</section>' +
    '</div>';
  }

  function applyReaderFontSize() {
    const pane = $('#reader-pane');
    if (!pane) return;
    pane.style.setProperty('--reader-font', readerFont + 'px');
    const label = $('#reader-font-label');
    if (label) label.textContent = String(readerFont);
    const dec = $('#font-decrease');
    const inc = $('#font-increase');
    if (dec) dec.disabled = readerFont <= 16;
    if (inc) inc.disabled = readerFont >= 24;
  }

  function updateReadingProgress() {
    const bar = $('#reading-progress');
    const content = $('#reader-content');
    if (!bar || !content) return;
    const rect = content.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const top = rect.top + window.scrollY;
    const bottom = rect.bottom + window.scrollY;
    const start = top - vh * 0.28;
    const end = bottom - vh * 0.72;
    const p = clamp((window.scrollY - start) / Math.max(1, end - start), 0, 1);
    bar.style.width = Math.round(p * 100) + '%';
  }

  function bindReaderScroll() {
    if (readerScrollBound) return;
    readerScrollBound = true;
    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () { ticking = false; updateReadingProgress(); });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
  }

  function initLibrary() {
    const pane = $('#reader-pane');
    if (pane) {
      applyReaderFontSize();
    }
    const dec = $('#font-decrease');
    const inc = $('#font-increase');
    if (dec) dec.addEventListener('click', function () { readerFont = clamp(readerFont - 1, 16, 24); applyReaderFontSize(); });
    if (inc) inc.addEventListener('click', function () { readerFont = clamp(readerFont + 1, 16, 24); applyReaderFontSize(); });
    const copyBtn = $('#copy-excerpt');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        if (!currentReader) return;
        Promise.resolve(copyText(currentReader.text)).then(function (ok) {
          showToast(ok === false ? '复制没有成功，请手动选择文字复制。' : '书摘已复制，可以去分享这一页了。');
        });
      });
    }
    bindReaderScroll();
    updateReadingProgress();
    window.requestAnimationFrame(updateReadingProgress);
    window.setTimeout(updateReadingProgress, 280);
  }

  /* ================================================================== *
   *  VOTE
   * ================================================================== */
  let pendingVote = null;

  function voteCandidateHtml(c) {
    const selected = pendingVote === c.id;
    return '<button type="button" class="vote-candidate' + (selected ? ' is-selected' : '') + '" data-candidate="' + c.id + '" aria-pressed="' + (selected ? 'true' : 'false') + '" style="--accent:' + c.color + '">' +
      '<span class="vote-candidate__thumb"><img src="' + c.thumb + '" alt="" width="640" height="640"></span>' +
      '<span class="vote-candidate__text">' +
        '<span class="vote-candidate__meta"><em>' + c.no + '</em>' + c.genre + ' · ' + c.archetype + '</span>' +
        '<strong class="vote-candidate__name">' + c.name + '</strong>' +
        '<span class="vote-candidate__question">' + c.question + '</span>' +
      '</span>' +
      '<span class="vote-candidate__check" aria-hidden="true">' + icon('check') + '</span>' +
    '</button>';
  }

  function ballotPanelHtml() {
    const selected = pendingVote ? CHARACTER_MAP[pendingVote] : null;
    const voted = state.myVote;
    const results = CHARACTERS.map(function (c) {
      return { id: c.id, name: c.name, genre: c.genre, votes: DATA.vote.baseline[c.id] + (voted === c.id ? 1 : 0) };
    }).sort(function (a, b) { return b.votes - a.votes; });
    const total = results.reduce(function (sum, r) { return sum + r.votes; }, 0);
    const max = results[0].votes;
    const same = voted && pendingVote === voted;
    let buttonInner = '先选一位角色';
    if (pendingVote) buttonInner = same ? icon('check') + '已投给 ' + selected.name : (voted ? '改投给 ' + selected.name : '投出一票' + icon('arrow-right'));
    const choiceHtml = selected
      ? '<div class="ballot-choice is-selected" style="--accent:' + selected.color + '"><span class="ballot-choice__thumb"><img src="' + selected.thumb + '" alt="" width="640" height="640"></span><div><small>' + selected.archetype + ' · ' + selected.genre + '</small><strong>' + selected.name + '</strong><p>' + selected.tagline + '</p></div></div>'
      : '<div class="ballot-choice ballot-choice--empty"><span class="ballot-choice__placeholder">' + icon('vote') + '</span><div><small>尚未选择</small><strong>把这一票，投给最想先读的那一位</strong><p>在左侧点选角色，再确认投票。</p></div></div>';
    return '' +
      '<div class="ballot-panel__head">' +
        '<span class="ballot-panel__seal">' + icon('vote') + '</span>' +
        '<div><p class="eyebrow eyebrow--gold">YOUR BALLOT</p><h2>你的这一票</h2></div>' +
      '</div>' +
      choiceHtml +
      '<button type="button" class="btn btn--gold btn--lg btn--full" id="cast-vote"' + (!pendingVote || same ? ' disabled' : '') + '>' + buttonInner + '</button>' +
      '<p class="ballot-hint">' + (voted ? '你已投票，可随时改投；同一时间只计一票。' : '每人限投一票，选择后可改投。') + '结果仅保存在本机。</p>' +
      '<div class="ballot-results">' +
        '<div class="ballot-results__head"><span>当前票池 <small>示例数据</small></span><strong>' + total + ' <small>票</small></strong></div>' +
        results.map(function (r, i) {
          return '<div class="ballot-row' + (voted === r.id ? ' is-mine' : '') + '">' +
            '<div class="ballot-row__label"><span class="ballot-row__rank">' + (i + 1) + '</span><span class="ballot-row__name">' + r.name + (voted === r.id ? '<i>你的一票</i>' : '') + '</span><small>' + r.genre + '</small><strong>' + r.votes + '</strong></div>' +
            '<div class="ballot-row__track"><span style="width:' + Math.round(r.votes / max * 100) + '%"></span></div>' +
          '</div>';
        }).join('') +
      '</div>' +
      '<p class="fineprint fineprint--light">票池基础票数为示例数据，仅用于展示交互，不代表真实读者投票结果。</p>';
  }

  function renderNominations() {
    const list = $('#nomination-list');
    if (!list) return;
    if (!state.nominations.length) {
      list.innerHTML = '<li class="nomination-empty">' + icon('sparkle') + '<span>提名簿还是空白的。写下第一个让你意难平的名字吧。</span></li>';
      return;
    }
    list.innerHTML = state.nominations.map(function (n) {
      return '<li><div><strong>' + esc(n.name) + '</strong><p>' + esc(n.reason) + '</p></div><span class="nomination-tag">本机记录</span></li>';
    }).join('');
  }

  function bindBallot() {
    const cast = $('#cast-vote');
    if (cast) cast.addEventListener('click', function () {
      if (!pendingVote || pendingVote === state.myVote) return;
      const wasVoted = !!state.myVote;
      state.myVote = pendingVote;
      persist();
      const panel = $('#ballot-panel');
      if (panel) { panel.innerHTML = ballotPanelHtml(); bindBallot(); }
      const c = CHARACTER_MAP[state.myVote];
      showToast((wasVoted ? '已改投给 ' : '已投给 ') + c.name + '，谢谢你为这一页落笔。');
    });
  }

  function renderVote() {
    pendingVote = state.myVote || null;
    const count = distinctCount();
    return '' +
    '<div class="page page--vote">' +
      '<section class="vote-hero">' +
        '<div class="vote-hero__glyph" aria-hidden="true">票</div>' +
        '<div class="container vote-hero__inner" data-reveal>' +
          '<div class="vote-hero__copy">' +
            '<p class="eyebrow">MONTHLY VOTE / 读者票选</p>' +
            '<h1>下一章，<span class="vote-hero__line"><em>由你落笔。</em></span></h1>' +
            '<p>每月 20 日至月末，我们把“下一弹写谁”交给读者。得票最高的六位角色进入下一弹；这一次，先选出你最想先读的那一位。</p>' +
          '</div>' +
          '<div class="vote-hero__note">' +
            '<span class="sample-badge">' + icon('info') + '概念互动 · 演示票池</span>' +
            '<p>当前页面为产品体验样机，票数与提名仅保存在你的浏览器本机，不计入正式选角，也不设真实抽奖。</p>' +
          '</div>' +
        '</div>' +
      '</section>' +
      '<section class="vote-section">' +
        '<div class="container vote-layout">' +
          '<div class="vote-main">' +
            '<div class="vote-main__head" data-reveal>' +
              '<p class="eyebrow">THIS MONTH’S QUESTION</p>' +
              '<h2>' + DATA.vote.question + '</h2>' +
              '<p><span>' + icon('sparkle') + '</span>六位样板角色各自带着一句没说完的话。点选一位，看看你愿意为谁的“后来”停下。</p>' +
            '</div>' +
            '<div class="vote-candidates" id="vote-candidates" role="group" aria-label="选择你最想先读的番外角色">' + CHARACTERS.map(voteCandidateHtml).join('') + '</div>' +
            '<div class="nomination-card" data-reveal>' +
              '<div class="nomination-card__head"><span class="nomination-card__icon">' + icon('bookmark') + '</span><div><p class="eyebrow">READER’S NOMINATION</p><h3>提名簿：写下你心里的那个名字</h3><p>没在六位样板里看到你的意难平？把你最想让作者补完的角色与理由写在这里。</p></div></div>' +
              '<form class="nomination-form" id="nomination-form" novalidate>' +
                '<div class="form-row"><label for="nom-name">角色名 <span>必填</span></label><input id="nom-name" name="name" type="text" maxlength="24" autocomplete="off" placeholder="例如：那个总在雨夜出现的修伞人"></div>' +
                '<div class="form-row"><label for="nom-reason">为什么放不下 TA？ <span>必填</span></label><textarea id="nom-reason" name="reason" rows="3" maxlength="160" placeholder="写下那个让你一直记得的瞬间，或你希望看到的“后来”……"></textarea></div>' +
                '<div class="nomination-form__foot"><p class="form-error" id="nom-error" role="alert"></p><button type="submit" class="btn btn--dark">' + icon('arrow-up-right') + '写入提名簿</button></div>' +
              '</form>' +
              '<ul class="nomination-list" id="nomination-list" aria-live="polite"></ul>' +
              '<p class="fineprint">提名内容仅保存在本机浏览器，不会上传到服务器，也不会被展示给其他访客。</p>' +
            '</div>' +
          '</div>' +
          '<aside class="vote-side" aria-label="投票与实时结果">' +
            '<div class="ballot-panel" id="ballot-panel">' + ballotPanelHtml() + '</div>' +
            '<div class="vote-progress-card">' +
              '<div class="vote-progress-card__icon">' + icon('gift') + '</div>' +
              '<div><p class="eyebrow eyebrow--gold">YOUR COLLECTION</p><h3>我的集卡进度</h3><p>已集齐 <strong>' + count + ' / 6</strong> 位角色' + (endingUnlocked() ? '，隐藏结局已经为你打开。' : '，再集齐 ' + Math.max(0, 3 - count) + ' 位就能翻开隐藏结局。') + '</p></div>' +
              '<div class="vote-progress-card__actions"><a href="#/unbox" class="text-link text-link--light">去拆一盒' + icon('arrow-right') + '</a><button type="button" class="text-link text-link--light" data-open-drawer>查看藏书票' + icon('bookmark') + '</button></div>' +
            '</div>' +
          '</aside>' +
        '</div>' +
      '</section>' +
      '<section class="vote-rules">' +
        '<div class="container">' +
          '<div class="section-head section-head--center" data-reveal><p class="eyebrow">HOW THE VOTE WORKS</p><h2 class="section-title">你的一票，<br><em>如何变成下一弹？</em></h2></div>' +
          '<div class="vote-rule-grid">' +
            '<div class="vote-rule" data-reveal><span>01</span><h3>每月 20 日—月末</h3><p>在书友群与社交平台同步开启“最意难平角色”投票，每位读者都可以为惦记的角色提名。</p></div>' +
            '<div class="vote-rule" data-reveal data-reveal-delay="80"><span>02</span><h3>票数最高的 6 位</h3><p>进入下一弹常规款阵容。正式规则中，参与投票的读者可获一次抽奖资格，奖品为单盒产品一份。</p></div>' +
            '<div class="vote-rule" data-reveal data-reveal-delay="160"><span>03</span><h3>次月 1 日公布</h3><p>公布票选结果与下一弹主题，随后联系作者取得授权、约稿、审稿，再进入打样与预售。</p></div>' +
          '</div>' +
          '<p class="vote-rules__note">' + icon('shield') + '本概念站不设真实抽奖与奖品，页面票池为示例数据；正式活动规则、奖品与个人信息处理方式以项目届时公示为准。</p>' +
        '</div>' +
      '</section>' +
    '</div>';
  }

  function initVote() {
    const candidates = $$('.vote-candidate');
    candidates.forEach(function (btn) {
      btn.addEventListener('click', function () {
        pendingVote = btn.getAttribute('data-candidate');
        candidates.forEach(function (b) {
          const on = b === btn;
          b.classList.toggle('is-selected', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        const panel = $('#ballot-panel');
        if (panel) { panel.innerHTML = ballotPanelHtml(); bindBallot(); }
      });
    });
    bindBallot();
    renderNominations();
    const form = $('#nomination-form');
    if (form) form.addEventListener('submit', function (e) {
      e.preventDefault();
      const nameEl = $('#nom-name');
      const reasonEl = $('#nom-reason');
      const errorEl = $('#nom-error');
      const name = nameEl.value.trim();
      const reason = reasonEl.value.trim();
      if (!name || !reason) {
        if (errorEl) errorEl.textContent = !name && !reason ? '请先写下角色名和理由。' : (!name ? '还差一个角色名。' : '再写一句为什么放不下 TA 吧。');
        (!name ? nameEl : reasonEl).focus();
        return;
      }
      state.nominations.unshift({ name: name, reason: reason });
      state.nominations = state.nominations.slice(0, 20);
      persist();
      if (errorEl) errorEl.textContent = '';
      form.reset();
      renderNominations();
      showToast('已写入你的提名簿，谢谢你留下这个名字。');
    });
  }

  /* ================================================================== *
   *  PLAN / 企划手记
   * ================================================================== */
  let planTab = 'market';
  const PLAN_TABS = [
    { id: 'market', no: '01', title: '市场机会', en: 'WHY NOW' },
    { id: 'product', no: '02', title: '产品与规则', en: 'WHAT WE MAKE' },
    { id: 'economics', no: '03', title: '单位经济', en: 'HOW IT WORKS' },
    { id: 'team', no: '04', title: '团队与底线', en: 'WHO & HOW' }
  ];

  function statCardsHtml() {
    return DATA.market.stats.map(function (s, i) {
      return '<div class="stat-card" data-reveal data-reveal-delay="' + (i * 70) + '"><span class="stat-card__index">0' + (i + 1) + '</span><div class="stat-card__value">' + s.value + '<small>' + s.unit + '</small></div><p class="stat-card__label">' + s.label + '</p><span class="stat-card__sub">' + s.sub + '</span></div>';
    }).join('');
  }

  function planMarketHtml() {
    const m = DATA.market;
    const guziMax = 2500;
    const pbMax = 50;
    return '' +
      '<div class="plan-panel__intro" data-reveal>' +
        '<div><p class="eyebrow">MARKET / 01 市场机会</p><h2 class="section-title">不是没有人为<span class="mobile-break"><br></span>“喜欢”买单，<br><em>是故事还没被接住。</em></h2></div>' +
        '<div class="plan-panel__lead"><p>免费阅读撑起了庞大的故事库，也把平台的收入命脉系在广告上。读者读完一本书，惦记的往往不是“再读一章”，而是那个角色在正文之外、没被写出来的后来。</p><p>我们想在短剧与改编之外，做一件更小、更近的事：把一段独家番外，和一枚可以拿在手里的角色吧唧，一起装进一只像旧书的盲盒。</p></div>' +
      '</div>' +
      '<div class="stat-grid">' + statCardsHtml() + '</div>' +
      '<div class="chart-grid">' +
        '<article class="chart-card" data-reveal>' +
          '<header><h3>2025 网文市场营收结构</h3><small>单位：亿元 · 合计 574.72</small></header>' +
          '<div class="donut-wrap">' +
            '<div class="donut" role="img" aria-label="2025年中国网络文学市场营收结构：广告47.8%，订阅27.8%，版权20.4%，其他4.0%">' +
              '<div class="donut__hole"><strong>574.72</strong><small>亿元 · 2025</small></div>' +
            '</div>' +
            '<ul class="donut-legend">' +
              m.revenue.map(function (r) { return '<li><i style="background:' + r.color + '"></i><span>' + r.label + '</span><strong>' + r.share.toFixed(1) + '%</strong><small>' + r.value.toFixed(2) + ' 亿</small></li>'; }).join('') +
            '</ul>' +
          '</div>' +
          '<footer>广告收入约是订阅收入的 1.7 倍。数据引自中国音像与数字出版协会《2025 年度中国网络文学发展报告》。</footer>' +
        '</article>' +
        '<article class="chart-card chart-card--bars" data-reveal data-reveal-delay="80">' +
          '<header><h3>谷子经济市场规模</h3><small>单位：亿元 · 2026 为预测值</small></header>' +
          '<div class="vchart" role="img" aria-label="中国谷子经济市场规模：2024年1689亿元，2025年2021亿元，2026年预计2265亿元">' +
            m.guzi.map(function (g, i) {
              const h = Math.round(g.value / guziMax * 100);
              return '<div class="vchart__col' + (i === 1 ? ' is-highlight' : '') + '"><span class="vchart__val">' + g.value + '</span><div class="vchart__track"><span class="vchart__bar" style="height:' + h + '%"></span></div><div class="vchart__label"><strong>' + g.year + '</strong><small>' + g.note + '</small></div></div>';
            }).join('') +
          '</div>' +
          '<footer>2024 年 1689 亿 → 2025 年 2021 亿（+19.66%）→ 2026 年预计 2265 亿。数据引自艾媒咨询。</footer>' +
        '</article>' +
        '<article class="chart-card chart-card--bands" data-reveal data-reveal-delay="160">' +
          '<header><h3>盲盒价格接受度</h3><small>消费者最能接受的价格带 · 占比 %</small></header>' +
          '<div class="hbar-chart">' +
            m.priceBands.map(function (b) {
              const w = Math.max(4, b.value / pbMax * 100);
              return '<div class="hbar' + (b.highlight ? ' is-highlight' : '') + '"><div class="hbar__top"><span>' + b.label + '</span><strong>' + b.value.toFixed(2) + '%</strong></div><div class="hbar__track"><span style="width:' + w + '%"></span></div></div>';
            }).join('') +
          '</div>' +
          '<div class="price-pin"><span>我们的定价</span><strong>¥39</strong><p>落在“50 元以下”价格带——约 39.25% 的消费者最能接受这一档。</p></div>' +
          '<footer>' + '价格带调研引自艾媒咨询，转引自三个皮匠报告；原报告选项为“50 元以下”和“51—99 元”。</footer>' +
        '</article>' +
      '</div>' +
      '<div class="insight-grid">' +
        '<blockquote class="plan-insight" data-reveal>' +
          '<span class="plan-insight__mark">“</span>' +
          '<p>番茄小说像一间巨大的“IP 原料车间”：生产故事，再交给短剧、漫剧去改编。可改编得再多，读者对某个角色的惦记，仍然需要一个更轻、更近的出口。</p>' +
          '<footer>—— 企划书第一章 · 番茄小说还未挖掘的商业点</footer>' +
        '</blockquote>' +
        '<div class="insight-facts" data-reveal data-reveal-delay="80">' +
          '<div><strong>2.6<small>亿</small></strong><span>番茄小说月活跃用户<br>2026 年 6 月</span></div>' +
          '<div><strong>7000<small>+ 部</small></strong><span>2025 年番茄授权上架短剧</span></div>' +
          '<div><strong>413<small>/ 664</small></strong><span>爆款微短剧中改编自番茄 IP 的数量，约占 62%</span></div>' +
        '</div>' +
      '</div>' +
      '<div class="plan-source">数据口径说明：以上市场数据均整理自小组商业计划书所引公开报告（中国音像与数字出版协会、CNNIC、艾媒咨询、中国青年报社等），未经本站独立复核，仅用于说明项目判断。</div>';
  }

  function planProductHtml() {
    return '' +
      '<div class="plan-panel__intro" data-reveal>' +
        '<div><p class="eyebrow">PRODUCT / 02 产品与规则</p><h2 class="section-title">卖的不是另一张角色图，<br><em>是一段正文之外的后来。</em></h2></div>' +
        '<div class="plan-panel__lead"><p>给 16—28 岁、爱看网文也玩谷子的年轻人，一个 39 元就能带走的角色番外：一枚 58 mm 角色吧唧 + 一张带唯一兑换码的番外卡，小概率遇见作者签名手稿复刻卡。</p><p>角色由读者每月投票选出，番外由作者撰写并取得稿费与分成。我们不把角色做成真人化周边，也不做没有授权的同人。</p></div>' +
      '</div>' +
      '<div class="position-quote" data-reveal>' +
        '<span class="position-quote__mark">“</span><p>正文没写的，<em>这里接着写。</em></p><span class="position-quote__by">未竟之章 · 第一弹「意难平」</span>' +
      '</div>' +
      '<div class="offer-grid">' +
        DATA.offers.map(function (o, i) {
          return '<article class="offer-card' + (i === 1 ? ' offer-card--featured' : '') + '" data-reveal data-reveal-delay="' + (i * 80) + '">' +
            (i === 1 ? '<span class="offer-card__ribbon">六盒不重复</span>' : '') +
            '<p class="eyebrow">' + o.en + '</p><h3>' + o.name + '</h3>' +
            '<div class="offer-card__price"><small>¥</small>' + o.price + '<span>' + o.unit + '</span></div>' +
            '<p class="offer-card__desc">' + o.desc + '</p>' +
            '<ul>' + o.points.map(function (p) { return '<li>' + icon('sparkle') + p + '</li>'; }).join('') + '</ul>' +
          '</article>';
        }).join('') +
      '</div>' +
      '<div class="plan-subhead" data-reveal><div><p class="eyebrow">ROADMAP / 第一年四弹</p><h3>四个主题，四次按时赴约。</h3></div><p>选角标准不是“哪部作品最火”，而是“哪个角色让人最放不下”。</p></div>' +
      '<ol class="volume-timeline">' +
        DATA.volumes.map(function (v, i) {
          return '<li class="volume-step' + (i === 0 ? ' is-current' : '') + '" data-reveal data-reveal-delay="' + (i * 70) + '"><span class="volume-step__dot"></span><div class="volume-step__head"><small>第 ' + (i + 1) + ' 弹 · ' + v.time + '</small><strong>' + v.theme + '</strong></div><p>' + v.idea + '</p>' + (i === 0 ? '<em>当前概念样板</em>' : '<em>规划中</em>') + '</li>';
        }).join('') +
      '</ol>' +
      '<div class="rules-product-grid">' +
        '<div class="plan-rules-box" data-reveal>' +
          '<div class="box-head"><span class="box-icon">' + icon('shield') + '</span><div><p class="eyebrow">DRAW RULES</p><h3>抽取规则 · 提前公示</h3></div></div>' +
          '<div class="plan-rules-list">' + DATA.rules.map(function (r) { return '<div class="plan-rule-row"><span>' + r.item + '</span><p>' + r.rule + '</p></div>'; }).join('') + '</div>' +
        '</div>' +
        '<div class="compliance-box" data-reveal data-reveal-delay="80">' +
          '<div class="box-head"><span class="box-icon">' + icon('shield') + '</span><div><p class="eyebrow">COMPLIANCE</p><h3>不可触碰的底线</h3></div></div>' +
          '<ul class="check-list">' +
            ['不向未满 8 周岁的未成年人销售；8 周岁及以上未成年人购买须经监护人同意。', '在购买页明示款式、抽取概率、数量与保底规则，不设空盒、不操纵概率。', '拆封后不退须消费者逐次确认；明码标价，不使用绝对化广告用语。', '角色形象与番外文本均先取得作者书面授权，授权文件统一存档；发现侵权先下架。', '番外正文坚持作者人工创作，AI 仅用于校对、排版辅助与客服答复。'].map(function (t) { return '<li>' + icon('check') + '<span>' + t + '</span></li>'; }).join('') +
          '</ul>' +
          '<div class="concept-mapping"><strong>概念站如何映射正式规则</strong><p>单盒与端盒的概率、保底和不重复规则按企划书演示；正式商品中的手机号绑定、数字隐藏结局定价与售后流程不在本样机中收取或执行。</p></div>' +
        '</div>' +
      '</div>';
  }

  function planEconomicsHtml() {
    const e = DATA.economics;
    const maxBudget = 1200;
    return '' +
      '<div class="plan-panel__intro" data-reveal>' +
        '<div><p class="eyebrow">UNIT ECONOMICS / 03 单位经济</p><h2 class="section-title">先算清楚一盒，<br><em>再认真做第一盒。</em></h2></div>' +
        '<div class="plan-panel__lead"><p>四名成员共同出资 3000 元，每人 750 元。资金管理遵循三条原则：不借贷、不压货、先收款后生产。单盒 39 元里，每一块钱的去处都提前算好。</p><p>留存不是净利润——它还要覆盖打样、平台费用、退款与四个人的劳务。先小范围试运营，再用真实销量验证“读者是否愿意为独家番外多付一点”。</p></div>' +
      '</div>' +
      '<div class="unit-econ-card" data-reveal>' +
        '<div class="unit-econ-card__head"><div><p class="eyebrow eyebrow--gold">ONE BOX / ¥' + DATA.brand.priceSingle + '</p><h3>一盒 39 元，如何分成三份？</h3></div><span>端盒 ¥219 / 6 盒，折合 ¥36.5 / 盒</span></div>' +
        '<div class="unit-econ-bar" role="img" aria-label="单盒39元分配：物料与快递12元，作者稿费与分成5元，留存22元">' +
          e.breakdown.map(function (b) { return '<span class="unit-econ-seg unit-econ-seg--' + b.key + '" style="width:' + b.width + '%"><strong>¥' + b.value + '</strong><small>' + b.label + '</small></span>'; }).join('') +
        '</div>' +
        '<div class="unit-econ-legend">' +
          e.breakdown.map(function (b) { return '<div class="unit-econ-item unit-econ-item--' + b.key + '"><span class="unit-econ-dot"></span><div><div><strong>' + b.label + '</strong><span>¥' + b.value + ' / 盒 · ' + b.width.toFixed(1) + '%</span></div><p>' + b.desc + '</p></div></div>'; }).join('') +
        '</div>' +
      '</div>' +
      '<div class="econ-grid">' +
        '<article class="budget-card" data-reveal>' +
          '<div class="box-head"><span class="box-icon">' + icon('gift') + '</span><div><p class="eyebrow">START-UP BUDGET</p><h3>启动费用清单</h3></div><strong class="box-head__total">¥3,000</strong></div>' +
          '<p class="budget-note">四人均摊 · 每人 ¥750 · 第一批仅安排 100 盒，售罄后再补单。</p>' +
          '<div class="budget-list">' +
            e.budget.map(function (b) {
              return '<div class="budget-row"><div class="budget-row__top"><span>' + b.label + '</span><strong>¥' + b.value.toLocaleString('zh-CN') + '</strong></div><div class="budget-row__track"><span style="width:' + Math.round(b.value / maxBudget * 100) + '%"></span></div><small>' + b.desc + '</small></div>';
            }).join('') +
          '</div>' +
        '</article>' +
        '<div class="econ-side">' +
          '<article class="breakeven-card" data-reveal data-reveal-delay="80">' +
            '<p class="eyebrow eyebrow--gold">BREAK-EVEN / 盈亏平衡</p>' +
            '<div class="breakeven-card__number">≈ 136<small>盒</small></div>' +
            '<p class="breakeven-card__formula">¥3,000 ÷ ¥22 ≈ 136 盒</p>' +
            '<p class="breakeven-card__text">按每盒留存 22 元测算，累计售出约 140 盒可收回前期投入；超出部分可用于下一弹制作。企划书明确：22 元留存需覆盖打样、平台、退款与劳务，并非可直接分配的利润。</p>' +
            '<div class="stop-loss"><span class="stop-loss__icon">' + icon('shield') + '</span><div><strong>止损线：预售不足 50 盒</strong><p>该弹取消，已收款项原路退回。已支出的打样与小程序费用属于实际损失；最坏情况下 3000 元全部亏损，每人承担 750 元。不借贷、不压货，亏损不会持续扩大。</p></div></div>' +
          '</article>' +
          '<article class="sensitivity-card" data-reveal data-reveal-delay="140">' +
            '<div class="box-head"><span class="box-icon">' + icon('vote') + '</span><div><p class="eyebrow">SENSITIVITY</p><h3>不同销量下的简单收支</h3></div><span class="box-head__unit">单位：元</span></div>' +
            '<div class="table-wrap"><table class="sensitivity-table">' +
              '<thead><tr><th>卖出盒数</th><th>销售收入</th><th>物料与快递</th><th>作者稿费</th><th>前期投入</th><th>结余</th></tr></thead>' +
              '<tbody>' + e.sensitivity.map(function (r) { return '<tr><td><strong>' + r.boxes + '</strong></td><td>' + r.revenue.toLocaleString('zh-CN') + '</td><td>' + r.material.toLocaleString('zh-CN') + '</td><td>' + r.author.toLocaleString('zh-CN') + '</td><td>' + r.upfront + '</td><td class="is-balance">' + r.balance + '</td></tr>'; }).join('') + '</tbody>' +
            '</table></div>' +
            '<p class="table-note">说明：前期投入指打样、小程序与拍摄合计 800 元；另有 1000 元“其他”未计入上述支出，用于退款与补印；未计算四名成员的劳动报酬。</p>' +
          '</article>' +
        '</div>' +
      '</div>';
  }

  function planTeamHtml() {
    return '' +
      '<div class="plan-panel__intro" data-reveal>' +
        '<div><p class="eyebrow">TEAM & PRINCIPLES / 04 团队与底线</p><h2 class="section-title">四个新闻系学生，<br><em>和一条愿意慢慢走的路。</em></h2></div>' +
        '<div class="plan-panel__lead"><p>项目由四名 2024 级新闻学 2 班学生组成，不领取固定薪酬。没资金、没工厂、没渠道，所以目标定得很小、很具体：先看有没有人愿意投票、有没有人愿意买、买完还想不想等下一弹。</p><p>短期收益之外，我们更看重三项积累：一个愿意每月参与投票的读者社群、一份与作者签订的正式授权、一套运转顺畅的预售与发货流程。</p></div>' +
      '</div>' +
      '<div class="team-grid">' +
        DATA.team.map(function (t, i) {
          return '<article class="team-card" data-reveal data-reveal-delay="' + (i * 70) + '"><div class="team-card__mark">' + t.mark + '</div><p class="eyebrow">MEMBER 0' + (i + 1) + '</p><h3>' + t.name + '</h3><strong>' + t.role + '</strong><p>' + t.desc + '</p></article>';
        }).join('') +
      '</div>' +
      '<div class="principles-grid">' +
        '<div class="principle-card" data-reveal><div class="box-head"><span class="box-icon">' + icon('shield') + '</span><div><p class="eyebrow">WE BELIEVE</p><h3>我们坚持</h3></div></div><ul class="check-list">' + DATA.dos.map(function (t) { return '<li>' + icon('check') + '<span>' + t + '</span></li>'; }).join('') + '</ul></div>' +
        '<div class="principle-card principle-card--warn" data-reveal data-reveal-delay="80"><div class="box-head"><span class="box-icon">' + icon('x') + '</span><div><p class="eyebrow">WE REFUSE</p><h3>我们不做</h3></div></div><ul class="check-list check-list--cross">' + DATA.donts.map(function (t) { return '<li>' + icon('x') + '<span>' + t + '</span></li>'; }).join('') + '</ul></div>' +
      '</div>' +
      '<div class="plan-quote-card" data-reveal>' +
        '<div class="plan-quote-card__mark">“</div>' +
        '<blockquote>我们并不想制造一场“暴富”的幻觉，只想验证一件小事：<br>是否有人愿意为一段没写完的故事，认真地付一次 39 元。</blockquote>' +
        '<p>—— 从一份课程作业出发的试运营计划</p>' +
      '</div>' +
      '<div class="prototype-note" data-reveal>' +
        '<div class="prototype-note__icon">' + icon('book-open') + '</div>' +
        '<div><h3>关于这个网站</h3><p>这是《未竟之章：基于番茄小说 APP 衍生的“网文番外盲盒”商业计划书》的概念展示与交互样机，由静态前端实现，没有接入真实支付、订单、短信、抽奖或云端数据库。站内的角色插画、番外样章与拆盒、投票、提名数据均为概念演示；正式产品的外观、阵容、规则与商业条款，以作者授权、打样确认及实际公示为准。</p></div>' +
      '</div>';
  }

  function renderPlan() {
    return '' +
    '<div class="page page--plan">' +
      '<section class="plan-hero">' +
        '<div class="plan-hero__stars" aria-hidden="true"></div>' +
        '<div class="plan-hero__paper" aria-hidden="true"><span>PLAN</span><small>NO. 11<br>2026</small></div>' +
        '<div class="container plan-hero__inner" data-reveal>' +
          '<p class="eyebrow eyebrow--gold">BUSINESS PLAN / 企划手记</p>' +
          '<h1>把一页没写完的故事，<br>做成一本<em>可以拆开的书。</em></h1>' +
          '<p>从一份关于番茄小说的课程作业出发，四个新闻系学生把“读者惦记的后来”写成了一份小成本、可验证的商业计划——这里是它的可视化版本。</p>' +
          '<div class="plan-hero__meta"><span>' + icon('book') + '《未竟之章》商业计划书</span><span>' + icon('sparkle') + '2024 级新闻学 2 班第 11 组</span><span>' + icon('clock') + '第一年 · 四弹规划</span></div>' +
        '</div>' +
      '</section>' +
      '<div class="plan-tabs-wrap">' +
        '<div class="container">' +
          '<div class="plan-tabs" role="tablist" aria-label="企划手记章节">' +
            PLAN_TABS.map(function (t) {
              return '<button type="button" role="tab" class="plan-tab' + (planTab === t.id ? ' is-active' : '') + '" id="plan-tab-' + t.id + '" aria-selected="' + (planTab === t.id ? 'true' : 'false') + '" aria-controls="plan-panel-' + t.id + '" data-plan-tab="' + t.id + '"><span class="plan-tab__no">' + t.no + '</span><span class="plan-tab__text"><strong>' + t.title + '</strong><small>' + t.en + '</small></span></button>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="plan-content">' +
        '<div class="container">' +
          '<section class="plan-panel' + (planTab === 'market' ? ' is-active' : '') + '" id="plan-panel-market" role="tabpanel" aria-labelledby="plan-tab-market" data-plan-panel="market"' + (planTab === 'market' ? '' : ' hidden') + '>' + planMarketHtml() + '</section>' +
          '<section class="plan-panel' + (planTab === 'product' ? ' is-active' : '') + '" id="plan-panel-product" role="tabpanel" aria-labelledby="plan-tab-product" data-plan-panel="product"' + (planTab === 'product' ? '' : ' hidden') + '>' + planProductHtml() + '</section>' +
          '<section class="plan-panel' + (planTab === 'economics' ? ' is-active' : '') + '" id="plan-panel-economics" role="tabpanel" aria-labelledby="plan-tab-economics" data-plan-panel="economics"' + (planTab === 'economics' ? '' : ' hidden') + '>' + planEconomicsHtml() + '</section>' +
          '<section class="plan-panel' + (planTab === 'team' ? ' is-active' : '') + '" id="plan-panel-team" role="tabpanel" aria-labelledby="plan-tab-team" data-plan-panel="team"' + (planTab === 'team' ? '' : ' hidden') + '>' + planTeamHtml() + '</section>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function initPlan() {
    const tabs = $$('.plan-tab');
    function activate(id) {
      planTab = id;
      tabs.forEach(function (tab) {
        const on = tab.getAttribute('data-plan-tab') === id;
        tab.classList.toggle('is-active', on);
        tab.setAttribute('aria-selected', on ? 'true' : 'false');
        tab.tabIndex = on ? 0 : -1;
      });
      $$('[data-plan-panel]').forEach(function (panel) {
        const on = panel.getAttribute('data-plan-panel') === id;
        panel.classList.toggle('is-active', on);
        if (on) panel.removeAttribute('hidden'); else panel.setAttribute('hidden', '');
      });
      initReveals();
    }
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () { activate(tab.getAttribute('data-plan-tab')); });
      tab.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        const idx = tabs.indexOf(tab);
        const next = tabs[(idx + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
        activate(next.getAttribute('data-plan-tab'));
        next.focus();
      });
    });
  }

  /* ================================================================== *
   *  Router & bootstrap
   * ================================================================== */
  const PAGES = ['home', 'collection', 'unbox', 'library', 'vote', 'plan'];
  const PAGE_TITLES = {
    home: '未竟之章 · 网文番外盲盒｜第一弹「意难平」',
    collection: '第一弹 · 意难平｜未竟之章',
    unbox: '拆一盒｜未竟之章',
    library: '番外阅览室｜未竟之章',
    vote: '角色票选｜未竟之章',
    plan: '企划手记｜未竟之章'
  };
  let currentRoute = { page: 'home', query: new URLSearchParams() };

  function parseHash() {
    const raw = (location.hash || '#/').replace(/^#\/?/, '');
    const parts = raw.split('?');
    const page = PAGES.indexOf(parts[0]) !== -1 ? parts[0] : 'home';
    return { page: page, query: new URLSearchParams(parts[1] || '') };
  }

  function renderRoute() {
    const next = parseHash();
    if (unboxState.timer) { window.clearTimeout(unboxState.timer); unboxState.timer = null; }
    if (unboxState.phase === 'opening') unboxState.phase = 'idle';
    currentRoute = next;
    const page = next.page;
    setMobileNav(false);
    ['character-dialog', 'collection-dialog', 'confirm-dialog'].forEach(closeDialogById);
    updateHeaderActive(page);
    document.title = PAGE_TITLES[page] || PAGE_TITLES.home;
    const main = $('#main');
    let html = '';
    if (page === 'collection') html = renderCollection();
    else if (page === 'unbox') html = renderUnboxPage();
    else if (page === 'library') html = renderLibrary(next.query);
    else if (page === 'vote') html = renderVote();
    else if (page === 'plan') html = renderPlan();
    else html = renderHome();
    main.innerHTML = html;
    main.setAttribute('data-page', page);
    window.scrollTo(0, 0);
    if (page === 'home') initHome();
    else if (page === 'collection') initCollection();
    else if (page === 'unbox') initUnbox();
    else if (page === 'library') initLibrary();
    else if (page === 'vote') initVote();
    else if (page === 'plan') initPlan();
    initReveals();
    updateReadingProgress();
  }

  function init() {
    document.documentElement.classList.add('js');
    renderHeader();
    renderFooter();
    bindGlobalClicks();
    bindDialogs();
    updateHeaderProgress();
    if (!location.hash || location.hash === '#' || location.hash === '#/') {
      try { history.replaceState(null, '', '#/'); } catch (err) { location.hash = '#/'; }
    }
    renderRoute();
    window.addEventListener('hashchange', renderRoute);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

})();
