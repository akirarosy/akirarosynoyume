/*! mobile-purple.js — 手机版的「紫色」配色（只换背景和颜色，UI / 布局 / 动画不变）
 *  由 pudding-chat-app.html 在手机版时加载。默认是布丁（什么都不改），在设置里选「紫色」才启用。
 *  依赖同文件夹的 rose-bg.js（蓝图线稿月季背景，自带日间 / 夜间两套配色，跟随系统）。
 *  记在 localStorage.ph_theme：'purple' | 'pudding'
 */
(function () {
  'use strict';
  var KEY = 'ph_theme', H = document.documentElement, loading = false;
  function get() { try { return localStorage.getItem(KEY) === 'purple' ? 'purple' : 'pudding'; } catch (e) { return 'pudding'; } }

  /* 在 rose-bg 自带的紫色主题上，把主色换成 #9F76DE（日间）；夜间沿用它自带的亮紫 */
  var OVER = '@media (prefers-color-scheme:light),(prefers-color-scheme:no-preference){' +
    'html.rosebp{--caramel:#9F76DE;--me:#9F76DE;--ink:#2E2145;--mute:#7D6B9A;--line:#dccdf3;--bg:#f3ecfc;--panel:#faf6ff;--track:#e4d6fa}}' +
    /* 卡片毛玻璃：更透（模糊 2.5px，底色约 28%→15%）；聊天页保持原样 */
    '@media (prefers-color-scheme:light),(prefers-color-scheme:no-preference){html.rosebp body:not([data-v="chat"]) .glass::before{background:linear-gradient(180deg,rgba(250,248,255,.28),rgba(250,248,255,.15))}}' +
    '@media (prefers-color-scheme:dark){html.rosebp body:not([data-v="chat"]) .glass::before{background:linear-gradient(180deg,rgba(30,26,59,.28),rgba(30,26,59,.15))}}' +
    'html.rosebp body:not([data-v="chat"]) .glass::before{-webkit-backdrop-filter:blur(2.5px) saturate(135%);backdrop-filter:blur(2.5px) saturate(135%)}';
  function addOver() {
    if (document.getElementById('ph-purple-css')) return;
    var s = document.createElement('style'); s.id = 'ph-purple-css'; s.textContent = OVER; document.head.appendChild(s);
  }

  function show() {
    if (window.RoseBG) { RoseBG.apply('rose'); addOver(); return; }
    if (loading) return; loading = true;
    var s = document.createElement('script'); s.src = 'rose-bg.js';
    s.onload = function () { loading = false; if (get() === 'purple') show(); };
    s.onerror = function () { loading = false; };           /* 找不到文件就保持布丁，不会坏 */
    document.head.appendChild(s);
  }
  function hide() { if (window.RoseBG) RoseBG.apply('photo'); }

  function set(v) {
    try { localStorage.setItem(KEY, v === 'purple' ? 'purple' : 'pudding'); } catch (e) { }
    if (v === 'purple') show(); else hide();
  }
  window.PhoneTheme = { get: get, set: set };
  if (get() === 'purple') show();
})();
