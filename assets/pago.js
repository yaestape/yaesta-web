(function(){
var C=(window.YAESTA_CONFIG||{}).pasarela||{};
var t=document.getElementById('pg-t'),d=document.getElementById('pg-d'),r=document.getElementById('pg-r'),b=document.getElementById('pg-b');
var orden=(new URLSearchParams(location.search).get('orden')||'').replace(/[^A-Za-z0-9\-]/g,'').slice(0,24);
function msg(a,c){t.textContent=a;d.textContent=c||''}
function row(k,v){var e=document.createElement('div');e.style.cssText='display:flex;justify-content:space-between;gap:12px;font-weight:600';var a=document.createElement('span'),z=document.createElement('span');a.textContent=k;z.textContent=v;e.appendChild(a);e.appendChild(z);r.appendChild(e)}
if(!orden){msg('Falta el número de pedido','Abre el enlace que te enviamos por correo o escríbenos a hola@yaesta.pe.');return}
if(!C.activa||!C.apiBase){msg('El pago con tarjeta se activa al lanzamiento','Tu pedido '+orden+' puede pagarse con QR de empresa (Yape o Plin). Te enviamos el QR al confirmar el monto.');return}
/* Flujo con pasarela (se valida con Culqi en entorno de integración antes de activar):
   1) GET apiBase/ordenes/{orden} -> {estado, monto (céntimos), moneda, descripcion, ordenPasarela}
   2) Abrir el checkout de la pasarela con la llave pública y la orden creada por el backend
   3) El estado "pagado" lo confirma el webhook en el backend; aquí solo se consulta */
fetch(C.apiBase+'/ordenes/'+encodeURIComponent(orden),{headers:{'Accept':'application/json'}}).then(function(x){if(!x.ok)throw 0;return x.json()}).then(function(o){
  if(o.estado==='pagado'){msg('Pedido '+orden+' pagado','Gracias. Tu comprobante llegará a tu correo.');return}
  msg('Pedido '+orden,o.descripcion||'');
  row('Monto a pagar','S/ '+(o.monto/100).toFixed(2));
  b.hidden=false;
  b.addEventListener('click',function(){
    function abrir(){
      if(!window.Culqi){msg('No pudimos cargar la pasarela','Intenta de nuevo o paga con QR de empresa.');return}
      Culqi.publicKey=C.publicKey;
      Culqi.settings({title:'YaEstá',currency:o.moneda||'PEN',amount:o.monto,order:o.ordenPasarela});
      Culqi.open();
      var n=0,iv=setInterval(function(){n++;fetch(C.apiBase+'/ordenes/'+encodeURIComponent(orden)).then(function(x){return x.json()}).then(function(p){if(p.estado==='pagado'){clearInterval(iv);msg('Pago confirmado','Tu pedido '+orden+' está pagado. Te enviamos tu comprobante por correo.');b.hidden=true;r.innerHTML=''}}).catch(function(){});if(n>60)clearInterval(iv)},3000)
    }
    if(window.Culqi){abrir();return}
    var s=document.createElement('script');s.src=C.checkoutScript;s.onload=abrir;s.onerror=function(){msg('No pudimos cargar la pasarela','Intenta de nuevo o paga con QR de empresa.')};document.head.appendChild(s)
  })
}).catch(function(){msg('No encontramos tu pedido','Revisa el enlace o escríbenos a hola@yaesta.pe.')});
})();
