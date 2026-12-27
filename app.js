/* ============================================================
   맛테리아 · MATTERIA SEOUL — Design B (High-End Monochrome)
   Prototype app: KO/EN toggle · section filter · article reader
   Vanilla JS, no dependencies. SAMPLE CONTENT ONLY.
   ============================================================ */
(function () {
  'use strict';

  var DATA = window.MATTERIA_DATA;
  var POSTS = DATA.posts;

  /* ---------------- UI STRINGS (the serious frame) ---------------- */
  var UI = {
    ko: {
      docTitle: '맛테리아 · MATTERIA SEOUL',
      protoTag: 'SEOUL · FIELD NOTES',
      uAbout: '소개', uNewsletter: '뉴스레터', uInstagram: '인스타그램 ↗',
      tagline: '맛과 인테리어를 기록한다. 가끔 허리가 좀 아픈 의자도.',
      minRead: '분 읽기',
      heroCta: '읽기',
      indexKo: '기록',
      indexCount: function (n) { return n + '편'; },
      empty: '아직 글이 올라오지 않았어요.',
      bandKicker: 'METHOD',
      bandTitle: '공간을 볼 때<br>챙겨 보는 네 가지.',
      bandSide: '01—04',
      layers: [
        { en: 'ZONING', ko: '조닝', d: '눈이 처음 닿는 곳. 보통 거기 뭔가 팔려고 놓았다.' },
        { en: 'FLOW', ko: '동선', d: '몸이 끌려가는 길. 내가 고른 길이 아니라.' },
        { en: 'LIGHT & MATERIAL', ko: '빛과 소재', d: '광원 하나, 주역 재료 둘, 나머지는 조용히.' },
        { en: 'DETAIL', ko: '디테일', d: '소품, 선반, 사인, 가격. 마지막 10%처럼 보이는 진짜 50%.' }
      ],
      aboutKicker: 'ABOUT — 맛테리아',
      aboutStatement: '맛있던 것과 좋았던 공간, 그리고 가끔 불편했던 의자를 기록한다.',
      aboutP1: '맛테리아는 먹고 마시고 머문 곳을 조닝, 동선, 빛, 소재, 디테일로 가볍게 적어 두는 개인 아카이브다. 좋았던 건 좋았다고, 아쉬웠던 건 아쉬웠다고 쓴다.',
      aboutP2: '',
      facts: [
        { t: 'EDITOR', d: '이승택 — 서울.' },
        { t: 'LANGUAGES', d: '한국어 · English' }
      ],
      nlKicker: 'NEWSLETTER',
      nlTitle: '새 글 소식 받아보기.',
      nlDek: '이메일 구독 기능은 준비 중이에요.',
      nlBtn: '구독하기',
      nlNote: '준비 중입니다. 입력한 주소는 이 기기에만 임시 저장돼요.',
      nlOk: '이 기기에 임시 저장했어요.',
      nlSaved: '이미 저장된 주소: ',
      nlErr: '올바른 이메일 주소를 입력해 주세요.',
      footIndex: 'INDEX', footElse: 'ELSEWHERE', footContact: 'CONTACT',
      footInstagram: '인스타그램 ↗', footNewsletter: '뉴스레터',
      footContactNote: '준비 중',
      footPlaceholder: '',
      footNote: '',
      footLegal: '© 2026 맛테리아 MATTERIA SEOUL',
      back: '← INDEX',
      readerSample: '',
      byline: '이승택',
      checkTitle: 'MEMO',
      checkSub: '3줄 평',
      checkFoot: '■ 좋았음 · □ 아쉬움',
      vmdNoteTitle: 'SPACE NOTE', vmdNoteSub: '',
      vmdKeys: [['zoning', '01 ZONING'], ['flow', '02 FLOW'], ['light', '03 LIGHT & MATERIAL'], ['detail', '04 DETAIL']],
      infoTitle: 'INFO', infoSub: '',
      infoRows: [['district', '지역'], ['station', '이동'], ['hours', '날짜'], ['closed', '휴무'], ['price', '가격'], ['seats', '방문'], ['booking', '예약'], ['english', '영어']],
      galTitle: 'PHOTOS', galSub: '',
      nextLabel: 'NEXT',
      artDisclaimer: '',
      figCap: '',
      readArrow: '읽기 →'
    },
    en: {
      docTitle: 'MATTERIA SEOUL',
      protoTag: 'SEOUL · FIELD NOTES',
      uAbout: 'ABOUT', uNewsletter: 'NEWSLETTER', uInstagram: 'INSTAGRAM ↗',
      tagline: 'Taste & Interior. Occasionally questionable chairs.',
      minRead: 'MIN READ',
      heroCta: 'READ',
      indexKo: 'ENTRIES',
      indexCount: function (n) { return n + (n === 1 ? ' ENTRY' : ' ENTRIES'); },
      empty: 'No entries here yet.',
      bandKicker: 'METHOD',
      bandTitle: 'Four things I notice<br>in a room.',
      bandSide: '01—04',
      layers: [
        { en: 'ZONING', ko: '', d: 'Where the eye lands first. Usually because someone put something there to sell you.' },
        { en: 'FLOW', ko: '', d: 'The path your body is pulled along. Not the one you would have chosen.' },
        { en: 'LIGHT & MATERIAL', ko: '', d: 'One light source, two hero materials, and everything else keeps quiet.' },
        { en: 'DETAIL', ko: '', d: 'The prop, the shelf, the sign, the price. The last 10% that is actually 50%.' }
      ],
      aboutKicker: 'ABOUT — MATTERIA',
      aboutStatement: 'Good food, good rooms, and the occasional questionable chair.',
      aboutP1: 'MATTERIA is a personal notebook on places worth eating in and looking at — zoning, flow, light, material, and whatever stood out.',
      aboutP2: '',
      facts: [
        { t: 'EDITOR', d: 'Seungtaek Lee — Seoul.' },
        { t: 'LANGUAGES', d: 'Korean · English' }
      ],
      nlKicker: 'NEWSLETTER',
      nlTitle: 'Occasional notes when something new goes up.',
      nlDek: 'Email delivery is coming soon.',
      nlBtn: 'SUBSCRIBE',
      nlNote: 'Coming soon. Stored locally on this device for now.',
      nlOk: 'Saved locally on this device.',
      nlSaved: 'Already saved locally: ',
      nlErr: 'Please enter a valid email address.',
      footIndex: 'INDEX', footElse: 'ELSEWHERE', footContact: 'CONTACT',
      footInstagram: 'INSTAGRAM ↗', footNewsletter: 'NEWSLETTER',
      footContactNote: 'Coming soon',
      footPlaceholder: '',
      footNote: '',
      footLegal: '© 2026 MATTERIA SEOUL',
      back: '← INDEX',
      readerSample: '',
      byline: 'SEUNGTAEK LEE',
      checkTitle: 'MEMO',
      checkSub: '3 LINES',
      checkFoot: '■ yes · □ caveat',
      vmdNoteTitle: 'SPACE NOTE', vmdNoteSub: '',
      vmdKeys: [['zoning', '01 ZONING'], ['flow', '02 FLOW'], ['light', '03 LIGHT & MATERIAL'], ['detail', '04 DETAIL']],
      infoTitle: 'INFO', infoSub: '',
      infoRows: [['district', 'LOCATION'], ['station', 'GETTING THERE'], ['hours', 'DATE'], ['closed', 'CLOSED'], ['price', 'PRICE'], ['seats', 'VISIT'], ['booking', 'BOOKING'], ['english', 'ENGLISH']],
      galTitle: 'PHOTOS', galSub: '',
      nextLabel: 'NEXT',
      artDisclaimer: '',
      figCap: '',
      readArrow: 'Read →'
    }
  };

  var NAV = [
    { key: 'all', label: 'INDEX' },
    { key: 'taste', label: 'TASTE' },
    { key: 'space', label: 'SPACE' },
    { key: 'style', label: 'STYLE' },
    { key: 'notes', label: 'NOTES' },
    { key: 'about', label: 'ABOUT' }
  ];
  var SEC = ['all', 'taste', 'space', 'style', 'notes'];

  var state = { lang: 'ko', sec: 'all' };
  var view = { name: 'home', id: null };
  var pendingScroll = null;

  try {
    var savedLang = localStorage.getItem('matteria-b-lang');
    if (savedLang === 'ko' || savedLang === 'en') state.lang = savedLang;
  } catch (e) { /* storage unavailable — default KO */ }

  /* ---------------- HELPERS ---------------- */
  function L() { return state.lang; }
  function U() { return UI[state.lang]; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function findPost(id) { for (var i = 0; i < POSTS.length; i++) if (POSTS[i].id === id) return POSTS[i]; return null; }
  function secOf(p) { return p.sections[0]; }
  function countFor(sec) {
    if (sec === 'all') return POSTS.length;
    return POSTS.filter(function (p) { return p.sections.indexOf(sec) > -1; }).length;
  }
  function filtered() {
    if (state.sec === 'all') return POSTS;
    return POSTS.filter(function (p) { return p.sections.indexOf(state.sec) > -1; });
  }
  var MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  function fmtDate(iso) {
    var parts = iso.split('-');
    if (state.lang === 'ko') return parts[0] + '.' + parts[1] + '.' + parts[2];
    return parseInt(parts[2], 10) + ' ' + MONTHS[parseInt(parts[1], 10) - 1] + ' ' + parts[0];
  }

  /* ---------------- I18N STATIC SHELL ---------------- */
  function applyI18n() {
    var u = U();
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (typeof u[k] === 'string') el.textContent = u[k];
    });
  }
  function updateLangButtons() {
    document.querySelectorAll('[data-lang-btn]').forEach(function (b) {
      var on = b.getAttribute('data-lang-btn') === state.lang;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  /* ---------------- NAV + FOOTER ---------------- */
  function navActive(key) {
    if (view.name !== 'home') return false;
    if (key === 'about') return false;
    return state.sec === key;
  }
  function renderNav() {
    var html = NAV.map(function (n) {
      var on = navActive(n.key);
      return '<button type="button" class="nav-item' + (on ? ' on' : '') + '" data-nav="' + n.key + '"' +
        (on ? ' aria-current="true"' : '') + '>' + n.label + '</button>';
    }).join('');
    document.getElementById('mainnav-in').innerHTML = html;
  }
  function renderFooter() {
    var u = U();
    var navBtns = NAV.filter(function (n) { return n.key !== 'about'; }).map(function (n) {
      return '<button type="button" class="f-link" data-nav="' + n.key + '">' + n.label + '</button>';
    }).join('');
    var facts = u.facts.map(function (f) {
      return '<span>' + f.t + ' · ' + f.d + '</span>';
    }).join('<span class="dot">·</span>');
    document.getElementById('footer').innerHTML =
      '<div class="footer-in">' +
        '<div class="f-brand">' +
          '<a class="f-wm" href="#/">MATTERIA</a>' +
          '<div class="f-sub">맛테리아 · SEOUL · FIELD NOTES</div>' +
          '<p class="f-tag">' + u.tagline + '</p>' +
          '<div class="f-facts">' + facts + '</div>' +
        '</div>' +
        '<div class="f-cols">' +
          '<div class="f-col"><h4>' + u.footIndex + '</h4>' + navBtns + '<button type="button" class="f-link" data-nav="about">ABOUT</button></div>' +
          '<div class="f-col"><h4>' + u.footElse + '</h4><span class="f-link is-static">' + u.footInstagram + '</span><button type="button" class="f-link" data-nav="newsletter">' + u.footNewsletter + '</button></div>' +
          '<div class="f-col"><h4>' + u.footContact + '</h4><span class="f-link is-static">HELLO@MATTERIA.SEOUL</span><span class="f-static-note">' + u.footContactNote + '</span></div>' +
        '</div>' +
      '</div>' +
      '<div class="footer-bottom">' +
        '<p class="f-note">' + u.footNote + '</p>' +
        '<p class="f-legal">' + u.footLegal + '</p>' +
      '</div>';
  }

  /* ---------------- HOME VIEW ---------------- */
  function cardHtml(p) {
    var l = L(), u = U();
    return '<a class="card" href="#/p/' + p.id + '" data-card="' + p.id + '">' +
      '<div class="card-media"><img src="' + p.cover + '" alt=""></div>' +
      '<div class="card-top"><span><b>N° ' + p.n + '</b> — ' + secOf(p).toUpperCase() + ' · ' + p.type + '</span><span>' + p.district[l] + '</span></div>' +
      '<h3 class="card-title">' + p.title[l] + '</h3>' +
      '<p class="card-dek">' + p.dek[l] + '</p>' +
      '<div class="card-foot"><span>' + fmtDate(p.date) + ' · ' + p.read + ' ' + u.minRead + '</span><span class="go">' + u.readArrow + '</span></div>' +
    '</a>';
  }

  function renderHome() {
    var l = L(), u = U();
    var hero = POSTS[0];
    var chips = SEC.map(function (k) {
      var on = state.sec === k;
      return '<button type="button" class="chip' + (on ? ' on' : '') + '" data-nav="' + k + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
        k.toUpperCase() + '<sup>' + countFor(k) + '</sup></button>';
    }).join('');
    var list = filtered();
    var cards = list.length
      ? list.map(cardHtml).join('')
      : '<p class="empty">' + u.empty + '</p>';

    var layers = u.layers.map(function (ly, i) {
      return '<div class="layer">' +
        '<div class="l-top"><span class="l-num">' + pad(i + 1) + '</span>' + (ly.ko ? '<span class="l-ko">' + ly.ko + '</span>' : '') + '</div>' +
        '<h3>' + ly.en + '</h3><p>' + ly.d + '</p></div>';
    }).join('');

    var facts = u.facts.map(function (f) {
      return '<div><dt>' + f.t + '</dt><dd>' + f.d + '</dd></div>';
    }).join('');

    return '' +
    '<section class="hero" aria-label="Featured entry">' +
      '<figure class="hero-media">' +
        '<a class="media-link" href="#/p/' + hero.id + '" aria-label="' + hero.title[l] + '"><img src="' + hero.cover + '" alt=""></a>' +
      '</figure>' +
      '<div class="hero-copy">' +
        '<div class="kicker">ISSUE ' + DATA.issue + ' — ' + secOf(hero).toUpperCase() + ' · ' + hero.type + ' · ' + hero.district[l] + '</div>' +
        '<h1 class="hero-title"><a href="#/p/' + hero.id + '">' + hero.title[l] + '</a></h1>' +
        '<p class="hero-dek">' + hero.dek[l] + '</p>' +
        '<div class="hero-meta"><span>' + hero.venue[l] + '</span><span>' + fmtDate(hero.date) + '</span><span>' + hero.read + ' ' + u.minRead + '</span></div>' +
        '<a class="btn-line" href="#/p/' + hero.id + '">' + u.heroCta + ' <span aria-hidden="true">→</span></a>' +
      '</div>' +
    '</section>' +

    '<section class="index" id="index" aria-labelledby="index-h">' +
      '<div class="index-head">' +
        '<div class="index-head-l">' +
          '<span class="k-num">01</span>' +
          '<h2 id="index-h">INDEX</h2>' +
          '<span class="k-sub">' + u.indexKo + ' — ' + u.indexCount(list.length) + '</span>' +
        '</div>' +
        '<div class="chips" role="group" aria-label="Filter by section">' + chips + '</div>' +
      '</div>' +
      '<div class="grid">' + cards + '</div>' +
    '</section>' +

    '<section class="vmd-band" id="method" aria-labelledby="band-h">' +
      '<div class="band-in">' +
        '<div class="band-head">' +
          '<div><div class="kicker light">' + u.bandKicker + '</div><h2 id="band-h">' + u.bandTitle + '</h2></div>' +
          '<div class="band-side">' + u.bandSide + '</div>' +
        '</div>' +
        '<div class="layers">' + layers + '</div>' +
      '</div>' +
    '</section>' +

    '<section class="about" id="about" aria-labelledby="about-h">' +
      '<div class="about-in">' +
        '<div class="about-l">' +
          '<div class="kicker">' + u.aboutKicker + '</div>' +
          '<p class="about-statement" id="about-h">' + u.aboutStatement + '</p>' +
        '</div>' +
        '<div class="about-r">' +
          '<p>' + u.aboutP1 + '</p>' +
          '<p>' + u.aboutP2 + '</p>' +
          '<dl class="facts">' + facts + '</dl>' +
        '</div>' +
      '</div>' +
    '</section>' +

    '<section class="newsletter" id="newsletter" aria-labelledby="nl-h">' +
      '<div class="nl-in">' +
        '<div class="nl-copy">' +
          '<div class="kicker">' + u.nlKicker + '</div>' +
          '<h3 id="nl-h">' + u.nlTitle + '</h3>' +
          '<p>' + u.nlDek + '</p>' +
        '</div>' +
        '<form id="nl-form" novalidate>' +
          '<label for="nl-email">EMAIL</label>' +
          '<div class="nl-row"><input id="nl-email" type="email" autocomplete="email" placeholder="name@example.com"><button type="submit">' + u.nlBtn + '</button></div>' +
          '<p class="nl-note" id="nl-note" role="status">' + u.nlNote + '</p>' +
        '</form>' +
      '</div>' +
    '</section>';
  }

  /* ---------------- ARTICLE VIEW ---------------- */
  function renderArticle(p) {
    var l = L(), u = U();
    var idx = POSTS.indexOf(p);
    var next = POSTS[(idx + 1) % POSTS.length];

    var body = p.body[l];
    var secs = body.map(function (s, i) {
      var heading = s.h ? '<h2><span class="b-n">' + pad(i + 1) + '</span>' + s.h + '</h2>' : '';
      return '<section class="b-sec">' +
        heading +
        s.p.map(function (para) { return '<p>' + para + '</p>'; }).join('') +
      '</section>';
    });
    var quote = '<blockquote class="pull"><p>“' + p.quote[l] + '”</p></blockquote>';
    var bodyHtml = secs.slice(0, 2).join('') + quote + secs.slice(2).join('');

    var checkRows = p.check.map(function (c) {
      return '<li class="' + (c.on ? 'on' : '') + '"><span class="cb" aria-hidden="true"></span>' +
        '<span class="ck-k">' + c.k[l] + '</span><span class="ck-v">' + c.v[l] + '</span></li>';
    }).join('');

    var vmdRows = u.vmdKeys.map(function (kv) {
      return '<div><dt>' + kv[1] + '</dt><dd>' + p.vmd[l][kv[0]] + '</dd></div>';
    }).join('');

    var infoRows = u.infoRows.map(function (kv) {
      return '<div><dt>' + kv[1] + '</dt><dd>' + p.info[l][kv[0]] + '</dd></div>';
    }).join('');

    var gal = p.gallery.map(function (g) {
      return '<figure><img src="' + g.src + '" alt=""><figcaption>' + g.cap[l] + '</figcaption></figure>';
    }).join('');

    return '<article class="reader" id="reader">' +
      '<div class="reader-bar">' +
        '<a class="back" href="#/">' + u.back + '</a>' +
        '<span class="crumb">ISSUE ' + DATA.issue + ' / ' + secOf(p).toUpperCase() + ' — ' + p.type + ' / ' + p.district[l] + '</span>' +
        '<span class="crumb-r">' + u.readerSample + '</span>' +
      '</div>' +

      '<header class="art-head">' +
        '<div class="kicker">' + p.type + ' · ' + p.district[l] + ' · ISSUE ' + DATA.issue + ' · N° ' + p.n + '</div>' +
        '<div class="art-grid">' +
          '<div class="art-title-wrap">' +
            '<h1 class="art-title">' + p.title[l] + '</h1>' +
            '<p class="art-dek">' + p.dek[l] + '</p>' +
            '<div class="art-meta"><span>' + u.byline + '</span><span>' + fmtDate(p.date) + '</span><span>' + p.read + ' ' + u.minRead + '</span><span>' + p.venue[l] + '</span></div>' +
          '</div>' +
          '<aside class="vmd-check" aria-label="VMD check">' +
            '<div class="box-h"><span>' + u.checkTitle + '</span><span>' + u.checkSub + '</span></div>' +
            '<ul>' + checkRows + '</ul>' +
            '<p class="check-foot">' + u.checkFoot + '</p>' +
          '</aside>' +
        '</div>' +
      '</header>' +

      '<figure class="art-lead">' +
        '<img src="' + p.cover + '" alt="">' +
      '</figure>' +

      '<div class="art-cols">' +
        '<div class="art-body">' + bodyHtml + '</div>' +
        '<aside class="art-side">' +
          '<div class="side-box">' +
            '<div class="box-h"><span>' + u.vmdNoteTitle + '</span><span>' + u.vmdNoteSub + '</span></div>' +
            '<dl class="vmd-dl">' + vmdRows + '</dl>' +
          '</div>' +
          '<div class="side-box">' +
            '<div class="box-h"><span>' + u.infoTitle + '</span><span>' + u.infoSub + '</span></div>' +
            '<dl class="info-dl">' + infoRows + '</dl>' +
          '</div>' +
        '</aside>' +
      '</div>' +

      '<section class="art-gallery">' +
        '<div class="gal-head"><span class="kicker">' + u.galTitle + '</span><span class="k-sub">' + u.galSub + '</span></div>' +
        '<div class="gal-grid">' + gal + '</div>' +
      '</section>' +

      (POSTS.length > 1
        ? '<section class="art-next">' +
            '<div class="kicker">' + u.nextLabel + '</div>' +
            '<a class="next-card" href="#/p/' + next.id + '">' +
              '<div class="next-media"><img src="' + next.cover + '" alt=""></div>' +
              '<div class="next-copy"><span class="next-top">N° ' + next.n + ' — ' + secOf(next).toUpperCase() + ' · ' + next.type + ' · ' + next.district[l] + '</span>' +
              '<h3>' + next.title[l] + '</h3><p>' + next.dek[l] + '</p></div>' +
              '<span class="next-arrow" aria-hidden="true">→</span>' +
            '</a>' +
          '</section>'
        : '') +
    '</article>';
  }

  /* ---------------- RENDER + ROUTING ---------------- */
  function render() {
    var root = document.documentElement;
    root.lang = state.lang;
    root.setAttribute('data-lang', state.lang);
    document.title = U().docTitle;
    applyI18n();
    updateLangButtons();
    renderNav();
    renderFooter();
    var main = document.getElementById('main');
    if (view.name === 'article') {
      document.body.classList.add('is-reading');
      var p = findPost(view.id);
      main.innerHTML = p ? renderArticle(p) : '';
    } else {
      document.body.classList.remove('is-reading');
      main.innerHTML = renderHome();
    }
    bindNewsletter();
  }

  function scrollToTarget(target) {
    if (!target) return;
    var el = document.getElementById(target);
    if (!el) return;
    var nav = document.getElementById('mainnav');
    var offset = (nav ? nav.offsetHeight : 0) + 8;
    var y = el.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top: y < 0 ? 0 : y, behavior: 'auto' });
  }

  function onRoute() {
    var h = location.hash || '#/';
    var m = h.match(/^#\/p\/([A-Za-z0-9_-]+)/);
    var post = m ? findPost(m[1]) : null;
    if (post) {
      view = { name: 'article', id: post.id };
      render();
      window.scrollTo(0, 0);
    } else {
      view = { name: 'home', id: null };
      render();
      if (pendingScroll) {
        var target = pendingScroll;
        pendingScroll = null;
        window.scrollTo(0, 0);
        scrollToTarget(target);
      } else {
        window.scrollTo(0, 0);
      }
    }
  }

  function handleNav(key) {
    if (key === 'about' || key === 'newsletter') {
      if (view.name !== 'home') {
        pendingScroll = key;
        location.hash = '#/';
      } else {
        scrollToTarget(key);
      }
      return;
    }
    if (key === 'all') {
      // INDEX = back to the top of the index page, filter cleared
      state.sec = 'all';
      if (view.name !== 'home') {
        pendingScroll = null;
        if (location.hash === '#/' || location.hash === '') { onRoute(); window.scrollTo(0, 0); }
        else location.hash = '#/';
      } else {
        render();
        window.scrollTo(0, 0);
      }
      return;
    }
    // section filter: jump to the index grid with that section selected
    state.sec = key;
    if (view.name !== 'home') {
      pendingScroll = 'index';
      location.hash = '#/';
    } else {
      render();
      scrollToTarget('index');
    }
  }

  function setLang(lang) {
    if (lang !== 'ko' && lang !== 'en') return;
    if (state.lang === lang) return;
    state.lang = lang;
    try { localStorage.setItem('matteria-b-lang', lang); } catch (e) {}
    var y = window.scrollY;
    render();
    window.scrollTo(0, y);
  }

  /* ---------------- NEWSLETTER DEMO (localStorage only) ---------------- */
  function bindNewsletter() {
    var form = document.getElementById('nl-form');
    if (!form) return;
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var input = document.getElementById('nl-email');
      var note = document.getElementById('nl-note');
      var u = U();
      var val = (input.value || '').trim();
      var ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
      if (!ok) {
        note.textContent = u.nlErr;
        note.className = 'nl-note err';
        return;
      }
      try {
        localStorage.setItem('matteria-b-newsletter', val);
      } catch (e) {}
      note.textContent = u.nlOk + ' (' + val + ')';
      note.className = 'nl-note ok';
      input.value = '';
    });
  }

  /* ---------------- EVENTS ---------------- */
  document.addEventListener('click', function (e) {
    var lb = e.target.closest('[data-lang-btn]');
    if (lb) { setLang(lb.getAttribute('data-lang-btn')); return; }
    var nv = e.target.closest('[data-nav]');
    if (nv) { handleNav(nv.getAttribute('data-nav')); return; }
  });

  window.addEventListener('hashchange', onRoute);

  /* ---------------- INIT ---------------- */
  onRoute();
})();
