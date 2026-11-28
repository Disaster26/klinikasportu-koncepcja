(function(){
var b=document.getElementById('burger'),d=document.documentElement;
function zamknij(){d.classList.remove('menu-open');b.setAttribute('aria-expanded','false');b.setAttribute('aria-label','Otwórz menu')}
b.addEventListener('click',function(){var o=d.classList.toggle('menu-open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Zamknij menu':'Otwórz menu')});
document.querySelectorAll('#nav a').forEach(function(a){a.addEventListener('click',zamknij)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')zamknij()});
// karuzele: palec natywnie, mysz przeciaganiem, strzalki
document.querySelectorAll('.tor').forEach(function(t){
 var x0=0,s0=0,down=false,moved=false;
 t.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;moved=false;x0=e.clientX;s0=t.scrollLeft});
 window.addEventListener('pointermove',function(e){if(!down)return;var dx=e.clientX-x0;if(Math.abs(dx)>4){moved=true;t.classList.add('drag')}t.scrollLeft=s0-dx});
 window.addEventListener('pointerup',function(){if(!down)return;down=false;t.classList.remove('drag');
  var c=t.children[0];if(!c)return;var w=c.getBoundingClientRect().width+18;t.scrollTo({left:Math.round(t.scrollLeft/w)*w,behavior:'smooth'})});
 t.addEventListener('dragstart',function(e){e.preventDefault()});
});
document.querySelectorAll('.strz button').forEach(function(btn){btn.addEventListener('click',function(){
 var t=document.getElementById(btn.dataset.tor),c=t.children[0],w=c.getBoundingClientRect().width+18;
 t.scrollBy({left:w*(+btn.dataset.k),behavior:'smooth'})})});
var f=document.getElementById('form');f.addEventListener('submit',function(e){e.preventDefault();f.classList.add('wyslane')});
var ok=document.getElementById('cookies-ok');ok.addEventListener('click',function(){document.getElementById('cookies').hidden=true;try{localStorage.setItem('ks-cookies','1')}catch(e){}});
})();
