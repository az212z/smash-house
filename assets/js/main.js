/* ============================================================
   SMASH HOUSE — interactions
   ============================================================ */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var WA = '966560639600';

  /* ---------- year ---------- */
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  /* ---------- nav scroll state ---------- */
  var nav = document.getElementById('nav');
  function onScroll() {
    if (window.scrollY > 24) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- mobile menu ---------- */
  var burger = document.getElementById('burger');
  var menu = document.getElementById('mobileMenu');
  var menuClose = document.getElementById('menuClose');

  function openMenu() {
    menu.classList.add('open');
    burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    var first = menu.querySelector('a');
    if (first) first.focus();
  }
  function closeMenu() {
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
  if (burger) burger.addEventListener('click', openMenu);
  if (menuClose) menuClose.addEventListener('click', closeMenu);
  menu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', closeMenu);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (menu.classList.contains('open')) closeMenu();
      if (lb.classList.contains('open')) closeLb();
    }
  });

  /* ---------- reveal on scroll ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- hero pointer parallax (off-touch) ---------- */
  var heroImg = document.getElementById('heroImg');
  var isTouch = window.matchMedia('(hover: none)').matches;
  if (heroImg && !reduce && !isTouch) {
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = null;
    window.addEventListener('mousemove', function (e) {
      var nx = (e.clientX / window.innerWidth - 0.5);
      var ny = (e.clientY / window.innerHeight - 0.5);
      tx = nx * -14; ty = ny * -10;
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });
    function loop() {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      heroImg.style.transform = 'translate(' + cx.toFixed(2) + 'px,' + cy.toFixed(2) + 'px)';
      if (Math.abs(tx - cx) > 0.1 || Math.abs(ty - cy) > 0.1) {
        raf = requestAnimationFrame(loop);
      } else { raf = null; }
    }
  }

  /* ---------- kinetic headline ---------- */
  var kin = document.getElementById('kinetic');
  if (kin && !reduce) {
    var words = ['الجورميه', 'السماش', 'الأصلي'];
    var ki = 0;
    setInterval(function () {
      ki = (ki + 1) % words.length;
      kin.style.transition = 'opacity .3s ease, transform .3s ease';
      kin.style.opacity = '0';
      kin.style.transform = 'translateY(-8px)';
      setTimeout(function () {
        kin.textContent = words[ki];
        kin.style.transform = 'translateY(8px)';
        requestAnimationFrame(function () {
          kin.style.opacity = '1';
          kin.style.transform = 'translateY(0)';
        });
      }, 320);
    }, 2800);
  }

  /* ---------- count-up rating ---------- */
  var rc = document.getElementById('ratingCount');
  if (rc) {
    var target = parseFloat(rc.getAttribute('data-target')) || 4.5;
    if (reduce) {
      rc.textContent = target.toFixed(1);
    } else {
      var seen = false;
      var ro = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting && !seen) {
            seen = true;
            var start = null, dur = 1100;
            function step(t) {
              if (!start) start = t;
              var p = Math.min((t - start) / dur, 1);
              var e = 1 - Math.pow(1 - p, 3);
              rc.textContent = (target * e).toFixed(1);
              if (p < 1) requestAnimationFrame(step);
              else rc.textContent = target.toFixed(1);
            }
            requestAnimationFrame(step);
          }
        });
      }, { threshold: 0.6 });
      ro.observe(rc);
    }
  }

  /* ---------- magnetic buttons ---------- */
  if (!reduce && !isTouch) {
    document.querySelectorAll('.magnetic').forEach(function (btn) {
      btn.addEventListener('mousemove', function (e) {
        var r = btn.getBoundingClientRect();
        var mx = e.clientX - r.left - r.width / 2;
        var my = e.clientY - r.top - r.height / 2;
        btn.style.transform = 'translate(' + (mx * 0.18).toFixed(1) + 'px,' + (my * 0.28).toFixed(1) + 'px)';
      });
      btn.addEventListener('mouseleave', function () {
        btn.style.transform = '';
      });
    });
  }

  /* ---------- lightbox ---------- */
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lbImg');
  var lbClose = document.getElementById('lbClose');
  var lastFocus = null;
  function openLb(src, alt) {
    lastFocus = document.activeElement;
    lbImg.src = src; lbImg.alt = alt || '';
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  }
  function closeLb() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(function () { lbImg.src = ''; }, 350);
    if (lastFocus) lastFocus.focus();
  }
  document.querySelectorAll('.gallery__item').forEach(function (it) {
    it.addEventListener('click', function () {
      openLb(it.getAttribute('data-src'), it.getAttribute('data-alt'));
    });
  });
  if (lbClose) lbClose.addEventListener('click', closeLb);
  if (lb) lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });

  /* ---------- toast ---------- */
  var toast = document.getElementById('toast');
  var toastTimer = null;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 4200);
  }

  /* ---------- order form ---------- */
  var form = document.getElementById('orderForm');
  if (form) {
    function setErr(name, msg) {
      var field = form.querySelector('[name="' + name + '"]').closest('.field');
      var err = field.querySelector('.field__err');
      if (msg) { field.classList.add('field--invalid'); err.textContent = msg; }
      else { field.classList.remove('field--invalid'); err.textContent = ''; }
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.name.value.trim();
      var phone = form.phone.value.trim();
      var item = form.item.value;
      var note = form.note.value.trim();
      var ok = true;

      if (!name) { setErr('name', 'فضلًا اكتب اسمك'); ok = false; } else setErr('name', '');
      var digits = phone.replace(/\D/g, '');
      if (!phone) { setErr('phone', 'فضلًا اكتب رقم جوالك'); ok = false; }
      else if (digits.length < 9) { setErr('phone', 'تأكد من رقم الجوال'); ok = false; }
      else setErr('phone', '');

      if (!ok) {
        var firstInvalid = form.querySelector('.field--invalid input');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var submit = document.getElementById('orderSubmit');
      submit.classList.add('is-loading');

      var order = { name: name, phone: phone, item: item, note: note, ts: Date.now() };
      try {
        var prev = JSON.parse(localStorage.getItem('smashhouse_orders') || '[]');
        prev.push(order);
        localStorage.setItem('smashhouse_orders', JSON.stringify(prev));
      } catch (err) {}

      var msg = 'السلام عليكم، حاب أطلب من سماش هاوس\n'
        + 'الاسم: ' + name + '\n'
        + 'الجوال: ' + phone + '\n'
        + 'الطلب: ' + item
        + (note ? '\nملاحظات: ' + note : '');
      var url = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg);

      setTimeout(function () {
        submit.classList.remove('is-loading');
        showToast('تم تجهيز طلبك، يفتح واتساب الآن');
        window.open(url, '_blank');
        form.reset();
      }, 600);
    });
  }
})();
