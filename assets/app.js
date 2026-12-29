(function(){
var b=document.querySelector('.menu-btn'),n=document.querySelector('.nav');
if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
n.addEventListener('click',function(e){if(e.target.closest('a'))n.classList.remove('open');b.setAttribute('aria-expanded',false)})}
var els=document.querySelectorAll('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});els.forEach(function(e){io.observe(e)})}else{els.forEach(function(e){e.classList.add('in')})}
document.querySelectorAll('[data-serv]').forEach(function(a){a.addEventListener('click',function(){var s=document.getElementById('f-serv');if(s)s.value=a.getAttribute('data-serv')})});
var f=document.getElementById('cotiza');
if(f){f.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(f);
var msg='Hola YaEstá, quiero cotizar: '+d.get('serv')+'.\nNombre: '+d.get('nombre')+'\nTeléfono: '+d.get('tel')+'\nCondominio / edificio: '+d.get('cond')+'\nDetalle: '+(d.get('det')||'-');
var wa=f.getAttribute('data-wa');
var url=wa?('https://wa.me/'+wa+'?text='+encodeURIComponent(msg)):('mailto:hola@yaesta.pe?subject='+encodeURIComponent('Cotización: '+d.get('serv'))+'&body='+encodeURIComponent(msg));
var ok=document.getElementById('f-ok');if(ok)ok.hidden=false;window.location.href=url})}
})();
