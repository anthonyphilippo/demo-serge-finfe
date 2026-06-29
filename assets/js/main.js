/* Serge Finfe — interactions de la démo */
(function(){
  // Header sticky shadow
  var header = document.querySelector('.header');
  window.addEventListener('scroll', function(){
    if(header){ header.classList.toggle('scrolled', window.scrollY > 12); }
  });

  // Menu hamburger
  var burger = document.querySelector('.burger');
  var menu = document.querySelector('.menu');
  var fab = document.querySelector('.fab-call');
  if(burger && menu){
    burger.addEventListener('click', function(){
      var open = menu.classList.toggle('open');
      burger.classList.toggle('open', open);
      if(fab){ fab.classList.toggle('hide', open); }
    });
    menu.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', function(){
        menu.classList.remove('open');
        burger.classList.remove('open');
        if(fab){ fab.classList.remove('hide'); }
      });
    });
  }

  // Reveal au scroll
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, {threshold:.12});
  document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });

  // Formulaire démo
  var form = document.querySelector('#contact-form');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var ok = document.querySelector('#form-ok');
      if(ok){ ok.style.display='block'; }
      form.reset();
    });
  }
})();
