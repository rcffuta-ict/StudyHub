/* Courses page */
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

  var C=[],COLORS={},FALLBACK_COLOR='#FF5B1F';
  var ICO={
    book:'<span class="material-symbols-rounded ic" aria-hidden="true">menu_book</span>',
    search:'<span class="material-symbols-rounded ic" aria-hidden="true">search</span>',
    dots:'<span class="material-symbols-rounded ic" aria-hidden="true">more_horiz</span>'
  };
  var LESSONS={},HAS_VIDEO={};
  var enrolled=[],cp={},view='all',page=1,PER=8;

  function isYt(u){return /(?:youtube\.com|youtu\.be)/i.test(String(u||''))}
  function topicsHaveVideo(topics){
    if(!Array.isArray(topics))return false;
    for(var i=0;i<topics.length;i++){
      var subs=topics[i]&&topics[i].subs;
      if(!Array.isArray(subs))continue;
      for(var j=0;j<subs.length;j++){
        var s=subs[j];
        if(!s)continue;
        if(isYt(s.video))return true;
        if(Array.isArray(s.videos)&&s.videos.some(isYt))return true;
      }
    }
    return false;
  }
  function addLocalVideos(){
    var map=window.SH_COURSE_VIDEOS||{},aliases=window.SH_COURSE_ALIASES||{};
    Object.keys(map).forEach(function(code){
      if(map[code]&&topicsHaveVideo(map[code].topics))HAS_VIDEO[code]=true;
    });
    Object.keys(aliases).forEach(function(a){
      var target=aliases[a];
      if(HAS_VIDEO[target])HAS_VIDEO[a]=true;
      else if(HAS_VIDEO[a])HAS_VIDEO[target]=true;
    });
  }
  function hasVideo(code){
    if(HAS_VIDEO[code])return true;
    var aliases=window.SH_COURSE_ALIASES||{};
    return !!(aliases[code]&&HAS_VIDEO[aliases[code]]);
  }

  function esc(s){
    return String(s==null?'':s).replace(/[&<>"']/g,function(c){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
    });
  }
  function pct(c){var p=cp[c];return p&&p.total?Math.round(p.done/p.total*100):0}
  function safeColor(c){
    var col=(c&&c.color)||COLORS[(c.code||'').slice(0,3)]||FALLBACK_COLOR;
    return /^#[0-9a-f]{3,8}$/i.test(col)?col:FALLBACK_COLOR;
  }
  function coverHtml(code,col){
    var thumb=window.SH_COURSE_THUMB?window.SH_COURSE_THUMB(code):'';
    var img=thumb?'<img class="cover-img" src="'+esc(thumb)+'" alt="" loading="lazy" onerror="var p=this.parentNode;if(p)p.classList.remove(\'has-thumb\');this.remove()">':'';
    return '<div class="cover'+(thumb?' has-thumb':'')+'" style="--cov:'+col+'">'+
      img+
      '<svg class="cover-art" viewBox="0 0 320 120" preserveAspectRatio="none" aria-hidden="true">'+
        '<circle cx="276" cy="24" r="64" fill="currentColor" opacity=".12"/>'+
        '<circle cx="44" cy="112" r="46" fill="currentColor" opacity=".08"/>'+
        '<path d="M0 98Q110 68 220 96T320 78V120H0Z" fill="#000" opacity=".18"/>'+
      '</svg>'+
      '<span class="cover-code">'+esc(code)+'</span>'+
    '</div>';
  }
  function closeMenus(restoreFocus){
    var open=$('list').querySelector('.cmw.open');
    if(!open)return;
    open.classList.remove('open');
    var btn=open.querySelector('.more-btn'),m=open.querySelector('.cmenu');
    if(btn){btn.setAttribute('aria-expanded','false');if(restoreFocus)btn.focus()}
    if(m)m.hidden=true;
  }
  function draw(){
    closeMenus(false);
    var qEl=document.querySelector('header .search input'),q=(qEl?qEl.value:'').trim().toLowerCase(),sort=$('sort').value,status=$('status').value,lvl=$('lvl').value;

    var items=C.filter(function(c){
      var mine=enrolled.indexOf(c.code)>-1;
      if(view==='mine'&&!mine)return false;
      if(status==='progress'&&(!mine||pct(c.code)===100))return false;
      if(status==='done'&&!(mine&&pct(c.code)===100))return false;
      if(lvl&&c.level!=lvl)return false;
      return (c.code+' '+(c.title||'')+' '+(c.dept||'')+' '+(c.school||'')).toLowerCase().indexOf(q)>-1;
    }).sort(function(a,b){
      var av=hasVideo(a.code)?0:1,bv=hasVideo(b.code)?0:1;
      if(av!==bv)return av-bv;
      if(sort==='level')return a.level-b.level||a.code.localeCompare(b.code);
      return (sort==='za'?-1:1)*a.code.localeCompare(b.code);
    });
    var pages=Math.max(1,Math.ceil(items.length/PER));page=Math.min(page,pages);
    var from=(page-1)*PER,shown=items.slice(from,from+PER);
    $('c-mine').textContent=enrolled.length;$('c-all').textContent=C.length;
    $('list').innerHTML=shown.length?'<div class="cards">'+shown.map(function(c){
      var on=enrolled.indexOf(c.code)>-1,col=safeColor(c),p=pct(c.code);
      var title=c.title||c.dept||'Course details';
      var units=c.units||3;
      var lessons=LESSONS[c.code]?LESSONS[c.code]+' lessons':'Lessons soon';
      var meta=c.level+'L · '+units+' units · '+lessons;
      var href='course.html?c='+encodeURIComponent(c.code);
      var progressHtml=on
        ?'<div class="pwrap"><div class="pbar" role="progressbar" aria-valuenow="'+p+'" aria-valuemin="0" aria-valuemax="100" aria-label="'+p+'% complete"><i style="width:'+p+'%"></i></div><small class="pmeta"><span>Progress</span><span>'+p+'%</span></small></div>'
        :'';
      var actionsHtml=on
        ?'<div class="act"><a class="go" href="'+href+'">'+(p?'Continue':'Start')+'</a><div class="cmw"><button type="button" class="more-btn" aria-haspopup="menu" aria-expanded="false" aria-label="More options for '+esc(c.code)+'">'+ICO.dots+'</button><div class="cmenu" role="menu" hidden><a role="menuitem" href="'+href+'">Course details</a><button type="button" role="menuitem" class="un" data-code="'+esc(c.code)+'">Unenroll</button></div></div></div>'
        :'<div class="act"><button type="button" class="enr" data-code="'+esc(c.code)+'">Enroll</button><a class="det" href="'+href+'">Details</a></div>';
      return '<article class="panel ccard">'+coverHtml(c.code,col)+'<div class="well info"><h3>'+esc(c.code)+'</h3><p class="ctitle">'+esc(title)+'</p><small class="cmeta">'+esc(meta)+'</small>'+progressHtml+actionsHtml+'</div></article>';
    }).join('')+'</div>'
    :'<div class="nothing empty"><span class="tile">'+(view==='mine'&&!enrolled.length?ICO.book:ICO.search)+'</span>'+
      (view==='mine'&&!enrolled.length?'<h3>No courses yet</h3><p>Browse the course catalogue to get started.</p><button type="button" class="btn" id="browse"><span>Browse courses</span><span class="material-symbols-rounded ic" aria-hidden="true">chevron_right</span></button>':'<h3>No matching courses</h3><p>Try another search or filter.</p>')+'</div>';
    var nums='';for(var i=1;i<=pages;i++)nums+='<button type="button" data-p="'+i+'"'+(i===page?' aria-current="page"':'')+'>'+i+'</button>';
    $('pager').innerHTML=pages>1?'<span>Showing '+(from+1)+' to '+(from+shown.length)+' of '+items.length+' results</span><div><button type="button" data-p="'+(page-1)+'"'+(page===1?' disabled':'')+' style="display:inline-flex;align-items:center;gap:4px"><span class="material-symbols-rounded ic" aria-hidden="true">chevron_left</span><span>Prev</span></button>'+nums+'<button type="button" data-p="'+(page+1)+'"'+(page===pages?' disabled':'')+' style="display:inline-flex;align-items:center;gap:4px"><span>Next</span><span class="material-symbols-rounded ic" aria-hidden="true">chevron_right</span></button></div>':'';
  }
  function press(box,v){[].forEach.call(box.children,function(b){b.setAttribute('aria-pressed',b.dataset.v===v)})}
  function show(v){view=v;page=1;press($('tabs'),v);draw()}
  $('tabs').onclick=function(e){var b=e.target.closest('button');if(b)show(b.dataset.v)};
  var qEl=document.querySelector('header .search input');
  if(qEl){qEl.dataset.contextual='1';qEl.addEventListener('input',function(){page=1;draw()})}
  $('sort').onchange=$('status').onchange=$('lvl').onchange=function(){page=1;draw()};
  $('pager').onclick=function(e){var b=e.target.closest('button');if(b){page=+b.dataset.p;draw();$('tabs').scrollIntoView()}};
  $('list').onclick=function(e){
    var mb=e.target.closest('.more-btn');
    if(mb){
      e.stopPropagation();
      var wrap=mb.closest('.cmw'),m=wrap.querySelector('.cmenu'),was=wrap.classList.contains('open');
      closeMenus(false);
      if(!was){
        wrap.classList.add('open');mb.setAttribute('aria-expanded','true');m.hidden=false;
        var first=m.querySelector('[role="menuitem"]');if(first)first.focus();
      }
      return;
    }
    var b=e.target.closest('button');if(!b)return;
    if(b.id==='browse')return show('all');
    var code=b.dataset.code;if(!code)return;
    closeMenus(false);
    if(b.classList.contains('un'))sbConfirm({title:'Unenroll from '+code+'?',text:'The course will leave My courses and you will leave its course group. Your progress is kept if you enroll again.',ok:'Unenroll',danger:true,icon:'out'}).then(function(y){if(y)SH.unenroll(code).then(draw)});
    else sbConfirm({title:'Enroll in '+code+'?',text:'The course will be added to My courses and you can start learning right away.',ok:'Enroll',icon:'book'}).then(function(y){if(y)SH.enroll(code).then(draw)});
  };
  document.addEventListener('click',function(e){if(!e.target.closest('.cmw'))closeMenus(false)});
  document.addEventListener('keydown',function(e){
    var open=$('list').querySelector('.cmw.open');
    if(!open)return;
    var items=[].slice.call(open.querySelectorAll('[role="menuitem"]'));
    if(e.key==='Escape'){e.preventDefault();closeMenus(true);return}
    if(e.key==='Tab'){closeMenus(false);return}
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){
      e.preventDefault();
      var idx=items.indexOf(document.activeElement);
      var next=(idx+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;
      if(items[next])items[next].focus();
    }
  });
  SH.ready.then(function(d){
    enrolled=d.enrolled;cp=d.cp;COLORS=d.colors;
    C=d.catalog.map(function(c){
      var pref=(c.code||'').slice(0,3)||'GEN';
      return{code:c.code,title:c.title||c.code,color:c.color||COLORS[pref]||FALLBACK_COLOR,school:c.school||'General Studies',dept:c.dept||pref,level:Number(c.level)||100,topics:c.topics};
    });
    d.catalog.forEach(function(c){if(c.lessons)LESSONS[c.code]=c.lessons});
    var seenCodes={};
    C.forEach(function(c){seenCodes[c.code]=true});
    var localMap=window.SH_COURSE_VIDEOS||{},localMeta=window.SH_COURSE_META||{};
    Object.keys(localMap).forEach(function(code){
      if(seenCodes[code])return;
      var lc=localMap[code],pref=code.slice(0,3),m=localMeta[pref]||{};
      var lm=code.match(/\b(\d)\d\d\b/),lvl=lm?Number(lm[1])*100:100;
      var lCount=(lc.topics||[]).reduce(function(s,t){return s+(t.subs||[]).length},0);
      if(!COLORS[pref]&&m.color)COLORS[pref]=m.color;
      C.push({code:code,title:lc.title||code,color:m.color||FALLBACK_COLOR,school:m.school||'',dept:m.name||pref,level:lvl,topics:(lc.topics||[]).length});
      if(lCount)LESSONS[code]=lCount;
      seenCodes[code]=true;
    });
    addLocalVideos();
    if(!window.db)return draw();
    return db.from('course_content').select('course_code,topics').then(function(r){
      if(!r.error&&Array.isArray(r.data)){
        r.data.forEach(function(row){
          if(row&&row.course_code&&topicsHaveVideo(row.topics))HAS_VIDEO[row.course_code]=true;
        });
        addLocalVideos();
      }
      draw();
    },function(){draw()});
  });
})();
