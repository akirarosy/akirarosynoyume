/*! rose-bg.js — 蓝图线稿 × 紫色月季 背景
 *
 * 一个纯代码生成的 SVG 背景层：浅色图纸底 + 细网格 + 紫色线稿月季（花头 / 花苞 / 带刺的枝 / 复叶），
 * 以及金色标注线、字母编号、圆环刻度、点阵文字、像素马赛克等"制图"装饰。
 * 不依赖任何图片，随窗口尺寸重新排布；跟随系统深浅色；尊重「减少动态效果」。
 *
 * 用法
 *   <script src="rose-bg.js" data-auto></script>     自动挂载，并按 localStorage.pc_bgstyle 决定开关（默认开）
 *   RoseBG.mount({seed:7, intensity:1})              手动挂载
 *   RoseBG.set('rose' | 'photo')                     切换（会记住）
 *   RoseBG.pref()                                    读取当前偏好
 */
(function (global) {
  'use strict';

  /* ───────────────────────── 样式 ───────────────────────── */
  var CSS = [
    '.rbg{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden;',
    '--rb-paper:#f8f7fd;--rb-line:#5f43d6;--rb-line2:#9a88ec;--rb-gold:#b8955a;--rb-lite:rgba(160,138,240,.30);',
    '--rb-ink:#17122f;--rb-mos:rgba(95,67,214,.11);--rb-veil:rgba(248,247,253,.62);--rb-int:1;',
    '--rb-h2:#b44ac9;--rb-h2b:#d69ae3;--rb-l2:rgba(214,130,226,.32);--rb-h3:#4657db;--rb-h3b:#8d99ee;--rb-l3:rgba(110,140,245,.30);--rb-h4:#8a479f;--rb-h4b:#bf8fd2;--rb-l4:rgba(176,100,190,.30);',
    '--rb-b1:rgba(150,120,240,.17);--rb-b2:rgba(222,140,232,.17);--rb-b3:rgba(110,140,245,.16);--rb-b4:rgba(172,100,192,.15);--rb-b5:rgba(62,52,172,.13);',
    'background:radial-gradient(58% 52% at 0% 52%,rgba(168,226,214,.34),transparent 72%),',
    'radial-gradient(46% 44% at 100% 100%,rgba(196,176,255,.36),transparent 70%),',
    'radial-gradient(40% 36% at 66% 0%,rgba(186,200,255,.32),transparent 72%),radial-gradient(38% 34% at 28% 100%,rgba(236,176,244,.30),transparent 72%),radial-gradient(30% 34% at 100% 42%,rgba(150,172,255,.26),transparent 72%),var(--rb-paper)}',
    '.rbg[data-mode=dark]{--rb-paper:#14112a;--rb-line:#bcaeff;--rb-line2:#7f70d2;--rb-gold:#d3b87c;--rb-lite:rgba(150,122,255,.24);',
    '--rb-ink:#ece8ff;--rb-mos:rgba(188,174,255,.10);--rb-veil:rgba(20,17,42,.58);',
    '--rb-h2:#e68ff2;--rb-h2b:#a85cc0;--rb-l2:rgba(226,140,242,.26);--rb-h3:#8fa2ff;--rb-h3b:#5d6dd8;--rb-l3:rgba(120,150,255,.26);--rb-h4:#d29ce8;--rb-h4b:#9660b2;--rb-l4:rgba(192,120,212,.26);',
    '--rb-b1:rgba(150,120,255,.22);--rb-b2:rgba(224,140,240,.18);--rb-b3:rgba(110,140,255,.2);--rb-b4:rgba(180,110,205,.18);--rb-b5:rgba(90,80,220,.22);',
    'background:radial-gradient(58% 52% at 0% 52%,rgba(60,140,130,.20),transparent 72%),',
    'radial-gradient(46% 44% at 100% 100%,rgba(110,80,220,.28),transparent 70%),',
    'radial-gradient(40% 36% at 66% 0%,rgba(80,90,200,.22),transparent 72%),radial-gradient(38% 34% at 28% 100%,rgba(170,70,190,.20),transparent 72%),radial-gradient(30% 34% at 100% 42%,rgba(70,90,220,.22),transparent 72%),var(--rb-paper)}',
    '.rbg svg{position:absolute;inset:0;width:100%;height:100%;opacity:var(--rb-int)}',
    '@media (max-width:700px){.rbg{--rb-int:.62}.rbg::after{background:radial-gradient(ellipse 90% 70% at 50% 45%,var(--rb-veil),transparent 85%)}}',
    '.rbg::after{content:"";position:absolute;inset:0;',
    'background:radial-gradient(ellipse 62% 56% at 50% 54%,var(--rb-veil),transparent 78%)}',
    '.rbg::before{content:"";position:absolute;inset:0;z-index:1;opacity:.5;mix-blend-mode:multiply;',
    'background-image:url("data:image/svg+xml;utf8,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27180%27 height=%27180%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%27.9%27 numOctaves=%272%27 stitchTiles=%27stitch%27/%3E%3CfeColorMatrix values=%270 0 0 0 .45 0 0 0 0 .4 0 0 0 0 .7 0 0 0 .09 0%27/%3E%3C/filter%3E%3Crect width=%27180%27 height=%27180%27 filter=%27url(%23n)%27/%3E%3C/svg%3E")}',
    '.rbg[data-mode=dark]::before{mix-blend-mode:screen;opacity:.35}',
    /* 线条 */
    '.rbg .ln,.rbg .ln2,.rbg .ln3,.rbg .pp,.rbg .lf,.rbg .st,.rbg .th{fill:none;stroke:var(--rb-line);stroke-linecap:round;stroke-linejoin:round}',
    '.rbg .ln{stroke-width:1.3}.rbg .ln2{stroke-width:.9;stroke:var(--rb-line2)}.rbg .ln3{stroke-width:.6;stroke:var(--rb-line2);opacity:.75}',
    '.rbg .pp{fill:var(--rb-paper);stroke-width:1.35;stroke-linejoin:miter;stroke-miterlimit:10}.rbg .pp.d{fill:url(#rbDots)}.rbg .pp.l{fill:var(--rb-lite)}',
    '.rbg .pp.d2{fill:url(#rbDots2)}.rbg .pp.d3{fill:url(#rbDots3)}.rbg .pp.d4{fill:url(#rbDots4)}.rbg .pp.m{fill:var(--rb-l3)}.rbg .pp.n{fill:var(--rb-l2)}',
    '.rbg .lf.d2{fill:url(#rbDots2)}.rbg .lf.d3{fill:url(#rbDots3)}.rbg .lf.d4{fill:url(#rbDots4)}.rbg .lf.m{fill:var(--rb-l3)}.rbg .lf.n{fill:var(--rb-l4)}',
    '.rbg .cb1{fill:var(--rb-b1)}.rbg .cb2{fill:var(--rb-b2)}.rbg .cb3{fill:var(--rb-b3)}.rbg .cb4{fill:var(--rb-b4)}.rbg .cb5{fill:var(--rb-b5)}',
    '.rbg .blkd{fill:none;stroke:var(--rb-line2);stroke-width:.8;stroke-dasharray:3 4;opacity:.8}',
    '.rbg .lf{fill:var(--rb-paper);stroke-width:1.2;stroke-linejoin:miter;stroke-miterlimit:10}.rbg .lf.d{fill:url(#rbDots)}.rbg .lf.l{fill:var(--rb-lite)}',
    '.rbg .st{stroke-width:6.5;fill:none}.rbg .st2{fill:none;stroke:var(--rb-paper);stroke-width:3.6;stroke-linecap:round}',
    '.rbg .th{fill:var(--rb-paper);stroke-width:1.1;stroke-linejoin:miter;stroke-miterlimit:10}',
    '.rbg .gd{fill:none;stroke:var(--rb-gold);stroke-width:1;stroke-linecap:round}',
    '.rbg .gdf{fill:var(--rb-paper);stroke:var(--rb-gold);stroke-width:1}',
    '.rbg .ax{fill:none;stroke:var(--rb-line);stroke-width:2.2}',
    '.rbg .hair{fill:none;stroke:var(--rb-line);stroke-width:.8;opacity:.8}',
    '.rbg .spk{fill:rgba(255,255,255,.78);stroke:var(--rb-line2);stroke-width:.8}',
    '.rbg[data-mode=dark] .spk{fill:rgba(190,175,255,.10)}',
    '.rbg .mos{fill:var(--rb-mos)}',
    '.rbg .blk{fill:var(--rb-ink)}.rbg .blkt{fill:var(--rb-paper);font:700 9px ui-monospace,Menlo,Consolas,monospace;text-anchor:middle}',
    '.rbg .tg{fill:var(--rb-gold);font:600 30px "Cormorant Garamond","Noto Serif SC",Georgia,serif}',
    '.rbg .tm{fill:var(--rb-line);font:7.5px/1.35 ui-monospace,Menlo,Consolas,monospace;letter-spacing:.04em;opacity:.85}',
    '.rbg .tmg{fill:var(--rb-gold);font:8px ui-monospace,Menlo,Consolas,monospace;letter-spacing:.05em}',
    '.rbg .tzh{fill:var(--rb-line);font:700 22px "Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif;letter-spacing:.06em}',
    '.rbg .asc{fill:var(--rb-gold);font:8px/9px ui-monospace,Menlo,Consolas,monospace;white-space:pre;opacity:.8}',
    '.rbg .sw1{fill:var(--rb-gold)}.rbg .sw2{fill:var(--rb-line)}',
    '.rbg .cs{fill:none;stroke:var(--rb-gold);stroke-width:1;opacity:.95}.rbg .csd{fill:none;stroke:var(--rb-gold);stroke-width:.8;stroke-dasharray:2 4;opacity:.8}',
    '.rbg .sf{fill:var(--rb-gold);stroke:var(--rb-gold);stroke-width:.6;stroke-linejoin:miter}.rbg .sp{fill:var(--rb-gold)}',
    '.rbg .sring{fill:none;stroke:var(--rb-gold);stroke-width:.8}',
    '.rbg .moon{fill:var(--rb-paper);stroke:var(--rb-line);stroke-width:1.3;stroke-linejoin:round}',
    '.rbg .shoot{fill:none;stroke:url(#rbShoot);stroke-width:1.4;stroke-linecap:round}',
    /* 动效：描线、淡入、轻摆 */
    '.rbg .tw{animation:rbtw 4.2s ease-in-out infinite alternate;animation-delay:var(--d,0s)}',
    '@keyframes rbtw{from{opacity:.25}to{opacity:1}}',
    '.rbg .rot{transform-box:fill-box;transform-origin:50% 50%;animation:rbrot 240s linear infinite}',
    '@keyframes rbrot{to{transform:rotate(360deg)}}',
    '.rbg .fall{transform-box:fill-box;transform-origin:50% 50%;animation:rbfall 8s ease-in-out infinite alternate;animation-delay:var(--d,0s)}',
    '@keyframes rbfall{from{transform:translate(0,-5px) rotate(-5deg)}to{transform:translate(4px,6px) rotate(6deg)}}',
    '.rbg .dr{stroke-dasharray:1;stroke-dashoffset:0}',
    '.rbg.in .dr{animation:rbdraw 2.1s cubic-bezier(.45,.1,.2,1) backwards;animation-delay:var(--d,0s)}',
    '@keyframes rbdraw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}',
    '.rbg.in .fd{animation:rbfade 1.4s ease backwards;animation-delay:var(--d,0s)}',
    '@keyframes rbfade{from{opacity:0}to{opacity:1}}',
    '.rbg .sway{transform-box:fill-box;transform-origin:50% 88%;animation:rbsway 11s ease-in-out infinite alternate}',
    '@keyframes rbsway{from{transform:rotate(-.9deg)}to{transform:rotate(.9deg)}}',
    '.rbg .march{stroke-dasharray:3 5;animation:rbmarch 14s linear infinite}',
    '@keyframes rbmarch{to{stroke-dashoffset:-80}}',
    '.rbg .blink{animation:rbblink 3.2s steps(1) infinite}',
    '@keyframes rbblink{0%,86%{opacity:1}90%,96%{opacity:.15}}',
    '.rbg.still *{animation:none!important}',
    '@media (prefers-reduced-motion:reduce){.rbg *{animation:none!important}}'
  ].join('');

  /* 接进聊天应用时的整套紫色主题（覆盖原来的焦糖色变量） */
  var THEME = [
    'html.rosebp{--bg:#f3f1fb;--panel:#faf9ff;--ink:#1e1744;--mute:#7b739f;--line:#dcd5f3;--caramel:#6b4fd8;--on:#fff;--me:#6b4fd8;--bot:#fff;--track:#e6e0f9;',
    '--g1:rgba(250,248,255,.80);--g2:rgba(250,248,255,.54);--gl:rgba(255,255,255,.72);--gs:rgba(70,45,150,.13);',
    '--b1:rgba(107,79,216,.26);--b2:rgba(196,160,245,.26);--b3:rgba(150,200,240,.32);--veil:transparent;',
    '--m1:rgba(226,218,250,.88);--m2:rgba(214,203,246,.64);--rb1:rgba(255,255,255,.58);--rb2:rgba(255,255,255,.2);--rbb:rgba(255,255,255,.78);',
    '--mb1:rgba(214,203,248,.66);--mb2:rgba(196,180,243,.3);--pn1:rgba(252,251,255,.84);--pn2:rgba(250,248,255,.72);--fld:rgba(255,255,255,.58)}',
    'html.rosebp,html.rosebp body{background-color:#f6f5fc}',
    'html.rosebp body::before,html.rosebp body::after,html.rosebp .bgf,html.rosebp .bgg{display:none!important}',
    'html.rosebp #wfxSky{display:none!important}',
    'html.rosebp body[data-v="chat"]{--rb1:rgba(255,255,255,.18);--rb2:rgba(255,255,255,.03);--mb1:rgba(214,203,248,.34);--mb2:rgba(196,180,243,.1);--g1:rgba(250,248,255,.30);--g2:rgba(250,248,255,.12)}',
    'html.rosebp body[data-v="chat"] .compose{--g1:rgba(250,248,255,.68);--g2:rgba(250,248,255,.48)}',
    'html.rosebp .row{box-shadow:0 8px 24px rgba(80,55,170,.13),inset 0 1px 0 rgba(255,255,255,.9),inset 0 -1px 0 rgba(255,255,255,.25)}',
    '@media (prefers-color-scheme:dark){',
    'html.rosebp{--bg:#17132f;--panel:#1e1a3b;--ink:#ece7ff;--mute:#9d94c9;--line:#33295c;--caramel:#a78bfa;--on:#150f33;--me:#a78bfa;--bot:#2a2450;--track:#2c2556;',
    '--g1:rgba(30,26,59,.74);--g2:rgba(30,26,59,.5);--gl:rgba(200,185,255,.14);--gs:rgba(0,0,0,.4);',
    '--b1:rgba(167,139,250,.22);--b2:rgba(120,90,220,.2);--b3:rgba(90,110,220,.14);',
    '--m1:rgba(84,64,160,.72);--m2:rgba(70,54,140,.52);--rb1:rgba(52,42,102,.62);--rb2:rgba(36,30,76,.42);--rbb:rgba(200,185,255,.16);',
    '--mb1:rgba(100,78,190,.72);--mb2:rgba(78,60,150,.5);--pn1:rgba(30,26,59,.88);--pn2:rgba(26,22,52,.8);--fld:rgba(200,185,255,.08)}',
    'html.rosebp,html.rosebp body{background-color:#14112a}',
    'html.rosebp body[data-v="chat"]{--rb1:rgba(52,42,102,.2);--rb2:rgba(36,30,76,.06);--mb1:rgba(100,78,190,.3);--mb2:rgba(78,60,150,.1);--g1:rgba(30,26,59,.26);--g2:rgba(30,26,59,.1)}',
    'html.rosebp body[data-v="chat"] .compose{--g1:rgba(30,26,59,.7);--g2:rgba(30,26,59,.5)}',
    'html.rosebp body[data-v="chat"] .row{text-shadow:0 0 6px rgba(0,0,0,.7)}}'
  ].join('');

  /* ───────────────────────── 小工具 ───────────────────────── */
  function rng(seed) {                               // mulberry32：同一个 seed 画出同一幅
    var a = seed >>> 0;
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function f(n) { return Math.round(n * 10) / 10; }
  function pt(p) { return f(p[0]) + ' ' + f(p[1]); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function D(i, step) { return '--d:' + f(i * (step || 1)) + 's'; }
  function rad(d) { return d * Math.PI / 180; }
  function bz(p, t) {
    var u = 1 - t;
    return [u*u*u*p[0][0] + 3*u*u*t*p[1][0] + 3*u*t*t*p[2][0] + t*t*t*p[3][0],
            u*u*u*p[0][1] + 3*u*u*t*p[1][1] + 3*u*t*t*p[2][1] + t*t*t*p[3][1]];
  }
  function bzd(p, t) {
    var u = 1 - t;
    return [3*u*u*(p[1][0]-p[0][0]) + 6*u*t*(p[2][0]-p[1][0]) + 3*t*t*(p[3][0]-p[2][0]),
            3*u*u*(p[1][1]-p[0][1]) + 6*u*t*(p[2][1]-p[1][1]) + 3*t*t*(p[3][1]-p[2][1])];
  }
  var curHue = 0;                                    // 当前正在画的这一组的色系：0 紫 1 兰紫 2 靛蓝 3 梅紫
  function hstyle(h) {
    if (!h) return '';
    var n = h + 1;
    return ' style="--rb-line:var(--rb-h' + n + ');--rb-line2:var(--rb-h' + n + 'b);--rb-lite:var(--rb-l' + n + ')"';
  }
  function pick(r) {
    var x = r();
    return x < .2 ? ' d' + (curHue ? curHue + 1 : '') : x < .34 ? ' l' : x < .42 ? ' m' : x < .5 ? ' n' : '';
  }

  /* ───────────────────────── 月季花头 ───────────────────────── */
  function petal(R, ri, ro, a, w, r, base, i) {
    function P(rr, aa) { return [R * rr * Math.cos(aa), R * rr * Math.sin(aa)]; }
    function q(c, e) { return ' Q' + pt(c) + ' ' + pt(e); }
    var ta = a + (r() - .5) * .22 * w;                               // 尖端略偏一点，别太规整
    var A = P(ri, a - w * .55), B = P(ri, a + w * .55);
    var Lp = P(ro * .97, a - w * .9), Rp = P(ro * .97, a + w * .9), T = P(ro * (1.1 + r() * .05), ta);
    var d = 'M' + pt(A)
      + q(P(ri + (ro - ri) * .55, a - w * 1.3), Lp)                  // 左侧鼓出到肩
      + q(P(ro * .98, a - w * .36), T)                               // 肩 → 尖：向内凹的反弧，收成针尖
      + q(P(ro * .98, a + w * .36), Rp)
      + q(P(ri + (ro - ri) * .55, a + w * 1.3), B) + 'Z';
    var cls = 'pp dr' + pick(r), st = D(base + i * .035);
    var s = '<path class="' + cls + '" pathLength="1" style="' + st + '" d="' + d + '"/>';
    // 尖端折痕 + 中脉 + 两条侧脉
    s += '<path class="ln2 dr" pathLength="1" style="' + st + '" d="M' + pt(T) + ' Q' + pt(P(ro * .84, a + w * .18)) + ' ' + pt(P(ro * .62, a + w * .7)) + '"/>';
    s += '<path class="ln3 dr" pathLength="1" style="' + st + '" d="M' + pt(P(ri * 1.12, a)) + ' L' + pt(P(ro * 1.02, ta)) + '"/>';
    s += '<path class="ln3 dr" pathLength="1" style="' + st + '" d="M' + pt(P(ri * 1.2, a)) + ' L' + pt(P(ro * .74, a - w * .5)) + '"/>';
    s += '<path class="ln3 dr" pathLength="1" style="' + st + '" d="M' + pt(P(ri * 1.2, a)) + ' L' + pt(P(ro * .72, a + w * .52)) + '"/>';
    return s;
  }

  function spiral(r0, r, base) {
    var pts = [], n = 64, ph = r() * 6.28;
    for (var i = 0; i <= n; i++) {
      var t = i / n, an = ph + t * Math.PI * 5.4, rr = r0 * (.1 + .9 * t) * (1 + .07 * Math.sin(t * 19 + ph));
      pts.push((i ? 'L' : 'M') + f(rr * Math.cos(an)) + ' ' + f(rr * Math.sin(an) * .94));
    }
    return '<path class="ln dr" pathLength="1" style="' + D(base) + '" d="' + pts.join('') + '"/>';
  }

  function rose(R, r, base) {
    var layers = [
      { n: 7, ri: .56, ro: 1.0, w: 1.16 }, { n: 6, ri: .44, ro: .8, w: 1.18 },
      { n: 5, ri: .32, ro: .62, w: 1.24 }, { n: 4, ri: .2, ro: .45, w: 1.3 },
      { n: 3, ri: .09, ro: .3, w: 1.4 }
    ];
    var s = '';
    layers.forEach(function (L, li) {
      var off = r() * 6.283, step = 6.283 / L.n;
      for (var k = 0; k < L.n; k++) {
        s += petal(R, L.ri, L.ro * (.94 + r() * .12), off + k * step + (r() - .5) * .2,
          step / 2 * L.w, r, base + li * .22, k);
      }
    });
    return s + spiral(R * .17, r, base + 1.2);
  }

  /* ───────────────────────── 花苞 / 叶 / 枝 ───────────────────────── */
  function bud(h, r, base) {
    var st = D(base), s = '';
    function sepal(sx) {
      return '<path class="lf dr" pathLength="1" style="' + st + '" d="M0 0 C' + f(sx * h * .3) + ' ' + f(h * .06) + ' ' + f(sx * h * .58) + ' ' + f(-h * .26)
        + ' ' + f(sx * h * .66) + ' ' + f(-h * .6) + ' C' + f(sx * h * .38) + ' ' + f(-h * .38) + ' ' + f(sx * h * .12) + ' ' + f(-h * .2) + ' 0 0Z"/>';
    }
    s += '<path class="pp dr" pathLength="1" style="' + st + '" d="M0 0 C' + f(-h * .46) + ' ' + f(-h * .1) + ' ' + f(-h * .52) + ' ' + f(-h * .66)
      + ' 0 ' + f(-h) + ' C' + f(h * .52) + ' ' + f(-h * .66) + ' ' + f(h * .46) + ' ' + f(-h * .1) + ' 0 0Z"/>';
    s += '<path class="ln2 dr" pathLength="1" style="' + st + '" d="M0 ' + f(-h) + ' C' + f(-h * .2) + ' ' + f(-h * .6) + ' ' + f(-h * .12) + ' ' + f(-h * .26) + ' ' + f(-h * .02) + ' ' + f(-h * .04) + '"/>';
    s += '<path class="ln2 dr" pathLength="1" style="' + st + '" d="M' + f(h * .1) + ' ' + f(-h * .94) + ' C' + f(h * .42) + ' ' + f(-h * .55) + ' ' + f(h * .34) + ' ' + f(-h * .22) + ' ' + f(h * .06) + ' ' + f(-h * .05) + '"/>';
    s += '<path class="ln3 dr" pathLength="1" style="' + st + '" d="M' + f(-h * .3) + ' ' + f(-h * .5) + ' C' + f(-h * .12) + ' ' + f(-h * .62) + ' ' + f(h * .12) + ' ' + f(-h * .6) + ' ' + f(h * .3) + ' ' + f(-h * .48) + '"/>';
    s += sepal(-1) + sepal(1);
    s += '<path class="lf dr" pathLength="1" style="' + st + '" d="M0 0 C' + f(-h * .08) + ' ' + f(-h * .1) + ' ' + f(-h * .08) + ' ' + f(-h * .3) + ' 0 ' + f(-h * .46) + ' C' + f(h * .08) + ' ' + f(-h * .3) + ' ' + f(h * .08) + ' ' + f(-h * .1) + ' 0 0Z"/>';
    return s;
  }

  function leaf(len, wd, r, base) {
    var N = 18, top = [], bot = [], i, t, w, tooth;
    for (i = 0; i <= N; i++) {
      t = i / N;
      w = wd * Math.pow(Math.sin(Math.PI * Math.pow(t, .64)), 1.05);
      tooth = (i % 2 ? .2 : 0) * wd * Math.sin(Math.PI * t);
      top.push([len * t, -(w + tooth)]);
      bot.push([len * t, (w + tooth)]);
    }
    var d = 'M' + pt(top[0]);
    for (i = 1; i <= N; i++) d += ' L' + pt(top[i]);
    for (i = N - 1; i >= 0; i--) d += ' L' + pt(bot[i]);
    d += 'Z';
    var st = D(base), s = '<path class="lf dr' + pick(r) + '" pathLength="1" style="' + st + '" d="' + d + '"/>';
    s += '<path class="ln2 dr" pathLength="1" style="' + st + '" d="M0 0 L' + f(len * .97) + ' 0"/>';
    for (t = .16; t < .86; t += .13) {
      var x = len * t, x2 = len * (t + .1), w2 = wd * Math.sin(Math.PI * Math.pow(t + .1, .78)) * .78;
      s += '<path class="ln3 dr" pathLength="1" style="' + st + '" d="M' + f(x) + ' 0 L' + f(x2) + ' ' + f(-w2) + ' M' + f(x) + ' 0 L' + f(x2) + ' ' + f(w2) + '"/>';
    }
    return s;
  }

  function compound(x, y, ang, len, five, r, base) {
    var s = '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(ang) + ')">';
    s += '<path class="ln dr" pathLength="1" style="' + D(base) + '" d="M0 0 L' + f(len * .5) + ' 0"/>';
    if (five) {
      s += '<g transform="translate(' + f(len * .08) + ' 0) rotate(-62)">' + leaf(len * .34, len * .1, r, base + .1) + '</g>';
      s += '<g transform="translate(' + f(len * .08) + ' 0) rotate(62)">' + leaf(len * .34, len * .1, r, base + .1) + '</g>';
    }
    s += '<g transform="translate(' + f(len * .3) + ' 0) rotate(-40)">' + leaf(len * .46, len * .14, r, base + .2) + '</g>';
    s += '<g transform="translate(' + f(len * .3) + ' 0) rotate(40)">' + leaf(len * .46, len * .14, r, base + .2) + '</g>';
    s += '<g transform="translate(' + f(len * .5) + ' 0)">' + leaf(len * .58, len * .17, r, base + .3) + '</g></g>';
    return s;
  }

  /* 一根带刺的枝；返回 {svg, curve}。 head 一端在 p0，to 是出画面的那一端 */
  function stem(p0, to, bend, opt, r, base) {
    var dx = to[0] - p0[0], dy = to[1] - p0[1], len = Math.sqrt(dx * dx + dy * dy) || 1;
    var nx = -dy / len, ny = dx / len;
    var p = [p0,
      [p0[0] + dx * .33 + nx * len * bend, p0[1] + dy * .33 + ny * len * bend],
      [p0[0] + dx * .68 - nx * len * bend * .8, p0[1] + dy * .68 - ny * len * bend * .8],
      to];
    var d = 'M' + pt(p[0]) + ' C' + pt(p[1]) + ' ' + pt(p[2]) + ' ' + pt(p[3]);
    var s = '<path class="st dr" pathLength="1" style="' + D(base) + '" d="' + d + '"/><path class="st2" d="' + d + '"/>';
    var i, t, c, v, vl, tx, ty, side;
    // 刺
    var nT = opt.thorns || 6;
    for (i = 0; i < nT; i++) {
      t = .16 + (i + r() * .5) / nT * .78;
      c = bz(p, t); v = bzd(p, t); vl = Math.sqrt(v[0] * v[0] + v[1] * v[1]) || 1;
      tx = v[0] / vl; ty = v[1] / vl; side = i % 2 ? 1 : -1;
      var L = 12 + r() * 8, bw = 4.5;
      var b1 = [c[0] - tx * bw, c[1] - ty * bw], b2 = [c[0] + tx * bw * .5, c[1] + ty * bw * .5];
      var tip = [c[0] - ty * side * L - tx * L * .8 + 0, c[1] + tx * side * L - ty * L * .8];
      s += '<path class="th fd" style="' + D(base + .6 + i * .12) + '" d="M' + pt(b1) + ' L' + pt(tip) + ' L' + pt(b2) + 'Z"/>';
    }
    // 复叶
    (opt.leaves || []).forEach(function (lf, i) {
      c = bz(p, lf.t); v = bzd(p, lf.t);
      var a = Math.atan2(v[1], v[0]) * 180 / Math.PI + (lf.side > 0 ? 52 : -52);
      s += '<g class="fd" style="' + D(base + .8 + i * .15) + '">' + compound(c[0], c[1], a, lf.len, !!lf.five, r, base + .8 + i * .15) + '</g>';
    });
    return { svg: s, curve: p };
  }

  /* ───────────────────────── 制图装饰 ───────────────────────── */
  function star4(x, y, sz) {
    var k = sz * .14;
    return 'M' + f(x) + ' ' + f(y - sz) + ' Q' + f(x + k) + ' ' + f(y - k) + ' ' + f(x + sz) + ' ' + f(y)
      + ' Q' + f(x + k) + ' ' + f(y + k) + ' ' + f(x) + ' ' + f(y + sz)
      + ' Q' + f(x - k) + ' ' + f(y + k) + ' ' + f(x - sz) + ' ' + f(y)
      + ' Q' + f(x - k) + ' ' + f(y - k) + ' ' + f(x) + ' ' + f(y - sz) + 'Z';
  }
  var SHAPES = [
    { n: 'ROSA', p: [[0, .3], [.2, .8], [.46, .4], [.72, .9], [1, .35], [.62, .05]], e: [[0, 1], [1, 2], [2, 3], [3, 4], [2, 5]] },
    { n: 'GERMEN', p: [[.5, 0], [.18, .3], [.82, .32], [.3, .64], [.7, .62], [.5, .98], [.5, 1.4]], e: [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5], [5, 6]] },
    { n: 'SPINA', p: [[0, .55], [.28, .2], [.58, .58], [.95, .12], [.82, .92]], e: [[0, 1], [1, 2], [2, 3], [2, 4]] }
  ];
  var GREEK = 'αβγδεζηθ';
  function constel(x, y, w, sh, r, d) {
    var pts = sh.p.map(function (q) { return [x + q[0] * w + (r() - .5) * w * .04, y + q[1] * w * .8 + (r() - .5) * w * .04]; });
    var s = '<g class="fd" style="' + D(d) + '">', i, big = 0;
    sh.e.forEach(function (e, i) {
      s += '<path class="' + (i % 3 === 2 ? 'csd' : 'cs') + '" d="M' + pt(pts[e[0]]) + ' L' + pt(pts[e[1]]) + '"/>';
    });
    pts.forEach(function (q, i) {
      var sz = i === 0 || i === 2 ? 9 + r() * 3 : 4 + r() * 3.5;
      if (sz > 7) { big++; s += '<g class="tw" style="--d:-' + f(r() * 4) + 's"><path class="sf" d="' + star4(q[0], q[1], sz + 3) + '"/></g><circle class="sring" cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + f(sz + 7) + '" style="stroke-dasharray:2 3"/>'; }
      else s += '<g class="tw" style="--d:-' + f(r() * 4) + 's"><circle class="sp" cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + f(sz * .42) + '"/></g>';
      s += '<text class="tmg" x="' + f(q[0] + 9) + '" y="' + f(q[1] - 7) + '">' + GREEK.charAt(i % 8) + '</text>';
    });
    s += '<text class="tmg" x="' + f(x) + '" y="' + f(y + w * .8 + 30) + '" style="letter-spacing:.22em">' + sh.n + '</text></g>';
    return s;
  }
  function ring(cx, cy, R0, d) {
    var s = '<g class="fd" style="' + D(d) + '"><g class="rot">', i, a, l0, ro = 'I II III IV V VI VII VIII IX X XI XII'.split(' ');
    s += '<circle class="gd" cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(R0) + '" style="stroke-dasharray:1 5"/>';
    s += '<circle class="hair" cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(R0 - 16) + '" style="stroke:var(--rb-gold);opacity:.7"/>';
    for (i = 0; i < 72; i++) {
      a = i * Math.PI / 36; l0 = i % 6 === 0 ? 14 : i % 2 ? 4 : 8;
      s += '<path class="gd" d="M' + pt([cx + (R0 - 16) * Math.cos(a), cy + (R0 - 16) * Math.sin(a)]) + ' L' + pt([cx + (R0 - 16 + l0) * Math.cos(a), cy + (R0 - 16 + l0) * Math.sin(a)]) + '"/>';
    }
    for (i = 0; i < 12; i++) {
      a = i * Math.PI / 6 - Math.PI / 2 + Math.PI / 12;
      s += '<text class="tmg" x="' + f(cx + (R0 + 15) * Math.cos(a)) + '" y="' + f(cy + (R0 + 15) * Math.sin(a) + 3) + '" text-anchor="middle">' + ro[i] + '</text>';
    }
    return s + '</g></g>';
  }
  function moon(x, y, rr, d) {
    return '<g class="fd" style="' + D(d) + '"><circle class="sring" cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(rr * 2.3) + '" style="stroke-dasharray:1 4"/>'
      + '<circle class="sring" cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(rr * 1.6) + '" style="opacity:.5"/>'
      + '<path class="moon" d="M' + f(x + rr * .55) + ' ' + f(y - rr * .83) + ' A' + f(rr) + ' ' + f(rr) + ' 0 1 0 ' + f(x + rr * .55) + ' ' + f(y + rr * .83)
      + ' A' + f(rr * .86) + ' ' + f(rr * .86) + ' 0 0 1 ' + f(x + rr * .55) + ' ' + f(y - rr * .83) + 'Z"/>'
      + '<circle class="sp" cx="' + f(x + rr * 2.3) + '" cy="' + f(y) + '" r="2.6"/></g>';
  }
  function fallPetal(x, y, sz, rot, r, d) {
    var k = r();
    return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot) + ')"><g class="fall fd" style="' + D(d) + ';--d:-' + f(r() * 6) + 's">'
      + '<path class="pp' + (k < .35 ? ' d' : k < .6 ? ' l' : '') + '" d="M0 0 C' + f(-sz * .85) + ' ' + f(-sz * .3) + ' ' + f(-sz * .8) + ' ' + f(-sz * 1.05) + ' 0 ' + f(-sz * 1.7)
      + ' C' + f(sz * .8) + ' ' + f(-sz * 1.05) + ' ' + f(sz * .85) + ' ' + f(-sz * .3) + ' 0 0Z"/>'
      + '<path class="ln3" d="M0 ' + f(-sz * .15) + ' L0 ' + f(-sz * 1.5) + '"/></g></g>'
      + '<path class="hair" style="stroke-dasharray:1 5;opacity:.6" d="M' + f(x) + ' ' + f(y - sz * 1.9) + ' L' + f(x - sz * .7) + ' ' + f(y - sz * 5.5) + '"/>';
  }
  function shoot(x, y, len, ang, d) {
    var a = rad(ang), x2 = x - len * Math.cos(a), y2 = y - len * Math.sin(a);
    return '<g class="fd" style="' + D(d) + '"><path class="shoot" d="M' + pt([x2, y2]) + ' L' + pt([x, y]) + '"/><path class="sf" d="' + star4(x, y, 7) + '"/></g>';
  }

  function callout(k, t, l, d) {
    var dir = l[0] < t[0] ? -1 : 1;
    var ex = l[0] - dir * 26, ey = l[1];
    var s = '<g class="fd" style="' + D(d) + '">';
    s += '<path class="gd" d="M' + pt(t) + ' L' + pt([ex, ey]) + ' L' + pt([l[0] - dir * 6, l[1]]) + '"/>';
    s += '<rect class="gdf" x="' + f(t[0] - 5) + '" y="' + f(t[1] - 5) + '" width="10" height="10"/>';
    s += '<text class="tg" x="' + f(l[0]) + '" y="' + f(l[1] + 10) + '" text-anchor="' + (dir < 0 ? 'end' : 'start') + '">' + k + '</text></g>';
    return s;
  }
  function numdot(n, c, t, d) {
    return '<g class="fd" style="' + D(d) + '"><path class="hair" d="M' + pt(c) + ' L' + pt(t) + '"/>'
      + '<circle class="blk" cx="' + f(c[0]) + '" cy="' + f(c[1]) + '" r="7.5"/>'
      + '<text class="blkt" x="' + f(c[0]) + '" y="' + f(c[1] + 3.2) + '">' + n + '</text></g>';
  }
  function spike(tip, base, w) {
    var dx = base[0] - tip[0], dy = base[1] - tip[1], len = Math.sqrt(dx * dx + dy * dy) || 1;
    var nx = -dy / len * w, ny = dx / len * w;
    return '<path class="spk" d="M' + pt(tip) + ' L' + pt([base[0] + nx, base[1] + ny]) + ' L' + pt([base[0] - nx, base[1] - ny]) + 'Z"/>';
  }
  function ascii(x, y, cols, rows, r) {
    var ch = ' .:·+>»=%@', lines = [], j, i, half, row, c, dens;
    for (j = 0; j < rows; j++) {
      half = Math.sin(Math.PI * .5 * (j + 1) / rows) * cols / 2;       // 上窄下宽的穹顶
      row = '';
      for (i = 0; i < cols; i++) {
        c = Math.abs(i - cols / 2);
        dens = c > half ? 0 : (1 - c / (half + 1)) * (.35 + .65 * j / rows) + (r() - .5) * .35;
        row += ch.charAt(clamp(Math.floor(dens * ch.length), 0, ch.length - 1));
      }
      lines.push('<tspan x="' + f(x) + '" dy="' + (j ? 9 : 0) + '">' + row.replace(/ /g, ' ') + '</tspan>');
    }
    return '<text class="asc fd" style="--d:2.2s" x="' + f(x) + '" y="' + f(y) + '">' + lines.join('') + '</text>';
  }
  function mosaic(x, y, w, h, r) {
    var s = '', cell = 24, i, j;
    for (j = 0; j < h / cell; j++) for (i = 0; i < w / cell; i++) {
      var edge = Math.min(i, j, w / cell - 1 - i, h / cell - 1 - j);
      if (r() < .42 + edge * .05) continue;
      s += '<rect class="cb' + (1 + Math.floor(r() * 5)) + '" x="' + (x + i * cell) + '" y="' + (y + j * cell) + '" width="' + (cell - 2) + '" height="' + (cell - 2) + '" opacity="' + f(.5 + r() * .9) + '"/>';
    }
    return s;
  }
  function blocks(list, d) {                           // 大色块：半透明矩形 / 圆，旁边描一圈虚线，像制图时的"选区"
    var s = '<g class="fd" style="' + D(d) + '">';
    list.forEach(function (b) {
      if (b[0] === 'c') {
        s += '<circle class="cb' + b[4] + '" cx="' + f(b[1]) + '" cy="' + f(b[2]) + '" r="' + f(b[3]) + '"/><circle class="blkd" cx="' + f(b[1] + 7) + '" cy="' + f(b[2] + 7) + '" r="' + f(b[3]) + '"/>';
      } else {
        var tr = ' transform="rotate(' + b[5] + ' ' + f(b[1] + b[3] / 2) + ' ' + f(b[2] + b[4] / 2) + ')"';
        s += '<rect class="cb' + b[6] + '" x="' + f(b[1]) + '" y="' + f(b[2]) + '" width="' + f(b[3]) + '" height="' + f(b[4]) + '"' + tr + '/><rect class="blkd" x="' + f(b[1] + 7) + '" y="' + f(b[2] + 7) + '" width="' + f(b[3]) + '" height="' + f(b[4]) + '"' + tr + '/>';
      }
    });
    return s + '</g>';
  }
  function bracket(x, y1, y2, dir) {
    var s = 'M' + (x + dir * 14) + ' ' + y1 + ' H' + x + ' V' + y2 + ' H' + (x + dir * 14), ty;
    for (ty = y1 + 40; ty < y2 - 20; ty += 40) s += ' M' + x + ' ' + ty + ' h' + (dir * (((ty - y1) / 40) % 4 === 0 ? 11 : 6));
    return '<path class="hair" d="' + s + '"/>';
  }
  function iconBox(x, y, kind, label) {
    var s = '<g><rect class="gdf" style="stroke:var(--rb-line)" x="' + x + '" y="' + y + '" width="40" height="40"/>', c = [x + 20, y + 20];
    if (kind === 0) s += '<path class="ln" d="M' + (c[0] - 2) + ' ' + c[1] + 'a3 3 0 1 1 3 3 a7 7 0 1 1 -8 -8 a11 11 0 1 1 13 13"/>';
    if (kind === 1) s += '<path class="ln" d="M' + (c[0] - 7) + ' ' + (c[1] + 9) + ' L' + c[0] + ' ' + (c[1] - 10) + ' L' + (c[0] + 7) + ' ' + (c[1] + 9) + ' M' + (c[0] - 9) + ' ' + (c[1] + 9) + ' H' + (c[0] + 9) + '"/>';
    if (kind === 2) s += '<path class="ln" d="M' + (c[0] - 9) + ' ' + (c[1] + 8) + ' C' + (c[0] - 9) + ' ' + (c[1] - 8) + ' ' + (c[0] + 2) + ' ' + (c[1] - 10) + ' ' + (c[0] + 10) + ' ' + (c[1] - 10) + ' C' + (c[0] + 10) + ' ' + c[1] + ' ' + (c[0] + 2) + ' ' + (c[1] + 10) + ' ' + (c[0] - 9) + ' ' + (c[1] + 8) + 'Z M' + (c[0] - 10) + ' ' + (c[1] + 10) + ' L' + (c[0] + 3) + ' ' + (c[1] - 3) + '"/>';
    return s + '<text class="tmg" x="' + (x + 20) + '" y="' + (y + 52) + '" text-anchor="middle">' + label + '</text></g>';
  }

  /* ───────────────────────── 总装 ───────────────────────── */
  function scene(W, H, seed, opts) {
    var r = rng(seed), land = W > H * 1.08, S = Math.min(W, H), R, items;
    if (land) {
      R = clamp(S * .32, 80, 340);
      items = {
        roses: [
          { hue: 0, x: W * .77, y: H * .55, r: R, rot: -8, to: [W * .67, H * 1.1], bend: .1, lv: [{ t: .42, side: -1, len: R * .9, five: 1 }, { t: .68, side: 1, len: R * .8 }], th: 7 },
          { hue: 1, x: W * .53, y: H * .2, r: R * .5, rot: 16, to: [W * .45, -H * .1], bend: -.14, lv: [{ t: .5, side: 1, len: R * .55 }], th: 4 },
          { hue: 2, x: W * .115, y: H * .64, r: R * .46, rot: 28, to: [-W * .03, H * .8], bend: .12, lv: [{ t: .55, side: 1, len: R * .5 }], th: 4 },
          { hue: 3, x: W * .385, y: H * .54, r: R * .4, rot: -18, to: [W * .36, H * 1.12], bend: -.08, lv: [{ t: .5, side: 1, len: R * .42 }, { t: .78, side: -1, len: R * .4 }], th: 4 }
        ],
        vines: [],
        buds: [
          { hue: 1, x: W * .93, y: H * .13, h: R * .46, rot: 24, to: [W * 1.06, -H * .06], bend: .1 },
          { hue: 2, x: W * .47, y: H * .9, h: R * .38, rot: 18, to: [W * .5, H * 1.12], bend: .1 }
        ]
      };
    } else {
      R = clamp(W * .3, 64, 190);
      items = {
        roses: [
          { hue: 0, x: W * .62, y: H * .17, r: R, rot: -10, to: [W * .3, H * 1.1], bend: .08, lv: [{ t: .4, side: -1, len: R * .9, five: 1 }, { t: .72, side: 1, len: R * .8 }], th: 8 },
          { hue: 1, x: W * .17, y: H * .58, r: R * .62, rot: 24, to: [-W * .06, H * 1.0], bend: -.1, lv: [{ t: .55, side: 1, len: R * .6 }], th: 4 },
          { hue: 2, x: W * .84, y: H * .76, r: R * .5, rot: -20, to: [W * 1.06, H * 1.06], bend: .1, lv: [{ t: .5, side: -1, len: R * .5 }], th: 3 },
          { hue: 3, x: W * .47, y: H * .5, r: R * .52, rot: 15, to: [W * .5, H * 1.12], bend: .1, lv: [{ t: .45, side: -1, len: R * .5 }, { t: .72, side: 1, len: R * .46 }], th: 3 }
        ],
        buds: [
          { hue: 2, x: W * .22, y: H * .36, h: R * .55, rot: -20, to: [-W * .06, H * .3], bend: .12 },
          { hue: 1, x: W * .66, y: H * .92, h: R * .42, rot: 14, to: [W * .7, H * 1.1], bend: .1 }
        ],
        vines: [{ hue: 2, p0: [W * .86, H * .43], to: [-W * .06, H * .49], bend: .14, th: 7, lv: [{ t: .18, side: 1, len: R * .5 }, { t: .36, side: -1, len: R * .55, five: 1 }, { t: .55, side: 1, len: R * .5 }, { t: .74, side: -1, len: R * .55 }, { t: .9, side: 1, len: R * .42 }] }]

      };
    }
    var m = items.roses[0], MR = m.r, tilt = .93;
    var out = '', defs = '<defs>'
      + '<pattern id="rbDots" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" style="fill:var(--rb-paper)"/><circle cx="1.6" cy="1.6" r=".95" style="fill:var(--rb-line2)"/></pattern>'
      + '<pattern id="rbDots2" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" style="fill:var(--rb-paper)"/><circle cx="1.6" cy="1.6" r=".95" style="fill:var(--rb-h2b)"/></pattern>'
      + '<pattern id="rbDots3" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" style="fill:var(--rb-paper)"/><circle cx="1.6" cy="1.6" r=".95" style="fill:var(--rb-h3b)"/></pattern>'
      + '<pattern id="rbDots4" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" style="fill:var(--rb-paper)"/><circle cx="1.6" cy="1.6" r=".95" style="fill:var(--rb-h4b)"/></pattern>'
      + '<pattern id="rbGrid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" style="stroke:var(--rb-line)" stroke-width=".5" opacity=".1"/></pattern>'
      + '<pattern id="rbGrid2" width="120" height="120" patternUnits="userSpaceOnUse"><path d="M120 0H0V120" fill="none" style="stroke:var(--rb-line)" stroke-width=".8" opacity=".14"/></pattern>'
      + '<linearGradient id="rbShoot" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b8955a" stop-opacity="0"/><stop offset="1" stop-color="#b8955a"/></linearGradient>'
      + '</defs>';

    // 背景层：网格 / 马赛克 / 点阵 / 白色长刺
    out += '<rect width="' + W + '" height="' + H + '" fill="url(#rbGrid)"/><rect width="' + W + '" height="' + H + '" fill="url(#rbGrid2)"/>';
    out += blocks(land
      ? [['r', W * .29, H * .33, W * .17, H * .3, -5, 3], ['c', W * .44, H * .66, H * .15, 2], ['r', W * .46, H * .07, W * .09, H * .22, 8, 4],
         ['c', W * .22, H * .54, H * .08, 1], ['r', W * .58, H * .86, W * .13, H * .09, -4, 5], ['r', W * .05, H * .78, W * .12, H * .1, 6, 2]]
      : [['r', W * .06, H * .39, W * .56, H * .11, -4, 3], ['c', W * .66, H * .56, W * .2, 2], ['r', W * .3, H * .66, W * .5, H * .06, 3, 4],
         ['c', W * .16, H * .27, W * .1, 1], ['r', W * .62, H * .86, W * .3, H * .07, -5, 5], ['c', W * .3, H * .9, W * .1, 3]], .35);
    out += mosaic(Math.round((m.x - MR * 1.5) / 24) * 24, Math.round((m.y - MR * 1.3) / 24) * 24, Math.round(MR * 1.3 / 24) * 24, Math.round(MR * 1.5 / 24) * 24, r);
    if (land) out += ascii(clamp(W * .05, 36, 90), H * .44, 26, 14, r);
    out += spike([m.x - MR * .35, m.y - MR * .7], [W * .02, H * .02], 3.2);
    out += spike([m.x + MR * .2, m.y + MR * .4], [W * 1.02, H * .86], 2.6);
    out += spike([W * .3, H * .93], [W * .05, H * .6], 1.6);

    // 星空：浑天环（大圆）、星座、月牙、散星、流星
    out += ring(m.x, m.y, MR * (land ? 2.05 : 1.9), .5);
    var stars = [], tries = 0, sx, sy, ok;
    while (stars.length < (land ? 18 : 11) && tries++ < 400) {
      sx = 40 + r() * (W - 80); sy = 40 + r() * (H - 80); ok = true;
      items.roses.forEach(function (o) { if (Math.hypot(sx - o.x, sy - o.y) < o.r * 1.25) ok = false; });
      items.buds.forEach(function (b) { if (Math.hypot(sx - b.x, sy - b.y) < b.h * 1.6) ok = false; });
      if (ok) stars.push([sx, sy, r()]);
    }
    stars.forEach(function (q, i) {
      out += '<g class="tw" style="--d:-' + f(q[2] * 5) + 's">' + (q[2] > .55
        ? '<path class="sf" d="' + star4(q[0], q[1], 4 + q[2] * 5) + '"/>' : '<circle class="sp" cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + f(1 + q[2] * 1.6) + '"/>') + '</g>';
    });
    if (land) {
      out += constel(W * .07, H * .13, W * .2, SHAPES[0], r, 1.2);
      out += constel(W * .3, H * .5, W * .075, SHAPES[1], r, 1.5);
      out += constel(W * .655, H * .025, W * .08, SHAPES[2], r, 1.8);
      out += moon(W * .2, H * .36, 21, 1.4);
      out += shoot(W * .43, H * .23, 190, 24, 2.6);
    } else {
      out += constel(W * .44, H * .43, W * .46, SHAPES[0], r, 1.2);
      out += constel(W * .06, H * .73, W * .22, SHAPES[2], r, 1.6);
      out += moon(W * .13, H * .24, 14, 1.4);
    }

    // 基准线、竖轴、∞ 点
    var by = Math.min(H - 56, m.y + MR * 1.22), bx1 = Math.max(30, m.x - MR * 1.6), bx2 = Math.min(W - 30, m.x + MR * 1.3);
    out += '<g class="fd" style="--d:.4s"><path class="ax" d="M' + f(bx1) + ' ' + f(by) + ' H' + f(bx2) + '"/>'
      + '<path class="hair" d="M' + f(bx1) + ' ' + f(by - 6) + ' v12 M' + f(bx2) + ' ' + f(by - 6) + ' v12"/>'
      + '<text class="tm" x="' + f(bx1) + '" y="' + f(by + 20) + '">4</text><text class="tm" x="' + f(bx2) + '" y="' + f(by + 20) + '" text-anchor="end">5</text></g>';
    var iy = clamp(m.y - MR * 1.32, 62, H);
    out += '<g class="fd" style="--d:.6s"><path class="ax" d="M' + f(m.x) + ' 0 V' + f(iy) + '"/>'
      + '<circle class="blk" cx="' + f(m.x) + '" cy="' + f(iy) + '" r="9"/><text class="blkt blink" x="' + f(m.x) + '" y="' + f(iy + 3.6) + '" style="font-size:12px">∞</text>'
      + '<text class="tm" x="' + f(m.x - 70) + '" y="' + f(iy + 26) + '">-1</text><text class="tm" x="' + f(m.x - 3) + '" y="' + f(iy + 26) + '">0</text><text class="tm" x="' + f(m.x + 64) + '" y="' + f(iy + 26) + '">1</text></g>';

    // 椭圆环 0°–180°
    out += '<g class="fd" style="--d:.8s"><ellipse class="hair" cx="' + f(m.x) + '" cy="' + f(m.y + MR * 1.02) + '" rx="' + f(MR * 1.55) + '" ry="' + f(MR * .22) + '" style="stroke:var(--rb-line2)"/>'
      + '<text class="tmg" x="' + f(m.x - MR * 1.55 - 6) + '" y="' + f(m.y + MR * 1.02 + 3) + '" text-anchor="end">0°</text>'
      + '<text class="tmg" x="' + f(m.x + MR * 1.55 + 6) + '" y="' + f(m.y + MR * 1.02 + 3) + '">180°</text></g>';

    // 金色刻度弧 + R1/R2/R3
    var ar = MR * 1.36, a0 = rad(-205), a1 = rad(-95), arc = '', k, tg = '';
    arc += '<path class="gd march" d="M' + pt([m.x + ar * Math.cos(a0), m.y + ar * Math.sin(a0) * tilt]) + ' A' + f(ar) + ' ' + f(ar * tilt) + ' 0 0 1 ' + pt([m.x + ar * Math.cos(a1), m.y + ar * Math.sin(a1) * tilt]) + '"/>';
    for (k = 0; k <= 22; k++) {
      var aa = a0 + (a1 - a0) * k / 22, l0 = ar, l1 = ar + (k % 5 === 0 ? 11 : 5);
      arc += '<path class="gd" d="M' + pt([m.x + l0 * Math.cos(aa), m.y + l0 * Math.sin(aa) * tilt]) + ' L' + pt([m.x + l1 * Math.cos(aa), m.y + l1 * Math.sin(aa) * tilt]) + '"/>';
    }
    ['R1', 'R2', 'R3'].forEach(function (n, i) {
      var an = a0 + (a1 - a0) * (.15 + i * .36), cx = m.x + (ar + 26) * Math.cos(an), cy = m.y + (ar + 26) * Math.sin(an) * tilt;
      tg += '<rect class="gdf" x="' + f(cx - 15) + '" y="' + f(cy - 8) + '" width="30" height="16"/><text class="tmg" x="' + f(cx) + '" y="' + f(cy + 3) + '" text-anchor="middle">' + n + '</text>';
    });
    out += '<g class="fd" style="--d:1s">' + arc + tg + '</g>';

    // 枝、叶、花头
    var base = .2, curves = [], ptsT = [];
    items.roses.forEach(function (o, i) {
      curHue = o.hue || 0;
      var sRes = stem([o.x, o.y + o.r * .55], o.to, o.bend, { thorns: o.th, leaves: o.lv }, r, base + i * .35);
      curves.push(sRes.curve);
      out += '<g' + hstyle(curHue) + '>' + sRes.svg + '</g>';
    });
    (items.vines || []).forEach(function (v, i) {
      curHue = v.hue || 0;
      var vr = stem(v.p0, v.to, v.bend, { thorns: v.th, leaves: v.lv }, r, base + .5 + i * .3);
      out += '<g' + hstyle(curHue) + '>' + vr.svg + '</g>';
    });
    items.buds.forEach(function (b, i) {
      curHue = b.hue || 0;
      var sRes = stem([b.x, b.y], b.to, b.bend, { thorns: 2, leaves: [{ t: .5, side: i ? -1 : 1, len: b.h * 1.1 }] }, r, base + .8 + i * .3);
      out += '<g' + hstyle(curHue) + '>' + sRes.svg;
      out += '<g transform="translate(' + f(b.x) + ' ' + f(b.y) + ') rotate(' + b.rot + ')"><g class="sway">' + bud(b.h, r, base + 1.2 + i * .3) + '</g></g></g>';
    });
    items.roses.slice().reverse().forEach(function (o, i) {
      curHue = o.hue || 0;
      out += '<g' + hstyle(curHue) + '><g transform="translate(' + f(o.x) + ' ' + f(o.y) + ') rotate(' + o.rot + ') scale(1 ' + tilt + ')"><g class="sway" style="animation-delay:-' + (i * 3.1) + 's">'
        + rose(o.r, r, base + 1 + Math.abs(2 - i) * .4) + '</g></g></g>';
    });

    // 飘落的花瓣
    curHue = 0;
    (land ? [[.47, .64, 26, 30], [.52, .73, 34, -20], [.57, .82, 22, 50], [.43, .85, 29, -40], [.62, .7, 19, 15], [.5, .93, 26, 70]]
          : [[.36, .62, 20, 30], [.45, .7, 26, -25], [.33, .78, 18, 50], [.52, .8, 22, 10]]).forEach(function (q, i) {
      out += fallPetal(W * q[0], H * q[1], q[2], q[3], r, 2.2 + i * .15);
    });

    // 标注：字母 / 编号
    function onRose(o, deg, k) { var a = rad(deg); return [o.x + o.r * k * Math.cos(a + rad(o.rot)), o.y + o.r * k * Math.sin(a + rad(o.rot)) * tilt]; }
    function lab(x, y) { return [clamp(x, 36, W - 36), clamp(y, 44, H - 40)]; }
    var r2 = items.roses[1], r3 = items.roses[2], b0 = items.buds[0], cv = curves[0];
    var leafT = bz(cv, .44);
    if (land) {
      out += callout('E', onRose(m, -165, .98), lab(m.x - MR * 1.75, m.y - MR * .6), 1.6);
      out += callout('G', onRose(m, -32, .98), lab(m.x + MR * 1.25, m.y - MR * 1.2), 1.7);
      out += callout('C', onRose(r2, 200, .96), lab(r2.x - r2.r * 2.3, r2.y - r2.r * 1.6), 1.8);
      out += callout('F', onRose(r3, -50, .96), lab(r3.x + r3.r * 2.1, r3.y - r3.r * 1.7), 1.9);
      out += callout('P', [b0.x, b0.y - b0.h * .55], lab(b0.x - b0.h * 2.6, b0.y + b0.h * 1.5), 2);
      out += callout('D', [leafT[0], leafT[1]], lab(leafT[0] - MR * .9, leafT[1] + MR * .35), 2.1);
      out += callout('H', [m.x - MR * 1.55, m.y + MR * 1.02], lab(m.x - MR * 1.95, m.y + MR * 1.35), 2.2);
      out += callout('L', onRose(m, 38, .99), lab(m.x + MR * 1.2, m.y + MR * .72), 2.3);
      out += numdot('1', lab(m.x - MR * 1.2, m.y - MR * .28), onRose(m, -170, .55), 1.9);
      out += numdot('2', lab(m.x + MR * .15, m.y - MR * 1.05), onRose(m, -85, .72), 2);
      out += numdot('3', lab(m.x - MR * .35, m.y + MR * .72), onRose(m, 110, .6), 2.1);
    } else {                                   // 竖屏：少而准
      out += callout('G', onRose(m, -30, .98), lab(W - 30, m.y - MR * 1.25), 1.7);
      out += callout('F', onRose(r3, -50, .96), lab(r3.x - r3.r * 1.6, r3.y - r3.r * 1.9), 1.9);
      out += callout('D', [leafT[0], leafT[1]], lab(leafT[0] + MR * .9, leafT[1] + MR * .5), 2.1);
      out += numdot('1', lab(m.x - MR * 1.15, m.y + MR * 1.1), onRose(m, 150, .6), 1.9);
      out += numdot('2', lab(m.x + MR * .1, m.y - MR * 1.2), onRose(m, -85, .72), 2);
    }

    // 框、角标、标题
    var m1 = Math.max(18, Math.min(30, W * .02));
    out += '<g class="fd" style="--d:.3s">' + bracket(m1, H * .1, H * .9, 1) + bracket(W - m1, H * .1, H * .9, -1) + '</g>';
    out += '<text class="tm fd" style="--d:.5s" x="' + (m1 + 16) + '" y="' + (m1 + 22) + '">' + (opts.caption || 'ROSA — LINE STUDY\nAN ADDENDUM\n—\nVOL.1').split('\n').map(function (t, i) {
      return '<tspan x="' + (m1 + 16) + '" dy="' + (i ? 10 : 0) + '">' + t + '</tspan>';
    }).join('') + '</text>';
    if (W > 420) {
      var ty = H - 98, tx = m1 + 18;
      out += '<g class="fd" style="--d:2.4s"><rect class="sw1" x="' + tx + '" y="' + ty + '" width="11" height="11"/><rect class="sw2" x="' + (tx + 11) + '" y="' + ty + '" width="11" height="11"/>'
        + '<text class="tzh" x="' + tx + '" y="' + (ty + 38) + '">' + (opts.title || '月季') + '</text>'
        + '<text class="tm" x="' + tx + '" y="' + (ty + 52) + '">ROSA CHINENSIS · NO.1</text></g>';
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid slice" role="presentation">' + defs + out + '</svg>';
  }

  /* ───────────────────────── 挂载 / 开关 ───────────────────────── */
  var KEY = 'pc_bgstyle', host = null, mounted = null, lastW = 0, lastH = 0, timer = 0;

  function css(id, text) {
    var el = document.getElementById(id);
    if (el) return;
    el = document.createElement('style'); el.id = id; el.textContent = text;
    (document.head || document.documentElement).appendChild(el);
  }
  function dark() { return global.matchMedia && matchMedia('(prefers-color-scheme:dark)').matches; }

  function render(first) {
    if (!host) return;
    var W = Math.round(host.clientWidth || innerWidth), H = Math.round(host.clientHeight || innerHeight);
    if (!first && Math.abs(W - lastW) < 3 && Math.abs(H - lastH) < H * .12) return;   // 手机地址栏伸缩，不重画
    lastW = W; lastH = H;
    host.setAttribute('data-mode', mounted.mode === 'auto' ? (dark() ? 'dark' : 'light') : mounted.mode);
    host.className = 'rbg' + (first ? '' : ' still');
    host.innerHTML = scene(W, H, mounted.seed, mounted);
    if (first) requestAnimationFrame(function () { host.classList.add('in'); });
    else host.classList.add('in');
  }

  function mount(o) {
    o = o || {};
    if (!document.body) { document.addEventListener('DOMContentLoaded', function () { mount(o); }, { once: true }); return; }
    css('rbg-css', CSS);
    if (!host) {
      host = document.createElement('div'); host.className = 'rbg'; host.setAttribute('aria-hidden', 'true');
      document.body.insertBefore(host, document.body.firstChild);
      addEventListener('resize', function () { clearTimeout(timer); timer = setTimeout(function () { render(false); }, 220); });
      if (global.matchMedia) {
        var mq = matchMedia('(prefers-color-scheme:dark)'), cb = function () { if (host && mounted.mode === 'auto') host.setAttribute('data-mode', dark() ? 'dark' : 'light'); updateMeta(); };
        mq.addEventListener ? mq.addEventListener('change', cb) : mq.addListener && mq.addListener(cb);
      }
    }
    mounted = { seed: o.seed == null ? 20 : o.seed, mode: o.mode || 'auto', caption: o.caption, title: o.title };
    if (o.intensity != null) host.style.setProperty('--rb-int', o.intensity);
    render(true);
    updateMeta();
  }
  function unmount() { if (host) { host.remove(); host = null; } }

  function updateMeta() {
    if (!document.documentElement.classList.contains('rosebp')) return;
    var c = dark() ? '#14112a' : '#f6f5fc';
    [].forEach.call(document.querySelectorAll('meta[name=theme-color]'), function (m) { m.setAttribute('content', c); });
  }

  function pref() { try { return localStorage.getItem(KEY) === 'photo' ? 'photo' : 'rose'; } catch (e) { return 'rose'; } }
  function apply(v) {
    css('rbg-theme', THEME);
    if (v === 'photo') { document.documentElement.classList.remove('rosebp'); unmount(); }
    else { document.documentElement.classList.add('rosebp'); mount(mounted || {}); }
  }
  function set(v) { try { localStorage.setItem(KEY, v === 'photo' ? 'photo' : 'rose'); } catch (e) { } apply(v === 'photo' ? 'photo' : 'rose'); }

  global.RoseBG = { mount: mount, unmount: unmount, set: set, pref: pref, apply: apply, scene: scene };

  var cs = document.currentScript;
  if (cs && cs.hasAttribute('data-auto')) {
    css('rbg-theme', THEME);
    if (pref() === 'rose') document.documentElement.classList.add('rosebp');   // 尽早加，免得先闪一下原来的照片
    var go = function () { apply(pref()); };
    document.body ? go() : document.addEventListener('DOMContentLoaded', go, { once: true });
  }
})(window);

