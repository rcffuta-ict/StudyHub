/* Shared: styled dropdowns that replace the browser's own select menu (the real <select> stays in sync) */
(function(){
  /* placeholder flag for the #status select; pages can override it with <script data-status-ph=""> */
  var PH=(function(c){var v=c&&c.getAttribute('data-status-ph');return v===null||v===undefined?'1':v})(document.currentScript);
  var CH='<span class="material-symbols-rounded ic" aria-hidden="true">keyboard_arrow_down</span>',OK='<span class="material-symbols-rounded ic" aria-hidden="true">check</span>';
  var list=null,cur=null;
  function close(f){if(!list)return;list.remove();list=null;if(cur){cur.t.setAttribute('aria-expanded','false');if(f)cur.t.focus()}cur=null}
  function open(d){close();cur=d;var s=d.s,t=d.t,l=document.createElement('div');l.className='dd-l';l.setAttribute('role','listbox');l.id='ddl';
    [].forEach.call(s.options,function(o,i){var b=document.createElement('button');b.type='button';b.className='dd-o'+(o.value===''&&i===0&&s.dataset.ph?' mut':'');b.setAttribute('role','option');
      b.setAttribute('aria-selected',i===s.selectedIndex);b.dataset.i=i;b.innerHTML='<span></span>'+OK;b.firstChild.textContent=o.textContent;
      b.onclick=function(){pick(d,i)};l.append(b)});
    document.body.append(l);list=l;t.setAttribute('aria-expanded','true');
    var r=t.getBoundingClientRect();
    l.style.minWidth=Math.max(160,r.width)+'px';
    l.style.maxWidth=Math.max(160,innerWidth-16)+'px';
    var h=Math.min(260,l.offsetHeight),below=innerHeight-r.bottom,up=below<h+16&&r.top>below;
    l.style.left=Math.max(8,Math.min(r.left,innerWidth-l.offsetWidth-8))+'px';
    l.style.top=up?Math.max(8,r.top-h-6)+'px':(r.bottom+6)+'px';
    var sel=l.children[s.selectedIndex]||l.children[0];sel&&(sel.classList.add('fo'),sel.scrollIntoView({block:'nearest'}));
  }
  function pick(d,i){var s=d.s;s.selectedIndex=i;close(true);sync(d);s.dispatchEvent(new Event('change',{bubbles:true}));s.dispatchEvent(new Event('input',{bubbles:true}))}
  function sync(d){var s=d.s,o=s.options[s.selectedIndex];d.lab.textContent=o?o.textContent:'';d.t.classList.toggle('ph',!!s.dataset.ph&&s.selectedIndex===0)}
  function build(s){
    if(s.closest('.dd'))return;
    var w=document.createElement('div');w.className='dd';s.parentNode.insertBefore(w,s);w.append(s);
    var t=document.createElement('button');t.type='button';t.className='dd-t';t.setAttribute('aria-haspopup','listbox');t.setAttribute('aria-expanded','false');
    var lab=document.createElement('span');t.append(lab);t.insertAdjacentHTML('beforeend',CH);
    var al=s.getAttribute('aria-label');if(al)t.setAttribute('aria-label',al);w.append(t);
    if(s.options[0]&&s.options[0].value===''&&/^(status|level|all)/i.test(s.options[0].textContent.trim())&&s.id==='status')s.dataset.ph=PH;
    var d={s:s,t:t,lab:lab};sync(d);
    t.onclick=function(e){e.preventDefault();e.stopPropagation();cur===d&&list?close(true):open(d)};
    t.onkeydown=function(e){if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();open(d)}};
    s.addEventListener('change',function(){sync(d)});
    var desc=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,'value');
    Object.defineProperty(s,'value',{get:function(){return desc.get.call(s)},set:function(v){desc.set.call(s,v);sync(d)}});
  }
  document.addEventListener('keydown',function(e){
    if(!list)return;var os=[].slice.call(list.children),i=os.findIndex(function(o){return o.classList.contains('fo')});
    if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close(true)}
    else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();var n=Math.max(0,Math.min(os.length-1,i+(e.key==='ArrowDown'?1:-1)));os.forEach(function(o){o.classList.remove('fo')});os[n].classList.add('fo');os[n].scrollIntoView({block:'nearest'})}
    else if(e.key==='Enter'||e.key===' '){if(i>-1){e.preventDefault();os[i].click()}}
    else if(e.key==='Tab')close();
    else if(e.key.length===1){var k=e.key.toLowerCase(),m=os.find(function(o,j){return j>i&&o.textContent.trim().toLowerCase().indexOf(k)===0})||os.find(function(o){return o.textContent.trim().toLowerCase().indexOf(k)===0});
      if(m){os.forEach(function(o){o.classList.remove('fo')});m.classList.add('fo');m.scrollIntoView({block:'nearest'})}}
  },true);
  document.addEventListener('click',function(e){if(list&&!list.contains(e.target))close()});
  addEventListener('resize',function(){close()});document.addEventListener('scroll',function(e){if(list&&!list.contains(e.target))close()},true);
  window.sbDropdowns=function(root){[].forEach.call((root||document).querySelectorAll('select'),build)};
  window.sbDropdowns(document);
})();
