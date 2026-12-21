// Copia del progreso: mismo formato que exportar() de la app (src/state.js): {app:'rango', v, fecha, estado}.
(function(){
  var KEY='rango.v1';
  var b=document.getElementById('descargar'),aviso=document.getElementById('aviso'),ir=document.getElementById('ir');
  var p2=function(n){return (n<10?'0':'')+n};
  var hoy=function(){var d=new Date();return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())};
  var lleno=function(v){return !!v&&typeof v==='object'&&(Array.isArray(v)?v.length>0:Object.keys(v).length>0)};
  function leer(){
    var crudo=null;
    try{crudo=localStorage.getItem(KEY)}catch(e){return null}
    if(crudo){
      try{
        var e=JSON.parse(crudo);
        if(e&&typeof e==='object'&&!Array.isArray(e)){
          var ok=lleno(e.done)||(typeof e.xp==='number'&&e.xp>0)||['diario','sim','ramas','tarjetas'].some(function(k){return lleno(e[k])});
          return ok?{estado:e}:null;
        }
      }catch(x){}
    }
    var ks=[KEY+'.respaldo',KEY+'.respaldo2'];
    for(var i=0;i<ks.length;i++){var r=null;try{r=localStorage.getItem(ks[i])}catch(e){}if(r)return {crudo:r}}
    return null;
  }
  var p=leer();
  if(!p){
    b.disabled=true;aviso.hidden=false;ir.classList.add('destacado');
    return;
  }
  b.addEventListener('click',function(){
    var texto=p.estado?JSON.stringify({app:'rango',v:p.estado.v||1,fecha:hoy(),estado:p.estado}):p.crudo;
    var a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([texto],{type:'application/json'}));
    a.download='rango-progreso-'+hoy()+'.json';
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(function(){URL.revokeObjectURL(a.href)},1000);
  });
})();
