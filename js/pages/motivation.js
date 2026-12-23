/* Motivation page */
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
  $('buddy-x').onclick=function(e){e.stopPropagation();$('buddy').hidden=true};

  var Q=[['Commit thy works unto the Lord, and thy thoughts shall be established.','Proverbs 16:3 (KJV)'],
    ['I can do all things through Christ which strengtheneth me.','Philippians 4:13 (KJV)'],
    ['And whatsoever ye do, do it heartily, as to the Lord, and not unto men.','Colossians 3:23 (KJV)'],
    ['Study to shew thyself approved unto God, a workman that needeth not to be ashamed.','2 Timothy 2:15 (KJV)']];
  var n=Math.floor(Date.now()/864e5)%Q.length;
  function quote(){$('quote').innerHTML='“'+Q[n][0]+'”<cite>'+Q[n][1]+'</cite>'}
  $('next').onclick=function(){n=(n+1)%Q.length;quote()};quote();
  var left=1500,end=0,id=null;
  function show(){$('clock').textContent=String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0')}
  function stop(label){clearInterval(id);id=null;$('start').textContent=label}
  $('start').onclick=function(){
    if(id)return stop('Resume');
    if(!left)left=1500;end=Date.now()+left*1000;this.textContent='Pause';show();
    id=setInterval(function(){left=Math.max(0,Math.round((end-Date.now())/1000));show();if(!left)stop('Start again')},250);
  };
  $('reset').onclick=function(){stop('Start');left=1500;show()};
  var goals=[];
  function save(){SH.saveGoals(goals)}
  function draw(){var u=$('goals');u.textContent='';$('no-goals').hidden=goals.length>0;goals.forEach(function(g,i){
    var li=document.createElement('li'),c=document.createElement('input'),t=document.createElement('span'),x=document.createElement('button');
    c.type='checkbox';c.checked=g.done;c.setAttribute('aria-label','Done');t.textContent=g.text;x.type='button';x.style.display='inline-flex';x.style.alignItems='center';x.style.justifyContent='center';x.innerHTML='<span class="material-symbols-rounded ic" aria-hidden="true">close</span>';x.setAttribute('aria-label','Remove goal');
    c.onchange=function(){g.done=c.checked;save()};x.onclick=function(e){e.stopPropagation();goals.splice(i,1);save();draw()};
    li.append(c,t,x);u.append(li)})}
  $('gf').onsubmit=function(e){e.preventDefault();var v=$('gi').value.trim();if(!v)return;goals.push({text:v,done:false});$('gi').value='';save();draw()};
  SH.ready.then(function(d){goals=JSON.parse(JSON.stringify(d.goals));draw()});
})();
