/* Conteo de visitas sin cookies de YaEstá®. No guarda nada en el navegador, no usa identificadores
   y respeta "No rastrear". Envía solo la ruta, el sitio de origen y el tipo de pantalla. */
(function(){
  var s=document.currentScript,u=s&&s.getAttribute('data-endpoint');
  if(!u||navigator.doNotTrack==='1'||window.doNotTrack==='1')return;
  var ref='';try{ref=document.referrer?new URL(document.referrer).hostname:'';}catch(e){}
  if(ref===location.hostname)ref='';
  var d={p:location.pathname,r:ref,s:innerWidth<700?'movil':innerWidth<1100?'tablet':'escritorio'};
  var b=JSON.stringify(d);
  try{if(navigator.sendBeacon){navigator.sendBeacon(u,new Blob([b],{type:'text/plain'}));return;}}catch(e){}
  try{fetch(u,{method:'POST',body:b,keepalive:true,mode:'no-cors'});}catch(e){}
})();
