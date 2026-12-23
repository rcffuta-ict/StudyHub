/* Dashboard page */
/* Set your exam end date here, e.g. '2027-01-30T17:00:00+01:00' */
var EXAM_END=(function(){var d='2027-02-22';try{d=localStorage.getItem('exam-end')||d}catch(e){}return d+'T09:00:00+01:00'})();
(function(){
  var $=function(i){return document.getElementById(i)},root=document.documentElement;
  try{if(localStorage.getItem('theme')==='dark')root.dataset.theme='dark'}catch(e){}
  $('theme').onclick=function(){
    var t=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=t;
    try{localStorage.setItem('theme',t)}catch(e){}
  };
  function menu(o){document.body.classList.toggle('open',o);$('menu').setAttribute('aria-expanded',o)}
  $('menu').onclick=function(e){e.stopPropagation();menu(true)};
  document.addEventListener('click',function(e){if(!$('side').contains(e.target))menu(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')menu(false)});
  function tick(){
    var left=Math.max(0,Math.floor((new Date(EXAM_END)-new Date())/1000))||0;
    function two(n){return String(n).padStart(2,'0')}
    $('d').textContent=Math.floor(left/86400);$('h').textContent=two(Math.floor(left/3600)%24);
    $('m').textContent=two(Math.floor(left/60)%60);$('s').textContent=two(left%60);
  }
  tick();setInterval(tick,1000);
  function headingText(h){
    if(!h)return '';
    var out='';
    [].forEach.call(h.childNodes,function(n){
      if(n.nodeType===3)out+=n.textContent;
      else if(n.nodeType===1&&!n.classList.contains('material-symbols-rounded')&&n.getAttribute('aria-hidden')!=='true')out+=n.textContent;
    });
    return out.trim();
  }
  SH.ready.then(function(d){try{if(d.cgpa!=null){var el=[].filter.call(document.querySelectorAll('.panel h2'),function(h){return headingText(h)==='CGPA'})[0].parentNode;
    el.querySelector('.stat b').textContent=d.cgpa.toFixed(2);el.querySelector('.stat span').textContent='From your calculator'}}catch(e){}});
  /* My courses: shows what you enrolled in on the Courses page */
  var NAMES={BIO:'Biology',CHE:'Chemistry',MTH:'Mathematics',PHY:'Physics'},en=[];
  SH.ready.then(function(data){
  NAMES=data.names;en=data.enrolled;
  $('st-courses').textContent=en.length;
  var box=$('my-courses'),totalPct=0;
  if(!en.length){
    box.innerHTML='<div class="empty"><span class="tile">'+'<span class="material-symbols-rounded ic" aria-hidden="true">menu_book</span>'+'</span><h3>No courses yet</h3><p>Enroll in a course and it will show up here.</p><a class="btn" href="courses.html">Browse courses</a></div>';
  }else en.forEach(function(c){
    var r=document.createElement('div'),t=document.createElement('div'),b=document.createElement('b'),m=document.createElement('small'),prog=document.createElement('div'),bar=document.createElement('div'),pct=document.createElement('span'),go=document.createElement('a');
    r.className='course';b.textContent=c;m.textContent=NAMES[c.slice(0,3)]||'Course';t.append(b,m);
    var cp=data.cp;var pc=cp[c]&&cp[c].total?Math.round(cp[c].done/cp[c].total*100):0;
    totalPct+=pc;
    prog.className='course-prog';
    bar.className='bar';bar.setAttribute('aria-label',pc+'% complete');bar.innerHTML='<i style="width:'+pc+'%"></i>';
    pct.className='pct';pct.textContent=pc+'%';
    prog.append(bar,pct);
    go.className='ghost';go.href='course.html?c='+encodeURIComponent(c);go.innerHTML='<span>'+(pc?'Continue':'View course')+'</span><span class="material-symbols-rounded ic" aria-hidden="true">chevron_right</span>';
    r.append(t,prog,go);box.append(r);
  });
  try{var op=[].filter.call(document.querySelectorAll('.panel h2'),function(h){return headingText(h)==='Overall progress'})[0].parentNode;
    op.querySelector('b').textContent=(en.length?Math.round(totalPct/en.length):0)+'%'}catch(e){}
  });
  $('buddy-x').onclick=function(e){e.stopPropagation();$('buddy').hidden=true};
})();
