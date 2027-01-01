// Maquettes NICRESI : comportements communs aux deux directions.
// - .revele : apparaît une seule fois, doucement, à l'arrivée à l'écran.
// - [data-etapes] : récit défilant, l'écran du téléphone suit l'étape lue.
// - [data-onglets] : sélecteur de situations ou de tâches.
// Tout reste visible et utilisable sans JavaScript et avec « réduire les animations ».
(function () {
  var doux = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');
  if (doux) document.documentElement.classList.add('anime');

  if (doux && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('vu'); io.unobserve(e.target); } });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.revele').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.revele').forEach(function (el) { el.classList.add('vu'); });
  }

  // Récit défilant : chaque étape [data-ecran] montre l'écran correspondant dans [data-telephone].
  document.querySelectorAll('[data-etapes]').forEach(function (bloc) {
    var ecrans = bloc.querySelectorAll('[data-telephone] .ecran');
    var montrer = function (n) {
      ecrans.forEach(function (ec) {
        var actif = ec.dataset.n === n;
        ec.classList.toggle('actif', actif);
        var v = ec.querySelector('video');
        if (v) { if (actif && doux) { v.currentTime = 0; v.play().catch(function () {}); } else { v.pause(); } }
      });
      bloc.querySelectorAll('[data-ecran]').forEach(function (et) { et.classList.toggle('lue', et.dataset.ecran === n); });
    };
    if ('IntersectionObserver' in window) {
      var obs = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) montrer(e.target.dataset.ecran); });
      }, { rootMargin: '-45% 0px -45% 0px' });
      bloc.querySelectorAll('[data-ecran]').forEach(function (et) { obs.observe(et); });
    }
    bloc.querySelectorAll('[data-ecran] button').forEach(function (b) {
      b.addEventListener('click', function () { montrer(b.closest('[data-ecran]').dataset.ecran); });
    });
    montrer('1');
  });

  // Onglets accessibles (flèches gauche et droite).
  document.querySelectorAll('[data-onglets]').forEach(function (bloc) {
    var tabs = [].slice.call(bloc.querySelectorAll('[role="tab"]'));
    var choisir = function (t, focus) {
      tabs.forEach(function (x) {
        var on = x === t;
        x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1;
        var p = document.getElementById(x.getAttribute('aria-controls'));
        p.hidden = !on;
        if (on) {
          p.classList.remove('entre'); void p.offsetWidth; p.classList.add('entre');
          p.querySelectorAll('video').forEach(function (v) { if (doux) { v.currentTime = 0; v.play().catch(function () {}); } });
        } else {
          p.querySelectorAll('video').forEach(function (v) { v.pause(); });
        }
      });
      if (focus) t.focus();
    };
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { choisir(t); });
      t.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault(); choisir(tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length], true);
        }
      });
    });
  });

  // Vidéos en boucle : ne jouent que visibles, jamais avec « réduire les animations ».
  if ('IntersectionObserver' in window) {
    var vo = new IntersectionObserver(function (es) {
      es.forEach(function (e) { var v = e.target; if (e.isIntersecting && doux) v.play().catch(function () {}); else v.pause(); });
    }, { threshold: 0.3 });
    document.querySelectorAll('video[data-boucle]').forEach(function (v) { vo.observe(v); });
  }
})();
