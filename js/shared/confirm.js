/* Shared: confirmation dialog. sbConfirm({title,text,ok,cancel,danger,icon}) returns a Promise that resolves true or false. */
(function(){
  var ICONS={warn:'warning',out:'logout',trash:'delete',join:'person_add',book:'menu_book'};
  var box,res,last;
  function make(){box=document.createElement('div');box.className='cf';box.hidden=true;
    box.innerHTML='<div class="cf-box" role="alertdialog" aria-modal="true" aria-labelledby="cfT" aria-describedby="cfP"><div class="cf-ic"></div><h3 id="cfT"></h3><p id="cfP"></p><div class="cf-row"><button type="button" class="cf-no"></button><button type="button" class="cf-ok"></button></div></div>';
    document.body.append(box);
    box.querySelector('.cf-no').onclick=function(){done(false)};box.querySelector('.cf-ok').onclick=function(){done(true)};
    box.addEventListener('mousedown',function(e){if(e.target===box)done(false)});
    box.addEventListener('keydown',function(e){
      if(e.key==='Escape'){e.preventDefault();e.stopPropagation();done(false)}
      if(e.key==='Tab'){var b=[box.querySelector('.cf-no'),box.querySelector('.cf-ok')],i=b.indexOf(document.activeElement);e.preventDefault();b[(i+(e.shiftKey?-1:1)+2)%2].focus()}},true)}
  function done(v){if(!res)return;var r=res;res=null;box.hidden=true;if(last&&last.focus&&document.contains(last))last.focus();r(v)}
  window.sbConfirm=function(o){
    if(!box)make();if(res)done(false);last=document.activeElement;
    box.classList.toggle('danger',!!o.danger);
    box.querySelector('.cf-ic').innerHTML='<span class="material-symbols-rounded ic" aria-hidden="true">'+(ICONS[o.icon]||ICONS.warn)+'</span>';
    box.querySelector('h3').textContent=o.title;box.querySelector('p').textContent=o.text||'';
    box.querySelector('.cf-no').textContent=o.cancel||'Cancel';box.querySelector('.cf-ok').textContent=o.ok||'Confirm';
    box.hidden=false;box.querySelector('.cf-no').focus();
    return new Promise(function(ok){res=ok})};
})();
