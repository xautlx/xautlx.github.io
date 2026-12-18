/* Shared challenge invitation with dragging and edge docking. */
(function () {
  'use strict';
  if (document.getElementById('doti-challenge-float')) return;
  var failed = false, ready = false, eligible = false, folded = false, side = 'right';
  var box = document.createElement('aside');
  box.id = 'doti-challenge-float'; box.className = 'doti-challenge-float'; box.hidden = true;
  box.setAttribute('aria-label', '共同挑战 / Community challenge');
  var link = document.createElement('a'); link.href = 'challenge.html'; link.className = 'doti-challenge-link'; link.id = 'doti-challenge-content';
  var image = document.createElement('img'); image.alt = '家有闲置 OpenWrt 路由器？让它重新上岗，一起挑战！ / Join the OpenWrt community challenge';
  image.width = 1536; image.height = 1024; image.draggable = false; link.appendChild(image);
  var toggle = document.createElement('button'); toggle.type = 'button'; toggle.className = 'doti-challenge-toggle';
  toggle.setAttribute('aria-controls', link.id);
  box.append(link, toggle); document.body.appendChild(box);
  var moved = false, drag = null, suppressUntil = 0;
  function label() { toggle.textContent = folded ? '挑战' : '收起'; toggle.setAttribute('aria-expanded', String(!folded)); toggle.setAttribute('aria-label', folded ? '展开挑战邀请 / Expand challenge' : '收起到侧边 / Dock challenge'); }
  label();
  function place(x, y) {
    var r = box.getBoundingClientRect(), pad = folded ? 0 : 8;
    x = folded ? (side === 'left' ? 0 : innerWidth - r.width) : Math.max(pad, Math.min(x, innerWidth - r.width - pad));
    y = Math.max(8, Math.min(y, innerHeight - r.height - 8));
    box.style.left = x + 'px'; box.style.top = y + 'px'; box.style.right = 'auto'; box.style.bottom = 'auto';
  }
  function fold(value) {
    var r = box.getBoundingClientRect();
    if (value) side = r.left + r.width / 2 < innerWidth / 2 ? 'left' : 'right';
    folded = value; moved = true; box.classList.toggle('is-folded', value); box.dataset.side = side; link.hidden = value; label();
    var width = box.getBoundingClientRect().width;
    place(side === 'left' ? 8 : innerWidth - width - 8, r.top);
    toggle.focus({ preventScroll: true });
  }
  toggle.addEventListener('click', function (e) { if (e.detail !== 0 && Date.now() < suppressUntil) { e.preventDefault(); return; } fold(!folded); });
  function show() { if (ready && eligible && !failed) box.hidden = false; }
  function hide() { failed = true; box.hidden = true; window.removeEventListener('scroll', onScroll); }
  image.addEventListener('load', function () { ready = true; show(); }); image.addEventListener('error', hide); image.src = 'assets/challenge-float-a.png';
  function onScroll() {
    var hero = document.querySelector('.hero');
    if (scrollY >= Math.max(200, hero ? hero.offsetTop + hero.offsetHeight - 80 : innerHeight * .75)) { eligible = true; show(); window.removeEventListener('scroll', onScroll); }
  }
  if (/quick-start\.html$/.test(location.pathname)) setTimeout(function () { eligible = true; show(); }, 2000);
  else { window.addEventListener('scroll', onScroll, { passive: true }); onScroll(); }
  function start(e) {
    if (!e.isPrimary || e.button !== 0 || (e.currentTarget === toggle && !folded)) return;
    var r = box.getBoundingClientRect(); drag = { id: e.pointerId, target: e.currentTarget, x: e.clientX, y: e.clientY, left: r.left, top: r.top, active: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function move(e) {
    if (!drag || drag.id !== e.pointerId) return;
    var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.active && Math.hypot(dx, dy) < 6) return;
    drag.active = true; moved = true; box.classList.add('is-dragging'); place(drag.left + dx, drag.top + dy);
  }
  function end(e) {
    if (!drag || drag.id !== e.pointerId) return;
    var old = drag; drag = null; box.classList.remove('is-dragging');
    if (old.active) {
      suppressUntil = Date.now() + 600;
      if (!folded && e.type === 'pointerup') { var r = box.getBoundingClientRect(); if (r.left <= 24 || innerWidth - r.right <= 24) fold(true); }
    }
    if (old.target.hasPointerCapture(e.pointerId)) old.target.releasePointerCapture(e.pointerId);
  }
  [link, toggle].forEach(function (el) {
    el.addEventListener('pointerdown', start); el.addEventListener('pointermove', move); el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end); el.addEventListener('lostpointercapture', end);
  });
  link.addEventListener('dragstart', function (e) { e.preventDefault(); });
  link.addEventListener('click', function (e) { if (e.detail !== 0 && Date.now() < suppressUntil) { e.preventDefault(); e.stopPropagation(); } });
  window.addEventListener('resize', function () { if (!box.hidden && moved) { var r = box.getBoundingClientRect(); place(r.left, r.top); } });
})();
