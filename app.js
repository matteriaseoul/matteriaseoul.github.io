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
      docTitle: '맛테리아 · MATTERIA SEOUL — Design B / High-End Monochrome (프로토타입)',
      protoTag: '디자인 프로토타입 · 샘플 콘텐츠만 포함',
      uAbout: '소개', uNewsletter: '뉴스레터', uInstagram: '인스타그램 ↗',
      tagline: '맛과 인테리어를 기록한다. 가끔 허리가 좀 아픈 의자도.',
      minRead: '분 읽기',
      heroCta: '전문 읽기',
      indexKo: '최근 기록',
      indexCount: function (n) { return n + '편 · 모두 가상 샘플'; },
      empty: '이 섹션에는 아직 글이 없습니다. (샘플은 총 6편뿐)',
      bandKicker: 'VMD NOTE — METHOD',
      bandTitle: '모든 공간은<br>네 겹으로 읽는다.',
      bandSide: 'THE FRAME IS SERIOUS · THE NOTES ARE NOT · 01—04',
      layers: [
        { en: 'ZONING', ko: '조닝', d: '눈이 처음 닿는 곳. 보통 거기 뭔가 팔려고 놓았다.' },
        { en: 'FLOW', ko: '동선', d: '몸이 끌려가는 길. 내가 고른 길이 아니라.' },
        { en: 'LIGHT & MATERIAL', ko: '빛과 소재', d: '광원 하나, 주역 재료 둘, 나머지는 조용히.' },
        { en: 'DETAIL', ko: '디테일', d: '소품, 선반, 사인, 가격. 마지막 10%처럼 보이는 진짜 50%.' }
      ],
      aboutKicker: 'ABOUT — 맛테리아',
      aboutStatement: '서울의 방을 VMD의 눈으로 읽는다. 예쁜 건 예쁘다고, 불편한 건 불편하다고.',
      aboutP1: '맛테리아는 서울의 레스토랑·카페·매장을 조닝, 동선, 빛, 소재, 디테일의 순서로 읽는 에디토리얼이다. 칭찬은 아끼지 않되, 불편한 의자는 불편하다고 쓴다. 대체로 정중한 말투로.',
      aboutP2: '이 페이지의 모든 장소·가격·영업시간·후기는 레이아웃과 톤을 검증하려고 쓴 가상 샘플이다. 실제로 여기 적힌 식당에 가서 팔운동을 한 사람은 아직 없다.',
      facts: [
        { t: 'EDITOR', d: '이승택 — 서울. 패션·리테일 공간과 인테리어 디자인.' },
        { t: 'LANGUAGES', d: '한국어 · English (KO / EN)' },
        { t: 'STATUS', d: '프로토타입 v1.0 · 2026-12-27 · 디자인 샘플' },
        { t: 'NOTES', d: '가칭 — 도메인·계정·상표 미확정' }
      ],
      nlKicker: 'NEWSLETTER — VISUAL DEMO ONLY',
      nlTitle: '주 1회, 편지 한 통. 불편한 의자 소식도 함께.',
      nlDek: '실제 사이트에서는 이메일 도구와 연결됩니다. 이 프로토타입에서는 이 브라우저에만 저장되며 어디로도 전송되지 않습니다.',
      nlBtn: '구독하기',
      nlNote: 'DEMO · 저장은 이 기기에만 됩니다. 실제 발송 없음.',
      nlOk: '이 기기에 저장했습니다 (시연용). 어디로도 전송되지 않았습니다.',
      nlSaved: '이 기기에 이미 저장됨 (시연용): ',
      nlErr: '시연용 폼을 테스트하려면 올바른 이메일 주소를 입력하세요.',
      footIndex: 'INDEX', footElse: 'ELSEWHERE', footContact: 'CONTACT',
      footInstagram: '인스타그램 ↗', footNewsletter: '뉴스레터',
      footContactNote: '플레이스홀더 — 실제 연락처 아님',
      footPlaceholder: 'PLACEHOLDER',
      footNote: '디자인 확인용 가상 샘플 — 이 사이트의 모든 장소·가격·영업시간·후기는 레이아웃과 톤을 검증하려고 쓴 창작 내용이며 실제 매장 리뷰가 아닙니다. 사진 또한 레이아웃 미리보기용 이미지입니다.',
      footLegal: '© 2026 맛테리아 MATTERIA SEOUL — 가칭 · 디자인 프로토타입. 도메인·계정·상표 미확정.',
      back: '← INDEX',
      readerSample: 'DESIGN SAMPLE — 가상 장소',
      byline: 'BY 이승택 · SEUNGTAEK LEE',
      checkTitle: 'VMD CHECK',
      checkSub: '3줄 평 · 고정 포맷',
      checkFoot: '■ 마음에 든 점 · □ 아쉬운 점',
      vmdNoteTitle: 'VMD NOTE', vmdNoteSub: '공간 해부 · 샘플',
      vmdKeys: [['zoning', '01 ZONING'], ['flow', '02 FLOW'], ['light', '03 LIGHT & MATERIAL'], ['detail', '04 DETAIL']],
      infoTitle: 'PRACTICAL INFO', infoSub: '모든 값은 샘플',
      infoRows: [['district', '지역'], ['station', '가까운 역'], ['hours', '영업시간'], ['closed', '휴무'], ['price', '가격대'], ['seats', '좌석'], ['booking', '예약'], ['english', '영어 메뉴']],
      galTitle: 'GALLERY', galSub: '샘플 사진 · 가상 장소',
      nextLabel: 'NEXT ENTRY — 다음 기록',
      artDisclaimer: '이 글은 디자인 확인용 가상 샘플입니다. 장소·가격·영업시간·후기는 모두 창작이며 실제 업체와 무관합니다.',
      figCap: '레이아웃 확인용 샘플 이미지.',
      readArrow: '읽기 →'
    },
    en: {
      docTitle: 'MATTERIA SEOUL — Design B / High-End Monochrome (Prototype)',
      protoTag: 'DESIGN PROTOTYPE · SAMPLE CONTENT ONLY',
      uAbout: 'ABOUT', uNewsletter: 'NEWSLETTER', uInstagram: 'INSTAGRAM ↗',
      tagline: 'Taste & Interior. Occasionally questionable chairs.',
      minRead: 'MIN READ',
      heroCta: 'READ THE NOTE',
      indexKo: 'RECENT ENTRIES',
      indexCount: function (n) { return n + (n === 1 ? ' ENTRY' : ' ENTRIES') + ' · ALL SAMPLE'; },
      empty: 'Nothing in this section yet. (There are only six samples.)',
      bandKicker: 'VMD NOTE — METHOD',
      bandTitle: 'Every room gets read in four layers.',
      bandSide: 'THE FRAME IS SERIOUS · THE NOTES ARE NOT · 01—04',
      layers: [
        { en: 'ZONING', ko: '', d: 'Where the eye lands first. Usually because someone put something there to sell you.' },
        { en: 'FLOW', ko: '', d: 'The path your body is pulled along. Not the one you would have chosen.' },
        { en: 'LIGHT & MATERIAL', ko: '', d: 'One light source, two hero materials, and everything else keeps quiet.' },
        { en: 'DETAIL', ko: '', d: 'The prop, the shelf, the sign, the price. The last 10% that is actually 50%.' }
      ],
      aboutKicker: 'ABOUT — MATTERIA',
      aboutStatement: 'We read Seoul’s rooms the way a visual merchandiser does. Beautiful is beautiful. Uncomfortable is also mentioned.',
      aboutP1: 'MATTERIA reads Seoul’s restaurants, cafés and shops in the order a VMD does: zoning, flow, light and material, detail. Praise where it is due, and an honest word about the chair. Usually in a polite tone of voice.',
      aboutP2: 'Every venue, price, hour and verdict on this page is sample copy written to test layout and tone. Nobody has actually been to these restaurants and come home with tired arms.',
      facts: [
        { t: 'EDITOR', d: 'Seungtaek Lee — Seoul. Fashion, retail space and interior design.' },
        { t: 'LANGUAGES', d: 'Korean · English (KO / EN toggle)' },
        { t: 'STATUS', d: 'Prototype v1.0 · 2026-12-27 · Design sample' },
        { t: 'NOTES', d: 'Working title — no domain, account or trademark claimed' }
      ],
      nlKicker: 'NEWSLETTER — VISUAL DEMO ONLY',
      nlTitle: 'One letter a week, including notes on uncomfortable chairs.',
      nlDek: 'In the live site this form connects to an email tool. In this prototype the address is stored in this browser only and is sent nowhere.',
      nlBtn: 'SUBSCRIBE',
      nlNote: 'DEMO · stored on this device only. Nothing is sent.',
      nlOk: 'Saved on this device (demo only). Nothing was sent.',
      nlSaved: 'Already saved on this device (demo): ',
      nlErr: 'Enter a valid email address to test the form.',
      footIndex: 'INDEX', footElse: 'ELSEWHERE', footContact: 'CONTACT',
      footInstagram: 'INSTAGRAM ↗', footNewsletter: 'NEWSLETTER',
      footContactNote: 'Placeholder — not a real contact',
      footPlaceholder: 'PLACEHOLDER',
      footNote: 'Design sample only — every venue, price, hour and verdict on this site is fictional copy written to test layout and tone. Photographs are sample images for layout preview.',
      footLegal: '© 2026 MATTERIA SEOUL — working title · design prototype. No domain, account or trademark claimed.',
      back: '← INDEX',
      readerSample: 'DESIGN SAMPLE — FICTIONAL VENUE',
      byline: 'BY SEUNGTAEK LEE · 이승택',
      checkTitle: 'VMD CHECK',
      checkSub: 'THE THREE-LINE VERDICT',
      checkFoot: '■ endorsed · □ caveat',
      vmdNoteTitle: 'VMD NOTE', vmdNoteSub: 'SPATIAL READ · SAMPLE',
      vmdKeys: [['zoning', '01 ZONING'], ['flow', '02 FLOW'], ['light', '03 LIGHT & MATERIAL'], ['detail', '04 DETAIL']],
      infoTitle: 'PRACTICAL INFO', infoSub: 'ALL VALUES ARE SAMPLE',
      infoRows: [['district', 'DISTRICT'], ['station', 'NEAREST STATION'], ['hours', 'HOURS'], ['closed', 'CLOSED'], ['price', 'PRICE BAND'], ['seats', 'SEATS'], ['booking', 'BOOKING'], ['english', 'ENGLISH MENU']],
      galTitle: 'GALLERY', galSub: 'SAMPLE PHOTOGRAPHS · FICTIONAL VENUE',
      nextLabel: 'NEXT ENTRY',
      artDisclaimer: 'Design sample only. The venue, prices and hours are fictional and unrelated to any real business.',
      figCap: 'Sample image for layout review.',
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
        '<figcaption><span>FIG. 01</span> ' + u.figCap + '</figcaption>' +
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
      return '<section class="b-sec">' +
        '<h2><span class="b-n">' + pad(i + 1) + '</span>' + s.h + '</h2>' +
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

    var gal = p.gallery.map(function (g, i) {
      return '<figure><img src="' + g.src + '" alt=""><figcaption><span>FIG. ' + pad(i + 2) + '</span> ' + g.cap[l] + '</figcaption></figure>';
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
        '<figcaption><span>FIG. 01</span> ' + u.figCap + '</figcaption>' +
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

      '<section class="art-next">' +
        '<div class="kicker">' + u.nextLabel + '</div>' +
        '<a class="next-card" href="#/p/' + next.id + '">' +
          '<div class="next-media"><img src="' + next.cover + '" alt=""></div>' +
          '<div class="next-copy"><span class="next-top">N° ' + next.n + ' — ' + secOf(next).toUpperCase() + ' · ' + next.type + ' · ' + next.district[l] + '</span>' +
          '<h3>' + next.title[l] + '</h3><p>' + next.dek[l] + '</p></div>' +
          '<span class="next-arrow" aria-hidden="true">→</span>' +
        '</a>' +
      '</section>' +

      '<p class="art-disclaimer">' + u.artDisclaimer + '</p>' +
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
