(function(){
  var h=document.documentElement;
  var t=localStorage.getItem('sr-theme'); if(t) h.setAttribute('data-theme',t);
  var l=localStorage.getItem('sr-lang')||((navigator.language||'en').slice(0,2)==='de'?'de':'en');
  h.setAttribute('data-lang',l); h.lang=l;
  document.addEventListener('DOMContentLoaded',function(){
    function sync(){document.querySelectorAll('[data-set-lang]').forEach(function(b){b.classList.toggle('on',b.dataset.setLang===h.getAttribute('data-lang'))});
      var dark=h.getAttribute('data-theme')==='dark'||(!h.getAttribute('data-theme')&&matchMedia('(prefers-color-scheme: dark)').matches);
      var tb=document.getElementById('theme'); if(tb) tb.textContent=dark?'☀️ Light':'🌙 Dark';}
    document.querySelectorAll('[data-set-lang]').forEach(function(b){b.onclick=function(){h.setAttribute('data-lang',b.dataset.setLang);h.lang=b.dataset.setLang;localStorage.setItem('sr-lang',b.dataset.setLang);sync();}});
    var tb=document.getElementById('theme'); if(tb) tb.onclick=function(){var dark=tb.textContent.indexOf('Light')>-1;var n=dark?'light':'dark';h.setAttribute('data-theme',n);localStorage.setItem('sr-theme',n);sync();};
    sync();
  });
})();
