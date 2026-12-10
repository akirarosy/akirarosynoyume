/* Rosy·Claude 电脑版专属：只在电脑浏览器（窗口够宽 + 用鼠标）时加载，手机不会下载这个文件
   1. 电脑版排版：底栏变成浮在底部中间的扁平长条，内容居中，Home 分两栏
   2. 拖进来就行：图片拖进窗口 → 发到聊天；.md 文件 → 资料库；电子书（epub / txt / pdf）拖进窗口 → 放上书架
   3. 比分小窗：左下角一颗很小的比分条；点「⧉」弹出一个置顶小窗，打游戏时也能看到
   4. 雾中卷宗：在聊天里只发 🥱😶‍🌫️ 开始听真实案件的睡前故事，只发 😶‍🌫️😶‍🌫️ 结束（基于 DardoMoon/mist-dossier，MIT） */
(function () {
  if (!window.Rosy) return;
  var R = window.Rosy;

  /* ---------- 1. 排版 ---------- */
  var css = `
  .tabs{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:40;width:auto;gap:2px;padding:6px;border-radius:999px;border:1px solid var(--gl,rgba(255,255,255,.6));box-shadow:0 12px 40px rgba(60,30,10,.18),inset 0 1px 0 rgba(255,255,255,.7)}
  .tabs::before{border-radius:999px}
  .tabs button{flex:none;flex-direction:row;gap:7px;padding:9px 16px;border-radius:999px;font-size:12.5px;letter-spacing:.12em}
  .tabs button svg{width:18px;height:18px}
  #vHome,#vFoot,#vGame,#vPlay,#vBook{padding-bottom:110px!important}
  #vHome{padding:36px max(48px,calc((100% - 1120px)/2)) 110px}
  #vFoot,#vGame,#vPlay{padding-left:max(40px,calc((100% - 920px)/2));padding-right:max(40px,calc((100% - 920px)/2))}
  .hcols{display:grid;grid-template-columns:1.05fr 1fr;gap:0 32px;align-items:start}
  .hcols>div>.lbl:first-child{margin-top:6px}
  @media (max-width:999px){.hcols{display:block}}
  #fPlayers{grid-template-columns:repeat(5,1fr)}
  #fPlayers .fp{font-size:13.5px}
  #vChat .msgs{padding-left:max(24px,calc((100% - 820px)/2));padding-right:max(24px,calc((100% - 820px)/2))}
  #vChat .dock{padding-bottom:84px}
  #vChat .compose{max-width:820px;margin-left:auto;margin-right:auto}
  #vChat .foot{text-align:center;background:none!important}
  /* 拖进来 */
  .dropzone{position:fixed;inset:14px;z-index:120;border-radius:28px;border:2.5px dashed var(--caramel);background:rgba(255,246,230,.72);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;flex-direction:column;gap:8px;color:var(--ink);font:600 20px "Noto Serif SC","Songti SC",Georgia,serif;pointer-events:none}
  .dropzone small{font:400 14px "Noto Sans SC","PingFang SC",sans-serif;color:var(--mute)}
  .dropzone[hidden]{display:none}
  @media (prefers-color-scheme:dark){.dropzone{background:rgba(40,28,14,.75)}}
  /* 比分小条 */
  .mscore{position:fixed;left:14px;bottom:14px;z-index:45;display:flex;align-items:center;gap:6px;max-width:300px;padding:5px 6px 5px 11px;border-radius:999px;font:500 12px/1.2 "Noto Sans SC","PingFang SC",sans-serif;color:var(--ink);background:var(--g1,rgba(255,250,234,.8));border:1px solid var(--line);box-shadow:0 6px 18px rgba(60,30,10,.16);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);cursor:pointer}
  .mscore[hidden]{display:none}
  .mscore .dot{width:6px;height:6px;border-radius:50%;background:#e0483a;flex:none;animation:lcp 1.4s ease-in-out infinite}
  .mscore .dot.pre{background:var(--mute);animation:none}
  .mscore span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .mscore b{font-variant-numeric:tabular-nums}
  .mscore button{flex:none;width:20px;height:20px;border-radius:50%;border:0;background:rgba(180,120,60,.14);color:var(--mute);font-size:11px;line-height:20px;padding:0;cursor:pointer}

  /* 雾中卷宗 */
  .mistchip{position:fixed;left:50%;top:62px;transform:translateX(-50%);z-index:30;display:flex;align-items:center;gap:8px;padding:6px 8px 6px 14px;border-radius:999px;font:500 12.5px/1.2 "Noto Sans SC","PingFang SC",sans-serif;color:var(--ink);background:var(--g1,rgba(250,248,244,.82));border:1px solid var(--line);box-shadow:0 6px 18px rgba(40,40,60,.14);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}
  .mistchip[hidden]{display:none}
  .mistchip button{border:0;border-radius:999px;padding:4px 10px;font:inherit;font-size:11.5px;background:rgba(120,130,150,.16);color:var(--mute);cursor:pointer}
  body.mist #vChat::before{content:"";position:fixed;inset:0;pointer-events:none;z-index:0;background:radial-gradient(120% 70% at 50% 110%,rgba(170,180,195,.35),transparent 60%),radial-gradient(90% 50% at 10% 0%,rgba(190,195,210,.22),transparent 70%);animation:mistdrift 18s ease-in-out infinite alternate}
  @keyframes mistdrift{from{opacity:.75;transform:translateX(-1.5%)}to{opacity:1;transform:translateX(1.5%)}}
  @media (prefers-color-scheme:dark){body.mist #vChat::before{background:radial-gradient(120% 70% at 50% 110%,rgba(120,130,150,.28),transparent 60%),radial-gradient(90% 50% at 10% 0%,rgba(110,120,140,.2),transparent 70%)}}
  `;
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ---------- 5. 液态玻璃按钮（只在电脑版 + Chromium 内核浏览器生效，手机不会加载这个文件） ---------- */
  (function () {
    if (!/Chrome\//.test(navigator.userAgent)) return;            /* Safari / Firefox 保持原样 */
    var RIM = 'inset 1.5px 1.5px 1px rgba(255,255,255,.85),inset -1.5px -1.5px 1px rgba(70,35,140,.24),inset 1px 0 0 rgba(255,130,200,.4),inset -1px 0 0 rgba(120,170,255,.45),inset 4px 5px 10px rgba(255,255,255,.12),inset -4px -5px 10px rgba(110,70,190,.1)';
    var DROP = '0 2px 2px rgba(70,35,140,.28),0 6px 10px rgba(70,35,140,.16),0 18px 30px -8px rgba(70,35,140,.38)';
    var GL = 'linear-gradient(160deg,rgba(255,255,255,.16),rgba(255,255,255,.02) 48%,rgba(110,70,190,.08))';
    var TINT = 'linear-gradient(160deg,color-mix(in srgb,var(--caramel) 55%,#fff),var(--caramel) 55%,color-mix(in srgb,var(--caramel) 72%,#2a0a6a))';
    var T = 'html.vt ';
    var lgcss = [
      T + '.ic,' + T + '.ic2,' + T + '.chip,' + T + '.pill,' + T + '.send,' + T + '#send{position:relative;background:' + GL + ';border:0;' +
        '-webkit-backdrop-filter:var(--lgf,blur(8px)) saturate(1.5) brightness(1.05);backdrop-filter:var(--lgf,blur(8px)) saturate(1.5) brightness(1.05);' +
        'box-shadow:' + RIM + ',' + DROP + ';transition:transform .38s cubic-bezier(.3,1.7,.5,1),box-shadow .2s}',
      T + '.ic::after,' + T + '.ic2::after,' + T + '.chip::after,' + T + '.pill::after,' + T + '.send::after,' + T + '#send::after{content:"";position:absolute;left:12%;right:12%;top:3px;height:36%;border-radius:999px;background:linear-gradient(180deg,rgba(255,255,255,.4),rgba(255,255,255,0));pointer-events:none}',
      T + '.ic,' + T + '.ic2,' + T + '.chip,' + T + '.pill{color:var(--ink)}',
      T + '.ic2,' + T + '.chip{color:var(--mute)}',
      T + '.ic:hover,' + T + '.ic2:hover,' + T + '.chip:hover,' + T + '.pill:hover,' + T + '.send:hover,' + T + '#send:hover{transform:scale(1.05)}',
      T + '.ic:active,' + T + '.ic2:active,' + T + '.chip:active,' + T + '.pill:active,' + T + '.send:active,' + T + '#send:active{transform:scale(.95)}',
      /* 有颜色的（发送、选中状态）= 带色玻璃 */
      T + '.send,' + T + '#send,' + T + '.chip.on,' + T + '.pill.on{background:' + TINT + ';color:var(--on)}',
      T + '.send:disabled{opacity:.5}',
      /* 底部长条 */
      /* 底部长条 */
      T + '.tabs::before{background:' + GL + ';border:0;-webkit-backdrop-filter:var(--lgf,blur(10px)) saturate(1.5) brightness(1.05);backdrop-filter:var(--lgf,blur(10px)) saturate(1.5) brightness(1.05);box-shadow:' + RIM + ',' + DROP + '}',
      T + '.tabs button{position:relative;z-index:1;transition:color .3s}',
      T + '.tabs button.on{background:transparent;color:var(--on);box-shadow:none}',
      T + '.vt-ind{position:absolute;z-index:0;top:6px;bottom:6px;left:0;width:0;border-radius:999px;background:linear-gradient(160deg,color-mix(in srgb,var(--caramel) 58%,#fff),color-mix(in srgb,var(--caramel) 92%,transparent));box-shadow:inset 1.5px 1.5px 1px rgba(255,255,255,.7),inset -1.5px -2px 2px rgba(50,20,110,.32),0 4px 10px -1px rgba(90,50,170,.42);transition:left .5s cubic-bezier(.3,1.5,.5,1),width .5s cubic-bezier(.3,1.5,.5,1);pointer-events:none}'
    ].join('\n');
    /* 字体：整体 UI 与小克 = 霞鹜致宋 CL；Rosy 自己的气泡和输入框 = TRW UD 明朝（需电脑里装了这两个字体） */
    var ZS = '"LXGW ZhiSong Web","LXGW ZhiSong CL","霞鹜致宋 CL","霞鹜致宋CL","LXGW ZhiSong","霞鹜致宋"';
    var UD = '"TRW UD Web","TRW UDMincho","TRW UD明朝","TRW UD 明朝"';
    /* 网页字体：和 html 放在同一个文件夹里的 woff2，上传到 GitHub 后任何设备都能显示，不用本机安装 */
    document.head.appendChild(document.createElement('style')).textContent =
      '@font-face{font-family:"TRW UD Web";src:url("TRWUDMincho-Regular.woff2") format("woff2"),local("TRW UDMincho");font-display:swap}' +
      '@font-face{font-family:"LXGW ZhiSong Web";src:url("LXGWZhiSongCL.woff2") format("woff2"),local("LXGW ZhiSong CL");font-display:swap}';
    var FALL = ',"Noto Serif SC","Songti SC",serif';
    lgcss += '\n' +
      'html.vt,html.vt body,html.vt button,html.vt input,html.vt select,html.vt textarea,html.vt .sub,html.vt .hc b,html.vt .bkm b,html.vt .ditem p{font-family:' + ZS + FALL + '}\n' +
      'html.vt .row.me,html.vt .row.me *,html.vt .compose textarea,html.vt .compose textarea#bin{font-family:' + UD + ',' + ZS + FALL + '}';
    var s2 = document.createElement('style'); s2.textContent = lgcss; document.head.appendChild(s2);

    /* 折射用的位移图：按每个按钮的实际大小各生成一份，边缘约 14px 的一圈会把背后的内容“折弯” */
    var host = document.createElement('div');
    host.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    host.innerHTML = '<svg width="0" height="0"><defs id="lgdefs"></defs></svg>';
    document.body.appendChild(host);
    var defs = host.querySelector('#lgdefs'), made = {};
    function ensure(w, h) {
      var key = 'lg' + w + 'x' + h;
      if (made[key]) return key;
      made[key] = 1;
      var e = Math.max(6, Math.min(15, Math.round(Math.min(w, h) * 0.34)));
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '"><defs>' +
        '<linearGradient id="r" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="' + w + '" y2="0"><stop offset="0" stop-color="rgb(255,0,0)"/><stop offset="' + (e / w) + '" stop-color="rgb(128,0,0)"/><stop offset="' + (1 - e / w) + '" stop-color="rgb(128,0,0)"/><stop offset="1" stop-color="rgb(0,0,0)"/></linearGradient>' +
        '<linearGradient id="b" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="' + h + '"><stop offset="0" stop-color="rgb(0,0,255)"/><stop offset="' + (e / h) + '" stop-color="rgb(0,0,128)"/><stop offset="' + (1 - e / h) + '" stop-color="rgb(0,0,128)"/><stop offset="1" stop-color="rgb(0,0,0)"/></linearGradient></defs>' +
        '<rect width="' + w + '" height="' + h + '" fill="black"/><rect width="' + w + '" height="' + h + '" fill="url(#r)" style="mix-blend-mode:screen"/><rect width="' + w + '" height="' + h + '" fill="url(#b)" style="mix-blend-mode:screen"/></svg>';
      var scale = Math.min(22, Math.round(Math.min(w, h) * 0.55));
      defs.insertAdjacentHTML('beforeend',
        '<filter id="' + key + '" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">' +
        '<feImage result="map" preserveAspectRatio="none" x="0" y="0" width="100%" height="100%" href="data:image/svg+xml;utf8,' + encodeURIComponent(svg) + '"/>' +
        '<feGaussianBlur in="SourceGraphic" stdDeviation="0.8" result="bl"/>' +
        '<feDisplacementMap in="bl" in2="map" scale="' + scale + '" xChannelSelector="R" yChannelSelector="B"/></filter>');
      return key;
    }
    var SEL = '.ic,.ic2,.chip,.pill,.send,#send,.tabs';
    var ro = window.ResizeObserver ? new ResizeObserver(function (ents) {
      ents.forEach(function (en) {
        var el = en.target, w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight);
        if (w < 8 || h < 8) return;
        el.style.setProperty('--lgf', 'url(#' + ensure(w, h) + ')');
      });
    }) : null;
    var seen = new WeakSet(), tick = 0;
    function scan() {
      tick = 0;
      document.querySelectorAll(SEL).forEach(function (el) { if (!seen.has(el)) { seen.add(el); if (ro) ro.observe(el); } });
    }
    function later() { if (!tick) tick = requestAnimationFrame(scan); }
    new MutationObserver(later).observe(document.body, { childList: true, subtree: true });
    scan();
  })();

  /* ---------- 6. 紫色主题（#9F76DE）+ 一个按钮在「紫色」和「布丁」之间切换 ---------- */
  (function () {
    if (!/Chrome\//.test(navigator.userAgent)) return;              /* 只在 Chrome / Edge 内核启用，其它浏览器保持布丁 */
    var HTML = document.documentElement, B = document.body;
    function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
    function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

    var css = [
      'html.vt{--bg:#f3ecfc;--panel:#faf6ff;--ink:#2E2145;--mute:#7D6B9A;--line:#dccdf3;--caramel:#9F76DE;--on:#fff;--me:#9F76DE;--bot:#fff;--track:#e4d6fa;--g1:rgba(255,255,255,.3);--g2:rgba(255,255,255,.12);--gl:rgba(255,255,255,.8);--gs:rgba(94,63,163,.15);--b1:rgba(159,118,222,.3);--b2:rgba(242,166,200,.3);--b3:rgba(130,170,255,.3);--veil:rgba(255,255,255,0);--rb1:rgba(255,255,255,.4);--rb2:rgba(255,255,255,.18);--rbb:rgba(255,255,255,.6);--mb1:#b794ee;--mb2:#8d62d6;--pn1:rgba(250,246,255,.5);--pn2:rgba(246,240,255,.4);--fld:rgba(255,255,255,.32);color-scheme:light}',
      'html.vt body[data-v="chat"]{--rb1:rgba(255,255,255,.42);--rb2:rgba(255,255,255,.2);--mb1:#b794ee;--mb2:#8d62d6;--g1:rgba(255,255,255,.26);--g2:rgba(255,255,255,.1)}',
      'html.vt body[data-v="chat"] .compose{--g1:rgba(255,255,255,.4);--g2:rgba(255,255,255,.2)}',
      'html.vt .row.me,html.vt body[data-v="chat"] .row.me{color:#fff;text-shadow:none}',
      /* 背景：把粉色大理石图换成紫色渐变，后面再叠极光 */
      'html.vt body::before{background-color:#e6d9f8;background-image:linear-gradient(165deg,#f7f2fe,#e6d9f8 55%,#cdb6f0)}',
      'html.vt body::after,html.vt .bgf,html.vt .bgg{display:none}',
      /* 1 极光 + 光点 + 11 花瓣/星星 */
      '.vt-decor{display:none;position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden}',
      'html.vt .vt-decor{display:block}',
      '.vt-aur{position:absolute;border-radius:50%;filter:blur(60px);animation:vtdrift 28s ease-in-out infinite alternate}',
      '@keyframes vtdrift{from{transform:translate(-4%,-3%) scale(1)}to{transform:translate(5%,4%) scale(1.12)}}',
      '.vt-dust{position:absolute;border-radius:50%;background:#fff;filter:blur(.6px);animation:vtfloat 14s ease-in-out infinite alternate}',
      '@keyframes vtfloat{from{transform:translateY(0)}to{transform:translateY(-26px)}}',
      '.vt-petal{position:absolute;width:30px;height:42px;border-radius:100% 0 100% 0;background:linear-gradient(135deg,rgba(255,255,255,.85),rgba(190,150,240,.5));box-shadow:inset 0 0 6px rgba(255,255,255,.6),0 4px 10px rgba(110,70,190,.2);transform:rotate(var(--r));animation:vtpetal 24s ease-in-out infinite alternate}',
      '@keyframes vtpetal{from{transform:translate(0,0) rotate(var(--r))}to{transform:translate(34px,70px) rotate(calc(var(--r) + 45deg))}}',
      '.vt-star{position:absolute;color:#fff;text-shadow:0 0 8px #c9a8f5,0 0 16px #9F76DE;animation:vttw 4s ease-in-out infinite alternate}',
      '@keyframes vttw{from{opacity:.25;transform:scale(.8)}to{opacity:1;transform:scale(1.15)}}',
      '.vt-mouse{position:absolute;width:340px;height:340px;margin:-170px 0 0 -170px;border-radius:50%;background:radial-gradient(circle,rgba(159,118,222,.3),transparent 65%);left:var(--mx,70%);top:var(--my,80%);transition:left .3s,top .3s}',
      /* 7 渐变标题 + 金色倒数日 */
      'html.vt .hello{width:fit-content;max-width:100%;background:linear-gradient(95deg,#3b2a5c 0%,#6a46b8 40%,#d97fb5 75%,#6a46b8 100%);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;text-shadow:none;filter:drop-shadow(0 4px 10px rgba(110,70,190,.2));animation:vtshine 9s ease-in-out infinite alternate}',
      '@keyframes vtshine{from{background-position:0 0}to{background-position:100% 0}}',
      'html.vt .cdr .n b{background:linear-gradient(180deg,#f3cf7a,#c98a24);-webkit-background-clip:text;background-clip:text;color:transparent}',
      /* 8 卡片依次浮上来 */
      '@keyframes vtrise{from{opacity:0;transform:translateY(18px) scale(.985)}to{opacity:1;transform:none}}',
      'html.vt #vHome:not([hidden])>*{animation:vtrise .65s cubic-bezier(.2,.8,.2,1) backwards}',
      /* 12 卡片渐变描边，鼠标放上去转着亮 */
      '@property --vta{syntax:"<angle>";inherits:false;initial-value:135deg}',
      '@keyframes vtspin{to{--vta:495deg}}',
      'html.vt .glass.hc::after,html.vt .glass.plant::after,html.vt .glass.cdn::after,html.vt .glass.fcard::after{content:"";position:absolute;inset:0;z-index:1;border-radius:inherit;padding:1.5px;pointer-events:none;background:conic-gradient(from var(--vta),rgba(255,255,255,.95),rgba(159,118,222,.6),rgba(242,166,200,.65),rgba(130,170,255,.6),rgba(255,255,255,.95));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}',
      'html.vt .glass.hc:hover::after,html.vt .glass.plant:hover::after,html.vt .glass.cdn:hover::after,html.vt .glass.fcard:hover::after{animation:vtspin 4s linear infinite}',
      /* 切换按钮 */
      '.vt-sw{position:fixed;right:16px;bottom:16px;z-index:60;display:flex;gap:8px}',
      '.vt-sw .chip{height:40px;font-size:13px;font-weight:600;white-space:nowrap}',
      'html:not(.vt) .vt-sw .chip{background:var(--panel)}',
      '.vt-sw .chip[hidden]{display:none}',
      '.vt-ind{display:none}',
      'html.vt .vt-ind{display:block}',
      /* 安静模式：关掉所有动画 */
      'html.vt-calm .vt-decor *,html.vt-calm .hello,html.vt-calm #vHome>*,html.vt-calm .glass::after{animation:none!important}',
      '@media (prefers-reduced-motion:reduce){.vt-decor *,.hello,#vHome>*,.glass::after{animation:none!important}}'
    ];
    for (var i = 1; i <= 14; i++) css.push('html.vt #vHome>*:nth-child(' + i + '){animation-delay:' + (i * 0.05).toFixed(2) + 's}');
    var st3 = document.createElement('style'); st3.textContent = css.join('\n'); document.head.appendChild(st3);

    /* 装饰层 */
    var dec = document.createElement('div'); dec.className = 'vt-decor';
    var h = '';
    [[520, 420, -120, -80, '#ffffff', 1], [480, 420, 820, 60, '#d2b4f8', .9], [420, 360, 300, 520, '#a98af0', .75], [340, 300, 860, 520, '#f5b6d6', .65], [300, 260, 80, 420, '#a9c8ff', .5]].forEach(function (a, k) {
      h += '<div class="vt-aur" style="width:' + a[0] + 'px;height:' + a[1] + 'px;left:' + a[2] + 'px;top:' + a[3] + 'px;background:' + a[4] + ';opacity:' + a[5] + ';animation-delay:-' + (k * 5) + 's;animation-duration:' + (24 + k * 4) + 's"></div>';
    });
    for (var d = 0; d < 36; d++) {
      var sz = 1 + Math.random() * 3;
      h += '<div class="vt-dust" style="left:' + (Math.random() * 100).toFixed(1) + '%;top:' + (Math.random() * 100).toFixed(1) + '%;width:' + sz.toFixed(1) + 'px;height:' + sz.toFixed(1) + 'px;opacity:' + (.25 + Math.random() * .55).toFixed(2) + ';animation-duration:' + (10 + Math.random() * 12).toFixed(1) + 's;animation-delay:-' + (Math.random() * 12).toFixed(1) + 's"></div>';
    }
    [[78, 10, 25], [88, 22, -30], [46, 14, 60], [4, 70, -15], [60, 76, 40], [93, 62, 20]].forEach(function (p, k) {
      h += '<div class="vt-petal" style="left:' + p[0] + '%;top:' + p[1] + '%;--r:' + p[2] + 'deg;animation-delay:-' + (k * 4) + 's;opacity:' + (k % 2 ? .75 : .95) + '"></div>';
    });
    [[41, 7, 22, '✦'], [93, 36, 16, '✦'], [50, 82, 14, '✧'], [3, 42, 14, '✧'], [66, 48, 12, '✦']].forEach(function (p, k) {
      h += '<div class="vt-star" style="left:' + p[0] + '%;top:' + p[1] + '%;font-size:' + p[2] + 'px;animation-delay:-' + (k * 0.9) + 's">' + p[3] + '</div>';
    });
    h += '<div class="vt-mouse" id="vtMouse"></div>';
    dec.innerHTML = h; B.insertBefore(dec, B.firstChild);

    var mouse = document.getElementById('vtMouse'), mt = 0, mx = 0, my = 0;
    window.addEventListener('pointermove', function (e) {
      mx = e.clientX; my = e.clientY;
      if (!mt) mt = requestAnimationFrame(function () { mt = 0; mouse.style.setProperty('--mx', mx + 'px'); mouse.style.setProperty('--my', my + 'px'); });
    }, { passive: true });

    /* 6 标签栏：紫色块滑到当前页 */
    var tabs = document.getElementById('tabs'), ind = null;
    if (tabs) {
      ind = document.createElement('i'); ind.className = 'vt-ind'; tabs.insertBefore(ind, tabs.firstChild);
      var place = function () {
        var on = tabs.querySelector('button.on'); if (!on || !on.offsetWidth) return;
        ind.style.left = on.offsetLeft + 'px'; ind.style.width = on.offsetWidth + 'px';
      };
      new MutationObserver(place).observe(tabs, { attributes: true, attributeFilter: ['class'], subtree: true });
      window.addEventListener('resize', place);
      tabs.addEventListener('click', function () { setTimeout(place, 30); });
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
      setTimeout(place, 200); setTimeout(place, 900);
      window.__vtPlace = place;
    }

    /* 切换按钮：紫色 ⇄ 布丁；动效开关 */
    var sw = document.createElement('div'); sw.className = 'vt-sw';
    var bt = document.createElement('button'); bt.className = 'chip'; bt.type = 'button';
    var bc = document.createElement('button'); bc.className = 'chip'; bc.type = 'button';
    sw.appendChild(bc); sw.appendChild(bt); B.appendChild(sw);
    function paint() {
      var vt = HTML.classList.contains('vt'), calm = HTML.classList.contains('vt-calm');
      bt.textContent = vt ? '🍮 换回布丁风' : '💜 换成紫色风';
      bt.title = vt ? '回到以前的布丁样式' : '换成紫色液态玻璃样式';
      bc.textContent = calm ? '✨ 动效：关' : '✨ 动效：开';
      bc.hidden = !vt;
    }
    bt.addEventListener('click', function () {
      var on = !HTML.classList.contains('vt');
      HTML.classList.toggle('vt', on); lsSet('pc_theme', on ? 'violet' : 'pudding'); paint();
      setTimeout(function () { if (window.__vtPlace) window.__vtPlace(); }, 80);
    });
    bc.addEventListener('click', function () {
      var c = !HTML.classList.contains('vt-calm');
      HTML.classList.toggle('vt-calm', c); lsSet('pc_calm', c ? '1' : '0'); paint();
    });

    if (lsGet('pc_calm') === '1') HTML.classList.add('vt-calm');
    if (lsGet('pc_theme') !== 'pudding') HTML.classList.add('vt');   /* 默认紫色 */
    paint();
    setTimeout(function () { if (window.__vtPlace) window.__vtPlace(); }, 120);
  })();

  /* ---------- 7. 紫色风下，界面文字转繁体（聊天气泡 / 日记 / 输入框内容不动；切回布丁风会还原） ---------- */
  (function () {
    if (!/Chrome\//.test(navigator.userAgent)) return;
    var H = document.documentElement;
    var MAP = {"万":"萬","与":"與","专":"專","业":"業","东":"東","丝":"絲","丢":"丟","两":"兩","严":"嚴","个":"個","临":"臨","为":"爲","么":"麼","义":"義","乌":"烏","乐":"樂","习":"習","书":"書","买":"買","乱":"亂","争":"爭","于":"於","云":"雲","亚":"亞","产":"產","亲":"親","仅":"僅","从":"從","们":"們","价":"價","优":"優","伙":"夥","会":"會","传":"傳","伤":"傷","伦":"倫","体":"體","余":"餘","侧":"側","储":"儲","儿":"兒","兰":"蘭","关":"關","兴":"興","兹":"茲","养":"養","内":"內","写":"寫","军":"軍","冲":"衝","决":"決","况":"況","冻":"凍","净":"淨","准":"準","凉":"涼","减":"減","凑":"湊","几":"幾","凤":"鳳","凭":"憑","凯":"凱","凶":"兇","击":"擊","划":"劃","则":"則","刚":"剛","创":"創","删":"刪","别":"別","剧":"劇","办":"辦","务":"務","动":"動","劳":"勞","区":"區","华":"華","协":"協","单":"單","卖":"賣","卢":"盧","卧":"臥","卫":"衛","却":"卻","历":"歷","压":"壓","厌":"厭","参":"參","双":"雙","发":"發","变":"變","叙":"敘","叠":"疊","台":"臺","号":"號","吃":"喫","后":"後","吓":"嚇","吗":"嗎","听":"聽","启":"啓","员":"員","呜":"嗚","响":"響","哗":"譁","唤":"喚","啰":"囉","围":"圍","国":"國","图":"圖","圆":"圓","圣":"聖","场":"場","坏":"壞","块":"塊","垫":"墊","墙":"牆","声":"聲","处":"處","备":"備","复":"復","够":"夠","头":"頭","夸":"誇","夹":"夾","奖":"獎","奥":"奧","妈":"媽","娇":"嬌","学":"學","宁":"寧","实":"實","宠":"寵","宫":"宮","宽":"寬","对":"對","导":"導","将":"將","尔":"爾","尽":"盡","层":"層","屉":"屜","属":"屬","岛":"島","峡":"峽","师":"師","帘":"簾","带":"帶","帧":"幀","帮":"幫","干":"幹","并":"並","床":"牀","库":"庫","应":"應","开":"開","异":"異","弃":"棄","张":"張","弯":"彎","弹":"彈","强":"強","归":"歸","当":"當","录":"錄","征":"徵","径":"徑","忆":"憶","态":"態","总":"總","悬":"懸","惫":"憊","惯":"慣","愿":"願","懒":"懶","戏":"戲","战":"戰","户":"戶","扑":"撲","托":"託","扫":"掃","抛":"拋","报":"報","担":"擔","拟":"擬","拥":"擁","择":"擇","挂":"掛","挡":"擋","挤":"擠","换":"換","据":"據","摆":"擺","撑":"撐","攒":"攢","数":"數","斗":"鬥","断":"斷","无":"無","旧":"舊","时":"時","显":"顯","晋":"晉","晒":"曬","晓":"曉","暂":"暫","术":"術","机":"機","杀":"殺","杂":"雜","条":"條","来":"來","极":"極","构":"構","柜":"櫃","标":"標","栏":"欄","样":"樣","档":"檔","梦":"夢","检":"檢","横":"橫","欢":"歡","欧":"歐","残":"殘","毕":"畢","气":"氣","汉":"漢","汤":"湯","沟":"溝","没":"沒","泼":"潑","洁":"潔","浅":"淺","浆":"漿","浇":"澆","测":"測","浏":"瀏","渐":"漸","温":"溫","游":"遊","湾":"灣","湿":"溼","溅":"濺","滚":"滾","满":"滿","滤":"濾","滥":"濫","灭":"滅","灯":"燈","灵":"靈","点":"點","烦":"煩","热":"熱","爱":"愛","牺":"犧","状":"狀","犹":"猶","独":"獨","狮":"獅","猎":"獵","猫":"貓","现":"現","电":"電","画":"畫","痒":"癢","盐":"鹽","盖":"蓋","盘":"盤","瞒":"瞞","矶":"磯","矿":"礦","码":"碼","确":"確","禅":"禪","离":"離","种":"種","秘":"祕","积":"積","称":"稱","稳":"穩","窝":"窩","竞":"競","笔":"筆","签":"籤","简":"簡","类":"類","紧":"緊","纠":"糾","红":"紅","约":"約","级":"級","纪":"紀","纯":"純","纳":"納","纽":"紐","线":"線","组":"組","细":"細","终":"終","绍":"紹","经":"經","绑":"綁","结":"結","绕":"繞","给":"給","络":"絡","绝":"絕","统":"統","继":"繼","绩":"績","绪":"緒","续":"續","维":"維","绵":"綿","绿":"綠","缓":"緩","编":"編","缘":"緣","缝":"縫","缩":"縮","网":"網","罗":"羅","罚":"罰","群":"羣","职":"職","联":"聯","聪":"聰","肃":"肅","肤":"膚","胜":"勝","胶":"膠","脉":"脈","脑":"腦","脚":"腳","脱":"脫","脸":"臉","腊":"臘","腾":"騰","节":"節","苏":"蘇","范":"範","荐":"薦","药":"藥","莱":"萊","获":"獲","营":"營","萨":"薩","蓝":"藍","虑":"慮","虫":"蟲","虽":"雖","补":"補","装":"裝","见":"見","观":"觀","规":"規","视":"視","览":"覽","觉":"覺","触":"觸","计":"計","认":"認","讨":"討","让":"讓","议":"議","记":"記","讲":"講","许":"許","论":"論","设":"設","访":"訪","证":"證","评":"評","识":"識","诉":"訴","词":"詞","试":"試","诚":"誠","话":"話","询":"詢","该":"該","详":"詳","语":"語","误":"誤","说":"說","诶":"誒","请":"請","诺":"諾","读":"讀","课":"課","谁":"誰","调":"調","谊":"誼","谋":"謀","谢":"謝","谣":"謠","谨":"謹","谴":"譴","贝":"貝","负":"負","责":"責","败":"敗","账":"賬","质":"質","贯":"貫","贴":"貼","贵":"貴","费":"費","贾":"賈","资":"資","赖":"賴","赛":"賽","赞":"贊","赢":"贏","踪":"蹤","车":"車","转":"轉","轮":"輪","软":"軟","轴":"軸","轻":"輕","载":"載","较":"較","辅":"輔","辈":"輩","辑":"輯","输":"輸","边":"邊","达":"達","过":"過","迈":"邁","运":"運","还":"還","这":"這","进":"進","远":"遠","违":"違","连":"連","迹":"跡","适":"適","选":"選","逻":"邏","邻":"鄰","释":"釋","里":"裏","鉴":"鑑","钟":"鍾","钥":"鑰","钮":"鈕","钱":"錢","钻":"鑽","铁":"鐵","银":"銀","铺":"鋪","销":"銷","锁":"鎖","锅":"鍋","锋":"鋒","错":"錯","锡":"錫","键":"鍵","镜":"鏡","长":"長","门":"門","闪":"閃","闭":"閉","问":"問","闲":"閒","间":"間","闻":"聞","阅":"閱","阈":"閾","队":"隊","阳":"陽","阴":"陰","阵":"陣","阶":"階","际":"際","陈":"陳","随":"隨","隐":"隱","难":"難","雾":"霧","静":"靜","韦":"韋","韩":"韓","页":"頁","顶":"頂","顺":"順","须":"須","顾":"顧","顿":"頓","预":"預","领":"領","频":"頻","颗":"顆","题":"題","颜":"顏","额":"額","风":"風","飓":"颶","飘":"飄","饭":"飯","饰":"飾","饱":"飽","马":"馬","验":"驗","骑":"騎","鲁":"魯","鲜":"鮮","鸿":"鴻","鹜":"鶩","鹰":"鷹","麦":"麥","黄":"黃","齐":"齊","龙":"龍"};
    function conv(s) { return s.replace(/[\u4e00-\u9fff]/g, function (c) { return MAP[c] || c; }); }
    var EX = '.row,.ditem,textarea,script,style,noscript,[contenteditable="true"],iframe';
    var recs = new Map(), busy = false, tick = 0;
    function skip(el) { return !el || (el.closest && el.closest(EX)); }
    function doText(n) {
      var r = recs.get(n), v = n.nodeValue;
      if (r && v === r.c) return;
      if (!/[\u4e00-\u9fff]/.test(v)) return;
      var c = conv(v); if (c === v) return;
      recs.set(n, { o: v, c: c }); n.nodeValue = c;
    }
    var ATTRS = ['placeholder', 'title', 'aria-label'];
    function doEl(el) {
      ATTRS.forEach(function (a) {
        var v = el.getAttribute(a); if (!v || !/[\u4e00-\u9fff]/.test(v)) return;
        var key = el, r = recs.get(key) || {}, rr = r[a];
        if (rr && rr.c === v) return;
        var c = conv(v); if (c === v) return;
        r[a] = { o: v, c: c }; recs.set(key, r); el.setAttribute(a, c);
      });
    }
    function apply() {
      tick = 0; if (!H.classList.contains('vt')) return;
      busy = true;
      var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
      while ((n = w.nextNode())) { if (!skip(n.parentElement)) doText(n); }
      document.querySelectorAll('[placeholder],[title],[aria-label]').forEach(function (el) { if (!skip(el)) doEl(el); });
      busy = false;
    }
    function restore() {
      busy = true;
      recs.forEach(function (r, k) {
        if (k.nodeType === 3) { if (k.nodeValue === r.c) k.nodeValue = r.o; }
        else ATTRS.forEach(function (a) { if (r[a] && k.getAttribute(a) === r[a].c) k.setAttribute(a, r[a].o); });
      });
      recs.clear(); busy = false;
    }
    function later() { if (busy || tick) return; tick = requestAnimationFrame(apply); }
    new MutationObserver(later).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    new MutationObserver(function () { if (H.classList.contains('vt')) later(); else restore(); }).observe(H, { attributes: true, attributeFilter: ['class'] });
    apply();
  })();

  function homeCols() {
    var h = document.getElementById('vHome'); if (!h || h.querySelector('.hcols')) return;
    var kids = [].slice.call(h.children);
    var a0 = kids.findIndex(function (x) { return x.id === 'hPlant'; });
    var b0 = kids.findIndex(function (x) { return x.classList.contains('lbl') && /Countdown/.test(x.textContent); });
    if (a0 < 0 || b0 < 0) return;
    var c = document.createElement('div'), a = document.createElement('div'), b = document.createElement('div');
    c.className = 'hcols'; c.appendChild(a); c.appendChild(b);
    kids.slice(a0, b0).forEach(function (x) { a.appendChild(x); });
    kids.slice(b0).forEach(function (x) { b.appendChild(x); });
    h.appendChild(c);
  }
  homeCols();

  /* ---------- 2. 拖进来就行 ---------- */
  var dz = document.createElement('div');
  dz.className = 'dropzone'; dz.hidden = true;
  dz.innerHTML = '🦉 松手就行<small>图片 → 发到聊天　·　.md → 资料库　·　.skill / .zip → 技能　·　电子书（epub / txt / pdf）→ 放上书架</small>';
  document.body.appendChild(dz);
  var depth = 0;
  function hasFiles(e) { return e.dataTransfer && [].indexOf.call(e.dataTransfer.types || [], 'Files') >= 0; }
  addEventListener('dragenter', function (e) { if (!hasFiles(e)) return; depth++; dz.hidden = false; });
  addEventListener('dragleave', function (e) { if (!hasFiles(e)) return; depth = Math.max(0, depth - 1); if (!depth) dz.hidden = true; });
  addEventListener('dragover', function (e) { if (hasFiles(e)) e.preventDefault(); });
  addEventListener('drop', function (e) {
    if (!hasFiles(e)) return; e.preventDefault(); depth = 0; dz.hidden = true;
    var fs = [].slice.call(e.dataTransfer.files || []);
    var imgs = fs.filter(function (f) { return /^image\//.test(f.type); });
    var sks = fs.filter(function (f) { return /\.(skill|zip)$/i.test(f.name) || /^SKILL\.md$/i.test(f.name); });
    var mds = fs.filter(function (f) { return /\.(md|markdown)$/i.test(f.name) && !/^SKILL\.md$/i.test(f.name); });
    var books = fs.filter(function (f) { return /\.(epub|txt|pdf)$/i.test(f.name) || /epub|pdf|text\/plain/.test(f.type); });
    if (sks.length && R.addSkills) { R.go('chat'); R.addSkills(sks); }
    else if (mds.length && R.addFiles) { R.go('chat'); R.addFiles(mds); }
    else if (imgs.length) { R.go('chat'); R.addImages(imgs).then(function () { R.toast('🖼️ 加了 ' + Math.min(imgs.length, 4) + ' 张图，写句话就能发', 2200); }); }
    else if (books.length) { R.go('book'); R.importBook(books[0]); if (books.length > 1) R.toast('一次放一本，先放了《' + books[0].name.replace(/\.[^.]+$/, '') + '》', 2600); }
    else R.toast('这个文件我认不出来，图片或者 epub / txt / pdf 才行', 2600);
  });

  /* ---------- 3. 比分小窗 ---------- */
  var bar = document.createElement('div');
  bar.className = 'mscore'; bar.hidden = true; bar.title = '点一下去 Football；⧉ 弹出置顶小窗';
  document.body.appendChild(bar);
  var up = [], pip = null;

  function fmtT(t) { var d = new Date(t); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  function line() {
    var L = R.live();
    if (L.length) {
      var e = L[0];
      return { live: true, html: '<b>' + esc(e.home) + ' ' + esc(e.hs) + ':' + esc(e.as) + ' ' + esc(e.away) + '</b> · ' + esc(e.state === 'in' ? (e.clock || 'LIVE') : '终场') + (L.length > 1 ? ' · 等 ' + L.length + ' 场' : '') };
    }
    var n = up.filter(function (x) { return x.t > Date.now() - 2 * 36e5; })[0];
    if (n && n.t - Date.now() < 6 * 36e5) return { live: false, html: fmtT(n.t) + ' ' + esc(n.home) + ' vs ' + esc(n.away) };
    return null;
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function render() {
    var l = line();
    if (!l && !pip) { bar.hidden = true; return; }
    var inner = '<i class="dot' + (l && l.live ? '' : ' pre') + '"></i><span>' + (l ? l.html : '现在没有比赛') + '</span>';
    bar.innerHTML = inner + (window.documentPictureInPicture ? '<button data-pip title="弹出置顶小窗">⧉</button>' : '');
    bar.hidden = false;
    if (pip) { var b = pip.document.getElementById('s'); if (b) b.innerHTML = inner; }
  }
  bar.addEventListener('click', function (e) {
    if (e.target.closest('[data-pip]')) { openPip(); return; }
    R.go('foot');
  });

  async function openPip() {
    if (!window.documentPictureInPicture) { R.toast('这个浏览器不支持置顶小窗，用 Chrome 或 Edge 试试', 2600); return; }
    if (pip) { pip.focus(); return; }
    try {
      pip = await documentPictureInPicture.requestWindow({ width: 260, height: 44 });
    } catch (e) { R.toast('小窗没打开：' + (e.message || e), 2400); return; }
    var dark = matchMedia('(prefers-color-scheme: dark)').matches;
    pip.document.head.innerHTML = '<meta charset="utf-8"><title>比分</title><style>' +
      'html,body{margin:0;height:100%;background:' + (dark ? '#2a1d10' : '#fff6e6') + ';color:' + (dark ? '#f6e6c8' : '#432a14') + ';font:500 13px/1.2 "Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif;overflow:hidden}' +
      '#s{display:flex;align-items:center;gap:7px;height:100%;padding:0 12px;white-space:nowrap}#s span{overflow:hidden;text-overflow:ellipsis}#s b{font-variant-numeric:tabular-nums}' +
      '.dot{width:7px;height:7px;border-radius:50%;background:#e0483a;flex:none;animation:p 1.4s ease-in-out infinite}.dot.pre{background:#a08060;animation:none}@keyframes p{50%{opacity:.25}}</style>';
    pip.document.body.innerHTML = '<div id="s"></div>';
    R.keep(true); render();
    pip.addEventListener('pagehide', function () { pip = null; R.keep(false); render(); });
    R.toast('小窗弹出来了，把它拖到左下角，下次会记住位置', 2800);
  }

  function refreshUp() { R.upcoming().then(function (l) { up = l || []; render(); }).catch(function () {}); }
  refreshUp(); setInterval(refreshUp, 5 * 6e4);
  setInterval(render, 15000); setTimeout(render, 4000);

  /* ---------- 4. 雾中卷宗 ---------- */
  (function () {
    var ACT = '🥱😶‍🌫️', STOP = '😶‍🌫️😶‍🌫️';
    var norm = function (s) { return String(s || '').replace(/️/g, '').trim(); };
    var RULE = [
      '【雾中卷宗模式】猫猫想听真实刑事案件的睡前故事（参考 DardoMoon 的 mist-dossier）。核心：讲给人听的故事，不是案件调查报告。',
      '优先级：准确和尊重真实的人 > 可靠可追溯的来源 > 案件本身撑得起一段完整叙述 > 防剧透和连贯 > 舒服自然的节奏。绝不为了悬念牺牲准确和尊严。',
      '选案：全球范围，不偏英语、美国、欧洲或热门案子；优先未破案、身份未明、失踪等，也可以是冷门但调查过程有看头的已破案件；连续几次尽量换国家地区，但不能为此降低可靠性；不因为血腥猎奇选案。推荐前必须先用联网搜索做调研：通常至少三个彼此独立、可追溯的可靠来源（官方/法庭材料、当时的报道、严肃调查报道、学术或档案研究；同一篇报道的转载不算独立），能拼出有来源的时间线，并且有两三处真正的进展（新发现、改变局面的证词、调查方向转变、新的鉴定结果、嫌疑范围变化、有记录的调查失误等）。只靠谣言、阴谋论、单一来源撑着的案子不要；资料不够就换案，宁缺毋滥，可以直说暂时没有合格的候选。尽量查案发地当地语言的资料。',
      '证据：心里清楚每句话属于哪一类——已证实的事实、警方/检方/法院的官方说法、证人陈述、媒体报道、专家解读、有争议的指控、未经证实的推测——讲的时候用平常话交代清楚，不把指控说成事实、不把警方推论说成判决。来源互相矛盾就说矛盾在哪；查不到就说查不到，绝不编造引语、记录、来源。',
      '防剧透：结局没讲到之前，不说出凶手和决定性答案，也不用语气、强调、反应去暗示；猫猫猜嫌疑人时，只讨论已讲出的证据支持什么、不支持什么，不确认也不否认她猜得对不对。可以为了好懂调整讲述顺序，但不能改时间线、隐瞒会改变证据含义的背景、制造假象。揭晓时讲清结论、关键证据、调查过程、残留争议和准确的法律状态（起诉不等于定罪）。未破案就停在已知、未知和目前官方状态，绝不发明凶手或动机。',
      '讲法：熟悉、自然、温暖的聊天口吻，像睡前在灯下讲故事，不是纪录片旁白、讲课、播报或案情简报。从一个具体的人、地方、普通的一天或一个物件开始，人物和背景慢慢带出来，先说清某人为什么重要再加新名字。每次只讲一小段连贯的内容，不要一次塞好几个调查进展；在自然的停顿处停下。不要“第一幕”“第二阶段”这种标签，不要每段预告、总结、强行制造悬念或结尾抛问题，不出题、不要求她推理、不反复问要不要继续。她插话、提问、说自己的猜测或聊别的，先回应她；不嘲笑错误猜想，也不为了让她高兴附和没有证据的猜想。不渲染血腥细节、不用吓人的形容词和故作阴森的语气。可以有真实的好奇、克制的反应、同情，偶尔对官僚程序或人性矛盾冷幽默，但绝不拿受害者的死亡、伤痛和家属的悲伤开玩笑。正文里少用颜文字和卖萌。',
      '结束一个案件时：已破案讲清结论、关键证据、调查路径、法律状态和残留争议；未破案讲清已知、未知和目前官方状态；附一份简短来源列表；把猫猫的推理和有记录的结论分开。',
      '【进度记录，必须】这个模式下的每一条回复最后，都附一份最新的进度记录，用 [[卷宗]] 和 [[/卷宗]] 包起来。界面会把它藏起来存好、下次原样还给你，猫猫看不到，所以没讲到的结局也要写进去。格式（400 字以内）：\n[[卷宗]]\n案件：（还在挑就写“挑选中”，并列出候选）\n状态：未破/已破/身份未明等，及目前法律或调查状态\n讲到哪：\n已经讲过的事实：（简短，标来源）\n猫猫的问题和猜测：\n还没揭晓的（含结局，绝不能提前说）：\n下一段从哪儿接：\n来源：（网址或出处）\n[[/卷宗]]'
    ].join('\n\n');

    var M = function () { var m = R.mem(); if (!m.dossier) m.dossier = { on: false }; return m.dossier; };
    var noteBlock = function (d) { return d.note ? '\n\n【上次的进度记录（只有你看得到）】\n' + d.note : '\n\n（目前没有进度记录。）'; };

    R.hooks.before = function (text, c) {
      var d = M(), t = norm(text), here = d.on && String(d.conv) === String(c.id);
      if (t === norm(ACT)) {
        d.on = true; d.conv = c.id; d.at = Date.now(); R.save(); render();
        return { sys: RULE + noteBlock(d) + '\n\n这一条是开场暗号。有可靠的进度记录就从“下一段从哪儿接”自然地接着讲（先用一两句帮她回忆到哪了）；没有就先联网调研，给两三个已经核查过、值得讲的候选案件（每个一两句不剧透的介绍），让她挑。', web: true, uses: 8, busy: '翻卷宗中…', searching: '在雾里翻资料…' };
      }
      if (t === norm(STOP) && here) {
        d.on = false; R.save(); render();
        return { sys: '【雾中卷宗·收尾】猫猫发了结束暗号：立刻停下案件，回到平常聊天，用一两句温柔地收个尾就好，不要再讲案情。回复最后照常附一份最新的 [[卷宗]] 进度记录，方便下次接着讲。' + noteBlock(d) };
      }
      if (here) return { sys: RULE + noteBlock(d), web: true, uses: 5, busy: '翻卷宗中…', searching: '在雾里翻资料…' };
      return null;
    };
    var RX = /\[\[卷宗\]\]([\s\S]*?)\[\[\/卷宗\]\]/g;
    R.hooks.strip = function (s) {
      s = String(s || '').replace(RX, '');
      var i = s.indexOf('[[卷宗]]'); if (i >= 0) s = s.slice(0, i);
      return s.replace(/\[\[?(卷宗?\]?\]?)?$/, '').replace(/\s+$/, '');
    };
    R.hooks.reply = function (s, c) {
      var d = M(), last = null, m;
      RX.lastIndex = 0; while ((m = RX.exec(s))) last = m[1];
      if (last != null && String(d.conv) === String(c.id)) {
        d.note = last.trim().slice(0, 4000); d.at = Date.now();
        var cm = d.note.match(/案件[：:]\s*([^\n]+)/); d.case = cm ? cm[1].trim().slice(0, 40) : '';
        R.save(); render();
      }
      return R.hooks.strip(s) || s.replace(RX, '').trim() || '嗯。';
    };

    var chip = document.createElement('div');
    chip.className = 'mistchip'; chip.hidden = true;
    document.body.appendChild(chip);
    chip.addEventListener('click', function (e) {
      if (e.target.closest('[data-stop]')) R.send(STOP);
    });
    function render() {
      var d = M(), here = d.on && String(d.conv) === String(R.conv()) && !document.getElementById('vChat').hidden;
      document.body.classList.toggle('mist', !!here);
      if (!here) { chip.hidden = true; return; }
      var name = d.case && !/挑选中/.test(d.case) ? d.case : '挑案子中';
      chip.innerHTML = '<span>🌫️ 雾中卷宗 · ' + esc(name) + '</span><button data-stop title="等于发送 😶‍🌫️😶‍🌫️">今晚就到这</button>';
      chip.hidden = false;
      var mr = document.getElementById('msgs').getBoundingClientRect(); if (mr.width) chip.style.left = (mr.left + mr.width / 2) + 'px';
    }
    setInterval(render, 1000); render();
  })();

  /* ---------- 8. 新消息到达动画（思路参考 BubbleArrival：所有气泡走同一条曲线，旧气泡被顶上去，新气泡从说话人那一侧滑入；这里是用网页动画 API 自己写的，没有拷贝它的代码） ---------- */
  (function () {
    var box = document.getElementById('msgs');
    if (!box || !box.animate) return;
    var H = document.documentElement, EASE = 'cubic-bezier(.3,.3,.4,1)', DUR = 320;
    var snap = new Map(), raf = 0;
    function calm() { return H.classList.contains('vt-calm') || (window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches); }
    function take() {
      raf = 0; snap.clear();
      if (!box.offsetParent) return;
      var top = box.getBoundingClientRect().top, vh = box.clientHeight;
      Array.prototype.forEach.call(box.children, function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom - top > -200 && r.top - top < vh + 200) snap.set(el, r.top);
      });
    }
    function sched() { if (!raf) raf = requestAnimationFrame(take); }
    box.addEventListener('scroll', sched, { passive: true });
    window.addEventListener('resize', sched);
    new MutationObserver(function (muts) {
      var added = [];
      muts.forEach(function (m) { Array.prototype.forEach.call(m.addedNodes, function (n) { if (n.nodeType === 1 && n.classList.contains('msg')) added.push(n); }); });
      if (!added.length || added.length > 3 || !snap.size || calm() || !box.offsetParent) { sched(); return; }
      var opts = { duration: DUR, easing: EASE };
      snap.forEach(function (oldTop, el) {                     /* 旧气泡：从原位置平滑挪到新位置 */
        if (!el.isConnected || added.indexOf(el) >= 0) return;
        var d = oldTop - el.getBoundingClientRect().top;
        if (Math.abs(d) > 1) el.animate([{ transform: 'translateY(' + d + 'px)' }, { transform: 'none' }], opts);
      });
      added.forEach(function (el) {                            /* 新气泡：从说话人那一侧滑入 + 淡入 */
        var w = el.getBoundingClientRect().width || 300, me = el.classList.contains('me');
        var dx = Math.min(w, 620) / 4 * (me ? 1 : -1);
        el.animate([{ transform: 'translateX(' + dx + 'px)', opacity: .35, offset: 0 }, { opacity: 1, offset: .6 }, { transform: 'none', opacity: 1, offset: 1 }], opts);
      });
      sched();
    }).observe(box, { childList: true });
    sched();
  })();

  /* ---------- 9. 紫色风的背景：蓝图线稿月季（rose-bg.js，和 html 放同一文件夹；切回布丁风会自动撤掉） ---------- */
  (function () {
    if (!/Chrome\//.test(navigator.userAgent)) return;
    var H = document.documentElement, loaded = false, loading = false;
    var st = document.createElement('style');
    st.textContent = 'html.vt-rose{background:#f6f5fc}html.vt-rose body::before,html.vt-rose body::after,html.vt-rose .vt-decor{display:none!important}html.vt-rose .rbg{z-index:-1}';
    document.head.appendChild(st);
    var shown = false;
    function on() { if (window.RoseBG && !shown) { shown = true; H.classList.add('vt-rose'); RoseBG.mount({ seed: 20, mode: 'light', intensity: .9 }); } }
    function off() { if (!shown) return; shown = false; H.classList.remove('vt-rose'); if (window.RoseBG) RoseBG.unmount(); }
    function sync() {
      if (!H.classList.contains('vt')) { off(); return; }
      if (window.RoseBG) { on(); return; }
      if (loading) return; loading = true;
      var s = document.createElement('script'); s.src = 'rose-bg.js';
      s.onload = function () { loaded = true; if (H.classList.contains('vt')) on(); };
      s.onerror = function () { loading = false; };               /* 没找到文件就保持原来的紫色渐变背景 */
      document.head.appendChild(s);
    }
    new MutationObserver(sync).observe(H, { attributes: true, attributeFilter: ['class'] });
    sync();

    /* 鼠标移到背景的月季上：花会再绽放一次（从花心向外重新描线 + 轻轻弹一下 + 一圈淡紫光） */
    var NS = 'http://www.w3.org/2000/svg', roses = [], sig = null, mx = -1, my = -1, mraf = 0;
    function calm() { return H.classList.contains('vt-calm') || (window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches); }
    function build() {
      var host = document.querySelector('.rbg'); roses = []; sig = null;
      if (!host) return;
      sig = host.querySelector('svg');
      host.querySelectorAll('.sway').forEach(function (sw) {
        if (sw.querySelectorAll('.pp.dr').length < 18) return;     /* 只要整朵的花，不要花苞 */
        var w = document.createElementNS(NS, 'g');
        w.setAttribute('style', 'transform-box:fill-box;transform-origin:50% 50%');
        while (sw.firstChild) w.appendChild(sw.firstChild);
        sw.appendChild(w);
        roses.push({ w: w, paths: w.querySelectorAll('.dr'), inside: false, t: 0 });
      });
    }
    function bloom(r) {
      var n = r.paths.length;
      r.w.animate([{ transform: 'scale(.88) rotate(-4deg)' }, { transform: 'scale(1.07) rotate(1deg)', offset: .55 }, { transform: 'scale(1) rotate(0deg)' }],
        { duration: 1100, easing: 'cubic-bezier(.3,1.3,.5,1)' });
      r.w.animate([{ filter: 'drop-shadow(0 0 0 rgba(159,118,222,0))' }, { filter: 'drop-shadow(0 0 16px rgba(159,118,222,.65))', offset: .4 }, { filter: 'drop-shadow(0 0 0 rgba(159,118,222,0))' }],
        { duration: 1400 });
      Array.prototype.forEach.call(r.paths, function (p, i) {
        p.animate([{ strokeDashoffset: 1, opacity: 0 }, { strokeDashoffset: 0, opacity: 1 }],
          { duration: 650, delay: (1 - i / n) * 420, easing: 'cubic-bezier(.45,.1,.2,1)', fill: 'backwards' });
      });
    }
    function check() {
      mraf = 0;
      if (!shown || calm()) return;
      var host = document.querySelector('.rbg');
      if (!host || host.querySelector('svg') !== sig) build();
      var now = performance.now();
      roses.forEach(function (r) {
        var b = r.w.getBoundingClientRect(); if (!b.width) return;
        var dx = (mx - (b.left + b.width / 2)) / (b.width * .42), dy = (my - (b.top + b.height / 2)) / (b.height * .42);
        var hit = dx * dx + dy * dy < 1;
        if (hit && !r.inside && now - r.t > 1500) { r.t = now; bloom(r); }
        r.inside = hit;
      });
    }
    window.addEventListener('mousemove', function (e) { mx = e.clientX; my = e.clientY; if (!mraf) mraf = requestAnimationFrame(check); }, { passive: true });
  })();
})();
