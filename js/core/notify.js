/* Real notifications for the bell. Loaded by supabase-config.js. */
(function(){
  var list=document.getElementById('nList'),bell=document.getElementById('bell'),
      dot=document.getElementById('bdot'),all=document.getElementById('nRead');
  if(!list||!bell||!dot||!all||!window.db)return;
  var rows=[],state='loading',open=bell.onclick;
  var ICON={forum:'chat_bubble',lib:'library_books'};
  function on(k){try{return localStorage.getItem('nt-'+k)!=='0'}catch(e){return true}}
  function shown(){return rows.filter(function(n){return on(n.kind)})}
  function ago(iso){
    var m=Math.floor((Date.now()-Date.parse(iso))/60000);
    if(m<1)return 'Just now';if(m<60)return m+'m ago';if(m<1440)return Math.floor(m/60)+'h ago';
    return new Date(iso).toLocaleDateString([],{day:'numeric',month:'short'});
  }
  function badge(){
    var c=shown().filter(function(n){return !n.read}).length;
    dot.hidden=!c;dot.textContent=c>9?'9+':c;bell.setAttribute('aria-label',c?'Notifications, '+c+' unread':'Notifications');
  }
  function empty(title,text){
    list.innerHTML='<div class="empty"><h3></h3><p></p></div>';
    list.querySelector('h3').textContent=title;list.querySelector('p').textContent=text;
  }
  function render(){
    var items=shown();list.textContent='';
    all.style.display=items.some(function(n){return !n.read})?'':'none';
    if(state==='loading')return empty('Loading…','');
    if(state==='error')return empty('Could not load notifications','Check your internet and reload.');
    if(!items.length)return empty('You are all caught up','New notifications will show up here.');
    items.forEach(function(n){
      var b=document.createElement('button');b.type='button';b.className='nt'+(n.read?'':' unread');
      b.innerHTML='<span class="ti"><span class="material-symbols-rounded ic" aria-hidden="true">'+(ICON[n.kind]||'notifications')+'</span></span><span><b></b><span></span><small></small></span>';
      var p=b.lastElementChild.children;p[0].textContent=n.title;p[1].textContent=n.body;p[2].textContent=ago(n.created_at);
      b.onclick=function(){mark([n]).then(function(){location.href=n.link})};
      list.append(b);
    });
  }
  function mark(items){
    var ids=items.filter(function(n){return !n.read}).map(function(n){n.read=true;return n.id});
    badge();render();
    if(!ids.length)return Promise.resolve();
    return db.from('notifications').update({read:true}).in('id',ids).then(function(){},function(){});
  }
  function load(){
    return db.auth.getSession().then(function(s){
      if(!s.data.session)return;
      return db.from('notifications').select('id,kind,title,body,link,read,created_at').order('id',{ascending:false}).limit(30).then(function(r){
        if(r.error)throw r.error;
        rows=r.data;state='ok';
      });
    }).catch(function(){if(state==='loading')state='error'}).then(function(){badge();if(list.closest('.on'))render()});
  }
  /* the on/off switches are saved on the student's account, so every device matches */
  var KEYS=['exam','forum','daily','lib'],touched=false,saving=Promise.resolve();
  function put(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  function owner(){try{return localStorage.getItem('nt-owner')}catch(e){return null}}
  function paintSwitches(){[].forEach.call(document.querySelectorAll('[data-n]'),function(c){c.checked=on(c.dataset.n)})}
  function say(text){
    var t=document.getElementById('toast');if(!t)return;
    t.textContent=text;t.classList.add('on');clearTimeout(say.t);say.t=setTimeout(function(){t.classList.remove('on')},2600);
  }
  function savePrefs(quiet){
    var prefs={};KEYS.forEach(function(k){prefs[k]=on(k)});
    saving=saving.then(function(){return db.auth.updateUser({data:{notif_prefs:prefs}})})
      .then(function(r){if(r.error)throw r.error;if(!quiet)say('Saved')})
      .catch(function(){say('Could not save to your account. Check your internet.')});
  }
  /* exam date: saved on the account too */
  var dateBox=document.getElementById('sExam'),dateTouched=false;
  function localDate(){try{return localStorage.getItem('exam-end')}catch(e){return null}}
  function saveDate(date,quiet){
    saving=saving.then(function(){return db.auth.updateUser({data:{exam_date:date}})})
      .then(function(r){if(r.error)throw r.error;if(!quiet)say('Saved')})
      .catch(function(){say('Could not save to your account. Check your internet.')});
  }
  function fmtExam(iso){var p=String(iso||'').slice(0,10).split('-');return p.length===3?p[1]+'/'+p[2]+'/'+p[0]:iso}
  function useDate(date){
    if(date)put('exam-end',date);else try{localStorage.removeItem('exam-end')}catch(e){}
    var d=date||'2027-02-22';
    window.EXAM_END=d+'T09:00:00+01:00';
    if(dateBox){if(dateBox.tagName==='INPUT')dateBox.value=d;else{var v=dateBox.querySelector('.s-ro-val');if(v)v.textContent=fmtExam(d)}}
  }
  if(dateBox&&dateBox.tagName==='INPUT')dateBox.addEventListener('change',function(){if(this.disabled||this.readOnly||!this.value)return;dateTouched=true;saveDate(this.value)});
  /* theme: saved on the account too */
  var themeTouched=false;
  function localTheme(){try{return localStorage.getItem('theme')}catch(e){return null}}
  function useTheme(t){
    var d=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;
    var val=(t==='dark'||t==='light')?t:(d?'dark':'light');
    document.documentElement.dataset.theme=val;
    document.documentElement.classList.toggle('dark',val==='dark');
    document.documentElement.style.colorScheme=val;
    if(t)put('theme',val);else try{localStorage.removeItem('theme')}catch(e){}
    [].forEach.call(document.querySelectorAll('[data-th]'),function(b){b.classList.toggle('on',b.dataset.th===val)});
  }
  function saveTheme(t,quiet){
    var val=t==='dark'?'dark':'light';
    saving=saving.then(function(){return db.auth.updateUser({data:{theme:val}})})
      .then(function(r){if(r.error)throw r.error;if(!quiet)say('Saved')})
      .catch(function(){say('Could not save to your account. Check your internet.')});
  }
  [].forEach.call(document.querySelectorAll('[data-th]'),function(b){
    b.addEventListener('click',function(){themeTouched=true;saveTheme(b.dataset.th)});
  });
  var thBtn=document.getElementById('theme');
  if(thBtn)thBtn.addEventListener('click',function(){
    setTimeout(function(){themeTouched=true;saveTheme(document.documentElement.dataset.theme==='dark'?'dark':'light')},0);
  });
  function loadPrefs(){
    db.auth.getUser().then(function(r){
      var user=r.data&&r.data.user;if(!user)return;
      var meta=user.user_metadata||{},last=owner(),mine=!last||last===user.id;
      put('nt-owner',user.id);
      /* nothing saved yet: keep this device's choices, unless they belong to another student */
      if(!themeTouched){
        if(meta.theme==='light'||meta.theme==='dark')useTheme(meta.theme);
        else if(!mine)useTheme(null);
        else if(localTheme())saveTheme(localTheme(),true);
      }
      if(!dateTouched){
        if(meta.exam_date)useDate(meta.exam_date);
        else if(!mine)useDate(null);
        else if(localDate())saveDate(localDate(),true);
      }
      if(touched)return;
      var saved=meta.notif_prefs;
      if(!saved&&mine)return savePrefs(true);
      KEYS.forEach(function(k){put('nt-'+k,saved&&saved[k]===false?'0':'1')});
      paintSwitches();badge();if(list.closest('.on'))render();
    }).catch(function(){});
  }
  /* keep the page's own open/close behaviour, then show the real list */
  bell.onclick=function(e){open.call(this,e);render();load()};
  all.onclick=function(){mark(shown())};
  [].forEach.call(document.querySelectorAll('[data-n]'),function(c){c.addEventListener('change',function(){touched=true;put('nt-'+c.dataset.n,c.checked?'1':'0');badge();savePrefs()})});
  try{localStorage.removeItem('notifs')}catch(e){}
  badge();load();loadPrefs();
  setInterval(function(){if(!document.hidden)load()},60000);
})();