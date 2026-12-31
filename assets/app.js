(function(){
var b=document.querySelector('.menu-btn'),n=document.querySelector('.nav');
if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
n.addEventListener('click',function(e){if(e.target.closest('a'))n.classList.remove('open');b.setAttribute('aria-expanded',false)})}
var els=document.querySelectorAll('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});els.forEach(function(e){io.observe(e)})}else{els.forEach(function(e){e.classList.add('in')})}
document.querySelectorAll('[data-serv]').forEach(function(a){a.addEventListener('click',function(){var s=document.getElementById('f-serv');if(s)s.value=a.getAttribute('data-serv');var d=document.getElementById('cotizar');if(d&&d.tagName==='DETAILS')d.open=true})});
if(location.hash==='#cotizar'){var dd=document.getElementById('cotizar');if(dd&&dd.tagName==='DETAILS')dd.open=true}
var f=document.getElementById('cotiza');
if(f){f.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(f);
var msg='Hola YaEstá, quiero cotizar: '+d.get('serv')+'.\nNombre: '+d.get('nombre')+'\nTeléfono: '+d.get('tel')+'\nCondominio / edificio: '+d.get('cond')+'\nDetalle: '+(d.get('det')||'-');
var wa=f.getAttribute('data-wa');
var url=wa?('https://wa.me/'+wa+'?text='+encodeURIComponent(msg)):('mailto:hola@yaesta.pe?subject='+encodeURIComponent('Cotización: '+d.get('serv'))+'&body='+encodeURIComponent(msg));
var ok=document.getElementById('f-ok');if(ok)ok.hidden=false;window.location.href=url})}
})();
(function(){
var cta=document.getElementById('cta-fijo'),hero=document.getElementById('inicio'),fin=document.querySelector('.final'),hdr=document.querySelector('.hdr');
var heroOut=!hero,finIn=false;
function upd(){if(cta)cta.classList.toggle('show',heroOut&&!finIn)}
if('IntersectionObserver' in window){
 if(hero)new IntersectionObserver(function(es){heroOut=!es[0].isIntersecting;upd()},{threshold:0}).observe(hero);
 if(fin)new IntersectionObserver(function(es){finIn=es[0].isIntersecting;upd()},{threshold:.35}).observe(fin);
}else{heroOut=true}
upd();
if(hdr){var p=document.createElement('div');p.className='prog';p.setAttribute('aria-hidden','true');hdr.appendChild(p);
 var t=false;function pr(){var h=document.documentElement.scrollHeight-innerHeight;p.style.width=(h>0?Math.min(100,scrollY/h*100):0)+'%';t=false}
 addEventListener('scroll',function(){if(!t){t=true;requestAnimationFrame(pr)}},{passive:true});pr()}
var links=[].slice.call(document.querySelectorAll('.nav a.l[href^="/#"]'));
if(links.length&&'IntersectionObserver' in window){var map={};links.forEach(function(a){var id=a.getAttribute('href').slice(2);var s=document.getElementById(id);if(s){map[id]=a;new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(l){l.classList.remove('on')});a.classList.add('on')}})},{rootMargin:'-40% 0px -55% 0px'}).observe(s)}})}
})();
