/* Course page */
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

  var NAMES={BIO:'Biology',CHE:'Chemistry',MTH:'Mathematics',PHY:'Physics'},SCHOOL={BIO:'School of Life Sciences',CHE:'School of Physical Sciences',MTH:'School of Physical Sciences',PHY:'School of Physical Sciences'};
  var COLORS={BIO:'#2F5D50',CHE:'#7A2E4D',MTH:'#C2410C',PHY:'#1F3F7A'};
  function ls(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
  function lw(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  var IC={ok:'<span class="material-symbols-rounded ic" aria-hidden="true">check</span>',dn:'<span class="material-symbols-rounded ic" aria-hidden="true">keyboard_arrow_down</span>',
    play:'<span class="material-symbols-rounded ic" aria-hidden="true">smart_display</span>',
    clock:'<span class="material-symbols-rounded ic" aria-hidden="true">schedule</span>',
    list:'<span class="material-symbols-rounded ic" aria-hidden="true">format_list_bulleted</span>',
    lvl:'<span class="material-symbols-rounded ic" aria-hidden="true">bar_chart</span>'};
  var code=(new URLSearchParams(location.search).get('c')||'').toUpperCase().replace(/\s+/g,' ').trim(),pre=code.slice(0,3);
  var data=null,valid=false;
  var enrolled=[],done={};
  var wantsGroup=new URLSearchParams(location.search).get('join')==='1';
  var lessons=[];if(data)data.topics.forEach(function(t,ti){t.subs.forEach(function(s){lessons.push({t:ti,s:s})})});
  function isEn(){return enrolled.indexOf(code)>-1}
  function nDone(){return lessons.filter(function(l){return done[l.s.id]}).length}
  function sync(){SH.saveProgress(code,done,lessons.length)}
  function pct(){return lessons.length?Math.round(nDone()/lessons.length*100):0}
  function ytEmbed(v){
    v=(v||'').trim();if(!v)return null;
    var q='rel=0&modestbranding=1&iv_load_policy=3';
    if(/^[\w-]{11}$/.test(v))return{src:'https://www.youtube-nocookie.com/embed/'+v+'?'+q,kind:'video'};
    var vid=(v.match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/)([\w-]{11})/)||[])[1]||'';
    var list=(v.match(/[?&]list=([A-Za-z0-9_-]+)/)||[])[1]||'';
    if(vid&&list)return{src:'https://www.youtube-nocookie.com/embed/'+vid+'?list='+encodeURIComponent(list)+'&'+q,kind:'playlist'};
    if(vid)return{src:'https://www.youtube-nocookie.com/embed/'+vid+'?'+q,kind:'video'};
    if(list)return{src:'https://www.youtube-nocookie.com/embed/videoseries?list='+encodeURIComponent(list)+'&'+q,kind:'playlist'};
    return null;
  }
  function localCourse(){
    var map=window.SH_COURSE_VIDEOS||{},aliases=window.SH_COURSE_ALIASES||{};
    return map[code]||map[aliases[code]]||null;
  }
  function findLocalVideos(title){
    var lc=localCourse();if(!lc)return[];
    var norm=function(x){return String(x||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()};
    var t=norm(title),best=[];
    (lc.topics||[]).forEach(function(tp){
      (tp.subs||[]).forEach(function(sub){
        var st=norm(sub.title);
        if(st===t||(t&&st&&(st.indexOf(t)>-1||t.indexOf(st)>-1)))best=sub.videos||[];
      });
    });
    if(!best.length&&lc.playlist)best=[lc.playlist];
    return best;
  }
  function lessonVideos(s){
    var raw=[];
    if(Array.isArray(s.videos))raw=s.videos;
    else if(Array.isArray(s.video))raw=s.video;
    else if(s.video)raw=[s.video];
    if(!raw.length)raw=findLocalVideos(s.title);
    return raw.map(ytEmbed).filter(Boolean);
  }
  function enrichContent(content){
    if(!content)return localCourse();
    var lc=localCourse();if(!lc)return content;
    (content.topics||[]).forEach(function(tp){
      (tp.subs||[]).forEach(function(s){
        if(!s.video&&(!s.videos||!s.videos.length)){
          var found=findLocalVideos(s.title);
          if(found.length)s.videos=found;
        }
      });
    });
    return content;
  }
  function view(v){['vDetails','vLearn','vSummary','vMissing'].forEach(function(x){$(x).hidden=x!==v});window.scrollTo(0,0)}
  function titleOf(){return data?data.title:NAMES[pre]+' ('+code+')'}
  var cur=null,open={};

  /* ---- details ---- */
  function details(){
    view('vDetails');document.title=code+' – StudyHub';$('crBack').href='courses.html';$('crBack').lastChild.textContent='All courses';
    var lvl=code[4]*100,mins=lessons.reduce(function(a,l){return a+l.s.mins},0);
    $('dCover').style.background='linear-gradient(135deg,'+COLORS[pre]+',#16120E)';
    var thumb=window.SH_COURSE_THUMB?window.SH_COURSE_THUMB(code):'';
    $('dCover').innerHTML=(thumb?'<img class="cover-img" src="'+esc(thumb)+'" alt="" width="480" height="360" fetchpriority="high">':pre)+'<span>'+lvl+' Level</span>';
    $('dEye').textContent=code;$('dTitle').textContent=titleOf();$('dSub').textContent=SCHOOL[pre]+' · '+NAMES[pre];
    $('dMeta').innerHTML=data?'<span>'+IC.list+data.topics.length+' topics</span><span>'+IC.play+lessons.length+' lessons</span><span>'+IC.clock+(mins>=60?Math.floor(mins/60)+' h '+mins%60+' min':mins+' min')+'</span><span>'+IC.lvl+lvl+' Level · 3 units</span>':'<span>'+IC.lvl+lvl+' Level · 3 units</span>';
    $('dAbout').textContent=data?data.about:'The lessons for this course are being prepared. Enroll now and they will appear here as soon as they are added.';
    $('dLearn').innerHTML=data?data.learn.map(function(x){return '<li>'+IC.ok+'<span>'+esc(x)+'</span></li>'}).join(''):'<li>'+IC.clock+'<span>Learning outcomes will be added with the lessons</span></li>';
    $('dOutline').innerHTML=data?data.topics.map(function(t,i){return '<div class="ol-t"><span>Topic '+(i+1)+': '+esc(t.title)+'</span><small>'+t.subs.length+' lessons</small></div>'+t.subs.map(function(s){return '<div class="ol-l"><b>'+s.id+'</b><span>'+esc(s.title)+'</span><small>'+s.mins+' min</small></div>'}).join('')}).join(''):'<div class="empty" style="min-height:160px"><span class="tile">'+IC.list+'</span><h3>Outline coming soon</h3><p>Topics and lessons will show here.</p></div>';
    var en=isEn(),p=pct();
    $('dProg').hidden=!(en&&data);$('dBar').style.width=p+'%';$('dPct').textContent=p+'% complete · '+nDone()+' of '+lessons.length+' lessons';
    var g=$('dGo');g.disabled=false;
    if(!en){g.textContent='Enroll to start learning'}
    else if(!data){g.textContent='Lessons coming soon';g.disabled=true}
    else g.textContent=p===100?'Review course':p>0?'Continue learning':'Start learning';
    $('dUn').hidden=!en;$('dSum').hidden=!(en&&data&&p===100)}
  $('dGo').onclick=function(){
    if(!isEn())return sbConfirm({title:'Enroll in '+code+'?',text:'The course will be added to My courses and you can start learning right away.',ok:'Enroll',icon:'book'}).then(function(y){if(y)SH.enroll(code).then(function(ok){
      if(!ok)return;
      /* came here from the forum: go back to the group */
      if(wantsGroup)location.href='forum.html?join=1&c='+encodeURIComponent(code);else details()})});
    var next=lessons.find(function(l){return !done[l.s.id]})||lessons[0];learn(next.s.id,true)};
  $('dUn').onclick=function(){sbConfirm({title:'Unenroll from '+code+'?',text:'The course will leave My courses and you will leave its course group. Your progress is kept if you enroll again.',ok:'Unenroll',danger:true,icon:'out'}).then(function(y){if(y)SH.unenroll(code).then(details)})};

  /* ---- learning ---- */
  function learn(id,push){
    var l=lessons.find(function(x){return x.s.id===id})||lessons[0];cur=l;open[l.t]=true;
    if(push)history.pushState(null,'','#learn='+l.s.id);
    view('vLearn');document.title=l.s.id+' '+l.s.title+' – StudyHub';
    $('crBack').href='?c='+encodeURIComponent(code);$('crBack').lastChild.textContent='Course details';
    $('lCourse').textContent=code+' · '+data.title;paintLesson();
    var ls_=ls('cl',{});ls_[code]=l.s.id;lw('cl',ls_)}
  function renderPlayer(s,vids,idx){
    var v=vids[idx];
    $('lPlayer').innerHTML=v?'<div class="ln-frame"><iframe src="'+esc(v.src)+'" title="'+esc(s.id+' '+s.title+(vids.length>1?' ('+(v.kind==='playlist'?'Playlist ':'Video ')+(idx+1)+')':''))+'" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe><div class="ln-block ln-block-top" aria-hidden="true"></div><div class="ln-block ln-block-bl" aria-hidden="true"></div><div class="ln-block ln-block-br" aria-hidden="true"></div></div>'
      :'<div class="ln-soon"><span class="tile">'+IC.play+'</span><h3>Video coming soon</h3><p>The lecture video for this lesson has not been added yet. You can read the notes below.</p></div>';
    var bar=$('lVbar'),box=$('lVids');
    if(!v||vids.length<=1){bar.hidden=true;box.hidden=true;box.innerHTML='';return}
    bar.hidden=false;
    var vc=0,pc=0;
    box.hidden=false;
    box.innerHTML=vids.map(function(item,k){
      var lbl=item.kind==='playlist'?'Playlist '+(++pc):'Video '+(++vc);
      return '<button type="button" class="ln-vid" data-vi="'+k+'" aria-pressed="'+(k===idx)+'">'+lbl+'</button>';
    }).join('');
  }
  $('lVids').onclick=function(e){
    var b=e.target.closest('button.ln-vid');if(!b||!cur)return;
    renderPlayer(cur.s,lessonVideos(cur.s),+b.dataset.vi);
  };
  function paintLesson(){
    var l=cur,s=l.s,i=lessons.indexOf(l),vids=lessonVideos(s);
    $('lPos').textContent='Lesson '+(i+1)+' of '+lessons.length;$('lTopic').textContent='Topic '+(l.t+1)+': '+data.topics[l.t].title;$('lTitle').textContent=s.id+'  '+s.title;
    renderPlayer(s,vids,0);
    $('pN').innerHTML=s.notes.map(function(p){return '<p>'+esc(p)+'</p>'}).join('');
    $('pK').innerHTML='<ul class="kt">'+s.key.map(function(k){return '<li>'+IC.ok+'<span>'+esc(k)+'</span></li>'}).join('')+'</ul>';
    $('lPrev').disabled=i===0;var last=i===lessons.length-1;$('lNext').innerHTML=last?'<span>Finish course</span>'+IC.ok:'<span>Next lesson</span><span class="material-symbols-rounded ic" aria-hidden="true">chevron_right</span>';
    paintDone();outline()}
  function paintDone(){var d=!!done[cur.s.id],b=$('lDone');b.setAttribute('aria-pressed',d);b.lastChild.textContent=d?'Completed':'Mark as complete';
    var p=pct();$('lBar').style.width=p+'%';$('lPct').textContent=p+'%'}
  function outline(){
    var win=pct()===100?'<div class="ln-win">'+IC.ok+'<span>You have completed this course. Well done!</span></div>':'';
    $('lCount').textContent=nDone()+'/'+lessons.length;
    $('lOutline').innerHTML=win+data.topics.map(function(t,ti){var n=t.subs.filter(function(s){return done[s.id]}).length,o=!!open[ti];
      return '<button type="button" class="og-h" data-t="'+ti+'" aria-expanded="'+o+'" aria-controls="og'+ti+'"><span>Topic '+(ti+1)+': '+esc(t.title)+'</span><small>'+n+'/'+t.subs.length+'</small>'+IC.dn+'</button>'
       +'<div class="og-l" id="og'+ti+'"'+(o?'':' hidden')+'>'+t.subs.map(function(s){return '<button type="button" class="ls'+(done[s.id]?' done':'')+'" data-id="'+s.id+'"'+(s.id===cur.s.id?' aria-current="true"':'')+'><i class="ck">'+IC.ok+'</i><b>'+s.id+'</b><span>'+esc(s.title)+'<small>'+s.mins+' min'+(done[s.id]?' · completed':'')+'</small></span></button>'}).join('')+'</div>'}).join('')}
  $('lOutline').onclick=function(e){var h=e.target.closest('.og-h'),b=e.target.closest('.ls');
    if(h){open[+h.dataset.t]=h.getAttribute('aria-expanded')!=='true';outline();var n=document.querySelector('.og-h[data-t="'+h.dataset.t+'"]');n&&n.focus()}
    else if(b){history.pushState(null,'','#learn='+b.dataset.id);learn(b.dataset.id,false);$('lTitle').scrollIntoView({block:'nearest'})}};
  $('lDone').onclick=function(){var id=cur.s.id;if(done[id])delete done[id];else done[id]=1;sync();paintDone();outline()};
  $('lPrev').onclick=function(){var i=lessons.indexOf(cur);if(i>0)learn(lessons[i-1].s.id,true)};
  $('lNext').onclick=function(){var i=lessons.indexOf(cur);if(i<lessons.length-1)learn(lessons[i+1].s.id,true);else{done[cur.s.id]=1;sync();history.pushState(null,'','#summary');summary()}};
  function tab(k){var n=k==='n';$('tN').setAttribute('aria-selected',n);$('tK').setAttribute('aria-selected',!n);$('tN').tabIndex=n?0:-1;$('tK').tabIndex=n?-1:0;$('pN').hidden=!n;$('pK').hidden=n}
  $('tN').onclick=function(){tab('n')};$('tK').onclick=function(){tab('k')};
  document.querySelector('.ln-tabs').addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){var n=$('tN').getAttribute('aria-selected')==='true';tab(n?'k':'n');($(n?'tK':'tN')).focus()}});

  /* ---- course summary ---- */
  function summary(){
    view('vSummary');document.title=code+' summary – StudyHub';$('crBack').href='?c='+encodeURIComponent(code);$('crBack').lastChild.textContent='Course details';
    var mins=lessons.reduce(function(a,l){return a+l.s.mins},0),all=pct()===100;
    $('sEye').textContent=code+' · '+data.title;$('sTitle').textContent=all?'Course complete':'Course summary';
    $('sSub').textContent=all?'Well done! You finished every lesson. Here is everything you covered, ready for revision.':'You have completed '+nDone()+' of '+lessons.length+' lessons. Here is a summary of the whole course.';
    $('sL').textContent=lessons.length;$('sT').textContent=data.topics.length;$('sM').textContent=mins>=60?Math.floor(mins/60)+' h '+mins%60+' m':mins+' min';
    $('sBody').innerHTML=data.topics.map(function(t,ti){return '<section class="panel"><h2>Topic '+(ti+1)+': '+esc(t.title)+'</h2><div class="well">'+t.subs.map(function(s){return '<div class="sm-l"><div class="sm-lh"><b>'+s.id+'</b><span>'+esc(s.title)+'</span><button type="button" class="sm-go" data-id="'+s.id+'">Open lesson</button></div><ul class="kt">'+s.key.map(function(k){return '<li>'+IC.ok+'<span>'+esc(k)+'</span></li>'}).join('')+'</ul></div>'}).join('')+'</div></section>'}).join('')}
  $('sBody').onclick=function(e){var b=e.target.closest('.sm-go');if(b){history.pushState(null,'','#learn='+b.dataset.id);learn(b.dataset.id,false)}};
  $('sRev').onclick=function(){history.pushState(null,'','#learn='+lessons[0].s.id);learn(lessons[0].s.id,false)};
  $('dSum').onclick=function(){history.pushState(null,'','#summary');summary()};

  /* ---- routing: ?c=CODE shows details, #learn=1.2 shows a lesson ---- */
  function route(){
    if(!valid){view('vMissing');return}
    if(location.hash==='#summary'&&data&&isEn()){summary();return}
    var m=location.hash.match(/^#learn(?:=([\d.]+))?$/);
    if(m&&data&&isEn())learn(m[1]||(ls('cl',{})[code])||lessons[0].s.id,false);else details()}
  window.addEventListener('popstate',route);window.addEventListener('hashchange',route);
  SH.ready.then(function(d){
    enrolled=d.enrolled;done=Object.assign({},d.progress[code]);NAMES=d.names;SCHOOL=d.schools;COLORS=d.colors;
    var meta=window.SH_COURSE_META||{};
    if(meta[pre]){if(!NAMES[pre])NAMES[pre]=meta[pre].name;if(!SCHOOL[pre])SCHOOL[pre]=meta[pre].school;if(!COLORS[pre])COLORS[pre]=meta[pre].color}
    var lc=localCourse();
    valid=d.catalog.some(function(c){return c.code===code})||!!lc;
    function applyData(content){
      data=enrichContent(content);lessons=[];
      if(data)data.topics.forEach(function(t,ti){t.subs.forEach(function(s){lessons.push({t:ti,s:s})})});
      route();
    }
    if(!valid){route();return}
    if(!window.db){applyData(null);return}
    db.from('course_content').select('title,about,learn,topics').eq('course_code',code).maybeSingle().then(function(r){
      if(r.error&&!lc)alert('Could not load the lessons. Check your internet and reload.');
      applyData(r.data||null);
    });
  });
})();
