/* Shared: notifications + settings side panels, exam date, saved name, StudyBuddy card button */
(function(){
  var $=function(i){return document.getElementById(i)},root=document.documentElement;
  function get(k,d){try{var v=localStorage.getItem(k);return v===null?d:v}catch(e){return d}}
  function put(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  var DEFAULT_EXAM='2027-02-22';
  function toast(t){var e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(function(){e.classList.remove('on')},2200)}
  /* open / close */
  var openEl=null,opener=null;
  function show(d,btn){hide(true);openEl=d;opener=btn;d.classList.add('on');d.setAttribute('aria-hidden','false');$('scrim').classList.add('on');
    setTimeout(function(){var x=d.querySelector('[data-close]');x&&x.focus()},60)}
  function hide(quiet){if(!openEl)return;openEl.classList.remove('on');openEl.setAttribute('aria-hidden','true');$('scrim').classList.remove('on');
    var o=opener;openEl=opener=null;if(!quiet&&o)o.focus()}
  $('scrim').onclick=function(){hide()};
  [].forEach.call(document.querySelectorAll('[data-close]'),function(b){b.onclick=function(){hide()}});
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape')hide();
    if(e.key==='Tab'&&openEl){var f=[].filter.call(openEl.querySelectorAll('button,input,select,a[href]'),function(x){return !x.disabled});
      if(!f.length)return;var a=f[0],z=f[f.length-1];
      if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}
  });
  var bell=document.querySelector('header [aria-label="Notifications"]'),gear=document.querySelector('header [aria-label="Settings"]');
  bell.id='bell';gear.id='gear';bell.setAttribute('aria-haspopup','dialog');gear.setAttribute('aria-haspopup','dialog');
  var dot=document.createElement('span');dot.className='dot';dot.id='bdot';dot.hidden=true;bell.append(dot);
  bell.onclick=function(e){e.stopPropagation();renderN();show($('dNotif'),bell)};
  gear.onclick=function(e){e.stopPropagation();loadS();show($('dSet'),gear)};
  /* notifications */
  var ICON={
    exam:'schedule',
    forum:'chat_bubble',
    daily:'bolt',
    lib:'library_books',
    tip:'lightbulb'};
  function examDate(){return get('exam-end',DEFAULT_EXAM)}
  function daysLeft(){var d=new Date(examDate()+(examDate().length<=10?'T09:00:00':''));return Math.max(0,Math.ceil((d-new Date())/864e5))}
  function seed(){
    var n=[{id:'n1',k:'exam',t:'Exams are coming up',x:'__EXAM__',a:'Today'},
      {id:'n2',k:'forum',t:'New reply in MTH 101',x:'Tunde answered your question about limits.',a:'2h ago'},
      {id:'n3',k:'lib',t:'New past questions added',x:'PHY 101 (2023/2024 session) is now in the Library.',a:'Yesterday'},
      {id:'n4',k:'daily',t:'Time for a focus session',x:'A 25-minute session today keeps your streak going.',a:'Yesterday'},
      {id:'n5',k:'tip',t:'Try a quiz with StudyBuddy',x:'Ask StudyBuddy to quiz you on a course you are enrolled in.',a:'2 days ago'},
      {id:'n6',k:'tip',t:'Welcome to StudyHub',x:'Enroll in your courses to see them on your dashboard.',a:'3 days ago'}];
    return n.map(function(i){i.read=false;return i});
  }
  var notifs;try{notifs=JSON.parse(get('notifs','null'))}catch(e){notifs=null}
  if(!Array.isArray(notifs)){notifs=seed();put('notifs',JSON.stringify(notifs))}
  function saveN(){put('notifs',JSON.stringify(notifs))}
  function allowed(n){return get('nt-'+n.k,'1')==='1'||n.k==='tip'}
  function badge(){var c=notifs.filter(function(n){return !n.read&&allowed(n)}).length;dot.hidden=!c;dot.textContent=c>9?'9+':c;bell.setAttribute('aria-label',c?'Notifications, '+c+' unread':'Notifications')}
  function renderN(){
    var l=$('nList');l.textContent='';var list=notifs.filter(allowed);
    $('nRead').style.display=list.length?'':'none';
    if(!list.length){l.innerHTML='<div class="empty"><span class="tile"><span class="material-symbols-rounded ic" aria-hidden="true">notifications</span></span><h3>You are all caught up</h3><p>New notifications will show up here.</p></div>';return}
    list.forEach(function(n){
      var b=document.createElement('button');b.type='button';b.className='nt'+(n.read?'':' unread');
      var x=n.x==='__EXAM__'?(daysLeft()+' days to go until exams start. Make a revision plan with StudyBuddy.'):n.x;
      b.innerHTML='<span class="ti"><span class="material-symbols-rounded ic" aria-hidden="true">'+(ICON[n.k]||'notifications')+'</span></span><span><b></b><span></span><small></small></span>';
      var p=b.lastElementChild.children;p[0].textContent=n.t;p[1].textContent=x;p[2].textContent=n.a;
      b.onclick=function(){n.read=true;saveN();badge();renderN()};
      l.append(b);
    });
  }
  $('nRead').onclick=function(){notifs.forEach(function(n){n.read=true});saveN();badge();renderN()};
  badge();
  /* settings */
  function safeUrl(u){
    if(!u||typeof u!=='string')return '';
    try{var p=new URL(u,location.origin);return(p.protocol==='https:'||p.protocol==='http:')?p.href:''}catch(e){return ''}
  }
  function paintAv(el,url,name){
    if(!el)return;
    var letter=(name||'G').charAt(0).toUpperCase();
    var su=safeUrl(url);
    el.textContent='';
    if(su){
      var img=document.createElement('img');
      img.src=su;img.alt=name||'Profile photo';
      img.onerror=function(){this.remove();el.textContent=letter};
      el.append(img);
    }else el.textContent=letter;
  }
  function applyName(){var n=get('name',''),av=get('avatar_url','');var b=document.querySelector('.user summary b'),i=document.querySelector('.user summary i');
    if(b)b.textContent=n||'Guest';paintAv(i,av,n);paintAv($('sAvatarPreview'),av,n);
    var rm=$('sAvatarRemove');if(rm)rm.hidden=!av}
  applyName();
  function setTheme(t){root.dataset.theme=t;root.classList.toggle('dark',t==='dark');root.style.colorScheme=t;put('theme',t);[].forEach.call(document.querySelectorAll('[data-th]'),function(b){b.classList.toggle('on',b.dataset.th===t)})}
  function fmtExam(iso){var p=String(iso||'').slice(0,10).split('-');return p.length===3?p[1]+'/'+p[2]+'/'+p[0]:iso}
  function loadS(){
    $('sName').value=get('name','');$('sLevel').value=get('level','100 Level');
    applyName();
    var err=$('sAvatarErr');if(err){err.hidden=true;err.textContent=''}
    var ex=$('sExam'),d=examDate().slice(0,10);
    if(ex){if(ex.tagName==='INPUT')ex.value=d;else{var v=ex.querySelector('.s-ro-val');if(v)v.textContent=fmtExam(d)}}
    setTheme(root.dataset.theme==='dark'?'dark':'light');
    [].forEach.call(document.querySelectorAll('[data-n]'),function(c){c.checked=get('nt-'+c.dataset.n,'1')==='1'});
  }
  var avUp=$('sAvatarUpload'),avRm=$('sAvatarRemove'),avFile=$('sAvatarFile'),avErr=$('sAvatarErr');
  function showAvErr(msg){if(!avErr)return;avErr.textContent=msg||'';avErr.hidden=!msg}
  if(avUp&&avFile){
    avUp.onclick=function(){showAvErr('');avFile.click()};
    avFile.onchange=function(){
      var f=this.files&&this.files[0];this.value='';
      if(!f)return;
      if(['image/png','image/jpeg','image/webp'].indexOf(f.type)<0){
        return showAvErr('Please choose a PNG, JPEG, or WEBP image.');
      }
      if(f.size>2*1024*1024){
        return showAvErr('Image must be 2 MB or smaller.');
      }
      if(!window.SH||!SH.uploadAvatar)return showAvErr('Upload is unavailable offline.');
      showAvErr('');
      avUp.disabled=true;avUp.textContent='Uploading…';if(avRm)avRm.disabled=true;
      SH.uploadAvatar(f).then(function(){
        toast('Profile photo updated');
      },function(err){
        showAvErr((err&&err.message)||'Could not upload photo. Please try again.');
      }).then(function(){
        avUp.disabled=false;avUp.textContent='Upload photo';if(avRm)avRm.disabled=false;
      });
    };
  }
  if(avRm){
    avRm.onclick=function(){
      if(!window.SH||!SH.removeAvatar)return;
      var ask=window.sbConfirm
        ? sbConfirm({title:'Remove profile photo?',text:'Your profile picture will be removed and replaced with your initials.',ok:'Remove',cancel:'Cancel',danger:true,icon:'trash'})
        : Promise.resolve(false);
      ask.then(function(yes){
        if(!yes)return;
        showAvErr('');
        avRm.disabled=true;if(avUp)avUp.disabled=true;
        SH.removeAvatar().then(function(){
          toast('Profile photo removed');
        },function(err){
          showAvErr((err&&err.message)||'Could not remove photo. Please try again.');
        }).then(function(){
          avRm.disabled=false;if(avUp)avUp.disabled=false;
        });
      });
    };
  }
  $('sName').oninput=function(){put('name',this.value.trim());applyName()};
  $('sName').onchange=function(){if(!this.value.trim()){try{localStorage.removeItem('name')}catch(e){}applyName()}};
  $('sLevel').onchange=function(){put('level',this.value)};
  if($('sExam')&&$('sExam').tagName==='INPUT')$('sExam').onchange=function(){if(this.disabled||this.readOnly||!this.value)return;put('exam-end',this.value);window.EXAM_END=this.value+'T09:00:00+01:00';renderN()};
  [].forEach.call(document.querySelectorAll('[data-th]'),function(b){b.onclick=function(){setTheme(b.dataset.th)}});
  [].forEach.call(document.querySelectorAll('[data-n]'),function(c){c.onchange=function(){put('nt-'+c.dataset.n,c.checked?'1':'0');badge()}});
  $('sReset').onclick=function(){
    };
  var th=$('theme');if(th)th.addEventListener('click',function(){setTimeout(function(){[].forEach.call(document.querySelectorAll('[data-th]'),function(b){b.classList.toggle('on',b.dataset.th===root.dataset.theme)})},0)});
  /* account popover */
  var ud=document.querySelector('details.user');
  if(ud){[].forEach.call(ud.querySelectorAll('[data-pop]'),function(b){b.onclick=function(){ud.open=false;(b.dataset.pop==='set'?gear:bell).click()}});
    document.addEventListener('click',function(e){if(ud.open&&!ud.contains(e.target))ud.open=false});
    ud.addEventListener('keydown',function(e){if(e.key==='Escape'&&ud.open){ud.open=false;ud.querySelector('summary').focus();e.stopPropagation()}})}
  /* StudyBuddy card button */
  var bb=document.querySelector('.buddy-body button');
  if(bb)bb.onclick=function(){var t=$('t');if(t&&document.querySelector('.chat')){t.focus();document.querySelector('.chat').scrollIntoView({block:'nearest'})}else location.href='studybuddy.html'};
})();
