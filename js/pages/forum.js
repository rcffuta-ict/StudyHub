/* Forum page */
(function(){
  var $=function(i){return document.getElementById(i)},root=document.documentElement;
  $('theme').onclick=function(){
    var t=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=t;root.classList.toggle('dark',t==='dark');root.style.colorScheme=t;
    try{localStorage.setItem('theme',t)}catch(e){}
  };
  function menu(o){document.body.classList.toggle('open',o);$('menu').setAttribute('aria-expanded',o)}
  $('menu').onclick=function(e){e.stopPropagation();menu(true)};
  document.addEventListener('click',function(e){if(!$('side').contains(e.target))menu(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')menu(false)});
  $('buddy-x').onclick=function(e){e.stopPropagation();$('buddy').hidden=true};

  /* ---- Course groups and live messages ---- */
  var NAMES={BIO:'Biology',CHE:'Chemistry',MTH:'Mathematics',PHY:'Physics'},COLORS={BIO:'#2F5D50',CHE:'#7A2E4D',MTH:'#C2410C',PHY:'#1F3F7A'};
  var codes=[];Object.keys(NAMES).forEach(function(k){['101','102','201','202','301','302'].forEach(function(n){codes.push(k+' '+n)})});
  var joined=[],enrolled=[],rows={},closed={},cur,me,shown,params=new URLSearchParams(location.search);
  var memberCount={},unread={},readAt={};
  try{readAt=JSON.parse(localStorage.getItem('forum-read')||'{}')}catch(e){}
  function saveRead(){try{localStorage.setItem('forum-read',JSON.stringify(readAt))}catch(e){}}
  function markRead(c){
    var listRows=rows[c]||[],maxId=listRows.reduce(function(n,x){return Math.max(n,x.id)},0);
    if(maxId&&(readAt[c]||0)<maxId){readAt[c]=maxId;saveRead()}
    if(unread[c]){unread[c]=0;list()}
  }
  try{localStorage.removeItem('chats')}catch(e){} /* old browser-only messages */
  function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e}
  function ico(name,cls){var s=document.createElement('span');s.className='material-symbols-rounded '+(cls||'ic');s.setAttribute('aria-hidden','true');s.textContent=name;return s}
  function empty(d,title,text){var b=el('div','empty'),t=el('span','tile');t.append(ico(d));b.append(t,el('h3','',title),el('p','',text));return b}
  function list(){
    var qEl=document.querySelector('header .search input'),q=(qEl?qEl.value:'').trim().toLowerCase(),box=$('rooms');box.textContent='';
    var found=codes.filter(function(c){return joined.indexOf(c)>-1&&(c+' '+NAMES[c.slice(0,3)]).toLowerCase().indexOf(q)>-1});
    found.forEach(function(c){
      var b=el('button'),i=el('span','badge',c.slice(0,3)),t=el('span','rm-txt');b.type='button';i.style.background=COLORS[c.slice(0,3)];
      t.append(el('b','',c),el('small','',NAMES[c.slice(0,3)]));b.append(i,t);
      if(unread[c]>0)b.append(el('span','unread',unread[c]>99?'99+':String(unread[c])));
      if(c===cur)b.setAttribute('aria-current','true');
      b.onclick=function(e){e.stopPropagation();cur=c;$('forum').classList.add('chatting');draw()};
      box.append(b);
    });
    if(!box.children.length)box.append(empty('search',joined.length?'No matching groups':'No joined groups yet',joined.length?'Try a different course code.':'Tap + Explore All Groups to join a course group.'));
  }
  function drawExplore(){
    var q=($('exploreSearch').value||'').trim().toLowerCase(),box=$('exploreList');box.textContent='';
    var found=codes.filter(function(c){return (c+' '+NAMES[c.slice(0,3)]).toLowerCase().indexOf(q)>-1});
    if(!found.length){box.append(empty('search','No courses found','Try a different course code or name.'));return}
    found.forEach(function(c){
      var k=c.slice(0,3),mine=isMember(c),isCl=isClosed(c),row=el('div','em-item'),badge=el('span','badge',k),info=el('div','em-info'),act=el('button','em-act'+(mine?' joined':''),mine?'Open':(isCl?'Closed':'Join'));
      badge.style.background=COLORS[k]||'#FF5B1F';info.append(el('b','',c),el('small','',(NAMES[k]||k)+(isCl?' · Closed':'')));act.type='button';
      if(isCl&&!mine)act.disabled=true;
      act.onclick=function(){
        $('exploreModal').close();
        if(mine){cur=c;$('forum').classList.add('chatting');draw()}
        else askJoin(c);
      };
      row.append(badge,info,act);box.append(row);
    });
  }
  function openExplore(){
    $('exploreSearch').value='';drawExplore();
    $('exploreModal').showModal();$('exploreSearch').focus();
  }
  $('exploreAllBtn').onclick=openExplore;
  $('exploreClose').onclick=function(){$('exploreModal').close()};
  $('exploreSearch').addEventListener('input',drawExplore);
  $('exploreModal').addEventListener('click',function(e){if(e.target===this)this.close()});

  /* ---- messages from Supabase ---- */
  function isMember(c){return joined.indexOf(c)>-1}
  function isClosed(c){return !!closed[c]}
  function merge(c,incoming){
    var all=rows[c]||[],seen={};all.forEach(function(x){seen[x.id]=1});
    incoming.forEach(function(x){if(!seen[x.id]){all.push(x);seen[x.id]=1}});
    rows[c]=all.sort(function(a,b){return a.id-b.id});
  }
  var failed={},gone={};
  var starred={},starOnly=false,stars={},pins={},quotes={},replyTo=null;
  function forget(id){
    gone[id]=true;
    [rows,stars].forEach(function(set){Object.keys(set).forEach(function(c){set[c]=set[c].filter(function(x){return x.id!==id})})});
    Object.keys(pins).forEach(function(c){pins[c]=pins[c].filter(function(p){return p.message_id!==id})});
    if(replyTo&&replyTo.id===id)setReply(null);
    delete quotes[id];
  }
  function notice(text){
    var old=document.querySelector('.notice');if(old)old.remove();
    var n=el('div','notice',text);n.setAttribute('role','status');document.body.append(n);setTimeout(function(){n.remove()},2500);
  }
  /* run a database request, then do something; show a message if it fails */
  function attempt(request,done,what){
    request.then(function(r){
      /* 23505 means it was already done */
      if(r.error&&r.error.code!=='23505')throw r.error;
      done(r);
    }).catch(function(err){alert('Could not '+what+': '+((err&&err.message)||'check your internet and try again'))});
  }
  function summary(x){return x.body||(x.files&&x.files.length?(x.files[0].img?'📷 Photo':'📎 '+x.files[0].name):'Message')}

  function setReply(x){
    replyTo=x;var box=$('replying');box.textContent='';box.hidden=!x;
    if(!x)return;
    var line=el('span'),close=el('button');line.append(el('b','',x.user_id===me?'You':x.sender_name),document.createTextNode(summary(x)));
    close.type='button';close.setAttribute('aria-label','Cancel reply');close.style.display='inline-flex';close.style.alignItems='center';close.style.justifyContent='center';close.append(ico('close'));close.onclick=function(){setReply(null)};
    box.append(line,close);$('text').focus();
  }
  function copy(text){
    function old(){
      var t=document.createElement('textarea');t.value=text;t.style.position='fixed';t.style.opacity=0;document.body.append(t);t.select();
      var ok=false;try{ok=document.execCommand('copy')}catch(e){}t.remove();notice(ok?'Message copied':'Could not copy');
    }
    if(navigator.clipboard)navigator.clipboard.writeText(text).then(function(){notice('Message copied')},old);else old();
  }
  function isPinned(x){return (pins[x.course_code]||[]).some(function(p){return p.message_id===x.id})}
  function loadPins(c){
    if(!isMember(c))return;
    db.from('message_pins').select('message_id,created_at,messages(id,course_code,user_id,sender_name,body,files)').eq('course_code',c).order('created_at',{ascending:false}).then(function(r){
      if(r.error)return;
      pins[c]=r.data.filter(function(p){return p.messages&&!gone[p.message_id]});
      if(c===cur)paintPins();
    });
  }
  var pinAt=0;
  function paintPins(){
    var box=$('pins'),all=isMember(cur)?(pins[cur]||[]):[];box.textContent='';box.hidden=!all.length;
    if(!all.length)return;
    pinAt%=all.length;
    var p=all[pinAt],go=el('button','go',p.messages.sender_name+': '+summary(p.messages));go.type='button';
    /* tapping shows that message, then moves on to the next pin */
    go.onclick=function(){var id=p.message_id;pinAt++;paintPins();jump(id)};
    box.append(ico(PIN),go);if(all.length>1)box.append(el('small','',(pinAt+1)+' of '+all.length));
  }
  function pin(x){
    var c=x.course_code,on=isPinned(x);
    attempt(on?db.from('message_pins').delete().eq('message_id',x.id):db.from('message_pins').insert({message_id:x.id,course_code:c}),
      function(){pinAt=0;notice(on?'Message unpinned':'Message pinned for the group');loadPins(c)},on?'unpin':'pin');
  }
  function star(x){
    var on=!!starred[x.id];
    attempt(on?db.from('message_stars').delete().eq('message_id',x.id):db.from('message_stars').insert({message_id:x.id}),function(){
      starred[x.id]=!on;notice(on?'Star removed':'Message starred');
      if(starOnly&&on)stars[x.course_code]=(stars[x.course_code]||[]).filter(function(y){return y.id!==x.id});
      paint();
    },on?'remove the star':'star');
  }
  function loadStars(c){
    db.from('messages').select(FIELDS.replace('message_stars(','message_stars!inner(')).eq('course_code',c).order('id',{ascending:false}).limit(100).then(function(r){
      if(r.error)return notice('Could not load starred messages');
      stars[c]=r.data.filter(visible).sort(function(p,q){return p.id-q.id});
      fetchAvatars(stars[c]);
      if(c===cur)paint();
    });
  }
  function showStarred(on){
    starOnly=on;$('starred').setAttribute('aria-pressed',on);shown=null;paint();
    if(on&&isMember(cur))loadStars(cur);
  }
  function closeRoomMenu(){$('roomMenu').hidden=true;$('roomMore').setAttribute('aria-expanded',false)}
  $('roomMore').onclick=function(e){e.stopPropagation();var open=$('roomMenu').hidden;$('roomMenu').hidden=!open;this.setAttribute('aria-expanded',open)};
  document.addEventListener('click',function(e){if(!e.target.closest('.room-more-wrap'))closeRoomMenu()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeRoomMenu()});
  $('starred').onclick=function(){closeRoomMenu();showStarred(!starOnly)};

  function jump(id){
    if(starOnly)showStarred(false);
    var n=$('msgs').querySelector('[data-id="'+id+'"]');
    if(!n)return notice('That message is not on this page any more');
    n.scrollIntoView({block:'center'});n.classList.remove('flash');void n.offsetWidth;n.classList.add('flash');
  }
  /* the original of a reply, fetched if it is older than what is on screen */
  function original(c,id){
    var found=(rows[c]||[]).filter(function(y){return y.id===id})[0];
    if(found)return found;
    if(quotes[id]!==undefined)return quotes[id];
    quotes[id]=null;
    db.from('messages').select('id,user_id,sender_name,body,files').eq('id',id).then(function(r){
      if(!r.error&&r.data[0]){quotes[id]=r.data[0];paint()}
    });
    return null;
  }

  function deleteForMe(x){
    attempt(db.from('message_hides').insert({message_id:x.id}),function(){forget(x.id);paint()},'delete');
  }
  function deleteForAll(x){
    attempt(db.from('messages').delete().eq('id',x.id).select('id'),function(r){
      if(!r.data.length)return alert('Could not delete: you may have left this group.');
      if(x.files&&x.files.length)db.storage.from('forum-files').remove(x.files.map(function(f){return f.path}));
      forget(x.id);paint();
    },'delete');
  }
  function remove(x){
    if(x.user_id!==me)return sbConfirm({title:'Delete for me?',text:'This message will be hidden from you only. Others in the group will still see it.',ok:'Delete for me',danger:true,icon:'trash'}).then(function(y){if(y)deleteForMe(x)});
    /* your own message: choose who it disappears for */
    openMenu([
      {label:'Delete for everyone',icon:TRASH,red:true,run:function(){sbConfirm({title:'Delete for everyone?',text:'This message will be removed for all members of the group.',ok:'Delete for everyone',danger:true,icon:'trash'}).then(function(y){if(y)deleteForAll(x)})}},
      {label:'Delete for me',icon:TRASH,run:function(){deleteForMe(x)}},
      {label:'Cancel',icon:'close',run:function(){}}
    ],null,true);
  }
  function report(x){
    sbConfirm({title:'Report this message?',text:'The message will be sent to the StudyHub team to review. '+x.sender_name+' will not be told.',ok:'Report',danger:true,icon:'warn'}).then(function(y){
      if(y)attempt(db.from('message_reports').insert({message_id:x.id}),function(){notice('Report sent. Thank you.')},'report');
    });
  }

  /* ---- the message menu ---- */
  var PIN='push_pin',TRASH='delete',
      STAR='star',
      TICKS='done_all',
      DL='download';
  var shade,menuBox;
  function closeMenu(){if(shade){shade.remove();menuBox.remove();shade=menuBox=null}}
  function openMenu(items,at,dim){
    closeMenu();
    shade=el('div','shade'+(dim?' dim':''));menuBox=el('div','actions');menuBox.setAttribute('role','menu');
    var armed=false; /* ignore the finger lifting after a long press */
    shade.onpointerdown=function(){armed=true};shade.onclick=function(e){e.stopPropagation();if(armed)closeMenu()};
    shade.oncontextmenu=function(e){e.preventDefault()};
    items.forEach(function(i){
      var b=el('button',i.red?'red':'');b.type='button';b.setAttribute('role','menuitem');b.append(ico(i.icon),document.createTextNode(i.label));
      b.onclick=function(e){e.stopPropagation();closeMenu();i.run()};menuBox.append(b);
    });
    document.body.append(shade,menuBox);
    var w=menuBox.offsetWidth,h=menuBox.offsetHeight,x=at?at.x:(innerWidth-w)/2,y=at?at.y:(innerHeight-h)/2;
    if(y+h>innerHeight-8)y=at&&at.top!==undefined?at.top-h:innerHeight-h-8;
    menuBox.style.left=Math.max(8,Math.min(x,innerWidth-w-8))+'px';menuBox.style.top=Math.max(8,y)+'px';
    menuBox.firstChild.focus({preventScroll:true});
  }
  document.addEventListener('keydown',function(e){
    if(!menuBox)return;
    if(e.key==='Escape')closeMenu();
    else if(e.key==='ArrowDown'||e.key==='ArrowUp'){
      e.preventDefault();var all=[].slice.call(menuBox.children),i=all.indexOf(document.activeElement);
      all[(i+(e.key==='ArrowDown'?1:all.length-1))%all.length].focus();
    }
  });
  window.addEventListener('resize',closeMenu);
  function actionsFor(x,at,dim){
    var items=[{label:'Reply',icon:'reply',run:function(){setReply(x)}}];
    if(x.body)items.push({label:'Copy',icon:'content_copy',run:function(){copy(x.body)}});
    items.push({label:isPinned(x)?'Unpin':'Pin',icon:PIN,run:function(){pin(x)}},
               {label:starred[x.id]?'Unstar':'Star',icon:STAR,run:function(){star(x)}},
               {label:'Delete',icon:TRASH,run:function(){remove(x)}});
    if(x.user_id!==me)items.push({label:'Report',icon:'flag',red:true,run:function(){report(x)}});
    openMenu(items,at,dim);
  }
  /* phones: press and hold, or swipe right to reply. Computers: arrow or reply icon on hover, or right-click. */
  function attach(b,x){
    var timer,from,held=false,swiping=false,dx=0,buzzed=false;
    function below(){var r=b.getBoundingClientRect();return {x:x.user_id===me?r.right-190:r.left,y:r.bottom+6,top:r.top-6}}
    function stop(){clearTimeout(timer)}
    function resetSwipe(){if(!swiping)return;swiping=false;dx=0;buzzed=false;b.style.transition='transform .18s ease-out';b.style.transform=''}
    b.addEventListener('pointerdown',function(e){
      held=false;swiping=false;dx=0;buzzed=false;stop();
      if(e.pointerType==='mouse')return;
      from={x:e.clientX,y:e.clientY};
      timer=setTimeout(function(){held=true;if(navigator.vibrate)navigator.vibrate(15);actionsFor(x,below(),true)},450);
    });
    b.addEventListener('pointermove',function(e){
      if(!from)return;
      var mx=e.clientX-from.x,my=e.clientY-from.y;
      if(Math.abs(mx)+Math.abs(my)>12)stop();
      if(!swiping&&mx>14&&mx>Math.abs(my)*1.4){swiping=true;stop()}
      if(swiping){
        dx=Math.max(0,Math.min(72,mx));
        b.style.transition='none';b.style.transform='translateX('+dx+'px)';
        if(dx>=48&&!buzzed){buzzed=true;if(navigator.vibrate)navigator.vibrate(12)}
      }
    });
    ['pointerup','pointercancel'].forEach(function(n){b.addEventListener(n,function(){
      stop();from=null;
      if(swiping){var fire=n==='pointerup'&&dx>=48;resetSwipe();if(fire)setReply(x)}
    })});
    b.addEventListener('pointerleave',function(){stop()});
    b.addEventListener('click',function(e){if(held){e.preventDefault();e.stopPropagation();held=false}},true);
    b.addEventListener('contextmenu',function(e){
      e.preventDefault();stop();
      if(menuBox)return;
      if(matchMedia('(pointer:coarse)').matches){held=true;actionsFor(x,below(),true)}else actionsFor(x,{x:e.clientX,y:e.clientY},false);
    });
    var more=el('button','more');more.type='button';more.setAttribute('aria-label','Message options');more.append(ico('keyboard_arrow_down'));
    more.onclick=function(e){e.stopPropagation();var r=more.getBoundingClientRect();actionsFor(x,{x:r.right-190,y:r.bottom+4,top:r.top-4},false)};
    b.append(more);
  }
  /* message text, with tagged names highlighted */
  function write(box,text,tags){
    var names=(tags||[]).map(function(t){return '@'+t.name}).sort(function(p,q){return q.length-p.length});
    while(text){
      var at=-1,hit='';
      names.forEach(function(n){var i=text.indexOf(n);if(i>-1&&(at<0||i<at)){at=i;hit=n}});
      if(at<0){box.append(document.createTextNode(text));return}
      if(at)box.append(document.createTextNode(text.slice(0,at)));
      box.append(el('span','tag',hit));text=text.slice(at+hit.length);
    }
  }
  var FIELDS='id,course_code,user_id,sender_name,body,files,mentions,reply_to,created_at,message_hides(message_id),message_stars(message_id)';
  var avUrls={};
  function fetchAvatars(list){
    if(!window.db||!list||!list.length)return;
    var missing=[];
    list.forEach(function(m){if(m.user_id&&avUrls[m.user_id]===undefined&&missing.indexOf(m.user_id)<0)missing.push(m.user_id)});
    if(!missing.length)return;
    missing.forEach(function(id){avUrls[id]=''});
    db.rpc('profile_avatars',{user_ids:missing}).then(function(r){
      if(r.error||!r.data)return;
      var changed=false;
      r.data.forEach(function(p){if(p.avatar_url){avUrls[p.id]=p.avatar_url;changed=true}});
      if(changed)paint();
    },function(){});
  }
  function load(c){
    if(!isMember(c))return;
    db.from('messages').select(FIELDS).eq('course_code',c).order('id',{ascending:false}).limit(100).then(function(r){
      failed[c]=r.error?(['PGRST205','PGRST200','42703'].indexOf(r.error.code)>-1?'Run supabase-setup-3, 4 and 5 .sql files in Supabase, then reload.':'Check your internet and reload.'):'';
      if(!r.error){
        var newest=r.data.reduce(function(n,x){return Math.max(n,x.id)},0);
        /* keep only live arrivals that are newer than this answer */
        rows[c]=(rows[c]||[]).filter(function(x){return x.id>newest&&!gone[x.id]});
        merge(c,r.data.filter(visible));
        fetchAvatars(rows[c]);
        if(c===cur)markRead(c);
      }
      if(c===cur)paint();
    });
    loadPins(c);if(starOnly&&c===cur)loadStars(c);
  }
  function loadUnreads(){
    if(!joined.length)return;
    db.from('messages').select('id,course_code,user_id').in('course_code',joined).order('id',{ascending:false}).limit(200).then(function(r){
      if(r.error||!r.data)return;
      var latest={},counts={};
      r.data.forEach(function(m){
        if(!latest[m.course_code]||m.id>latest[m.course_code])latest[m.course_code]=m.id;
        if(readAt[m.course_code]!==undefined&&m.id>readAt[m.course_code]&&m.user_id!==me&&m.course_code!==cur){
          counts[m.course_code]=(counts[m.course_code]||0)+1;
        }
      });
      joined.forEach(function(c){
        if(readAt[c]===undefined&&latest[c]){readAt[c]=latest[c]}
        unread[c]=counts[c]||0;
      });
      saveRead();list();
    });
  }
  /* note which of these this student has starred, and leave out hidden or deleted ones */
  function visible(x){
    if(x.message_stars)starred[x.id]=x.message_stars.length>0;
    return !(x.message_hides&&x.message_hides.length)&&!gone[x.id];
  }
  /* shared files are private, so each one needs a temporary link */
  var links={};
  function linkFor(a){
    var k=links[a.path];
    if(k&&(k.pending||Date.now()-k.at<50*60000))return k.url||'';
    links[a.path]={pending:true};
    db.storage.from('forum-files').createSignedUrl(a.path,3600,a.img?undefined:{download:a.name}).then(function(r){
      links[a.path]={url:r.data?r.data.signedUrl:'',at:Date.now()};
      if(r.data)paint();
    });
    return '';
  }
  var AV_PAL=['#2F5D50','#7A2E4D','#C2410C','#1F3F7A','#6D28D9','#0F766E','#B45309'];
  function avColor(id,name){
    var s=String(id||name||''),h=0;
    for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;
    return AV_PAL[Math.abs(h)%AV_PAL.length];
  }
  function initials(name){
    var parts=(name||'U').trim().split(/\s+/);
    return (parts[0][0]+(parts[1]?parts[1][0]:'')).toUpperCase();
  }
  function when(iso){
    return new Date(iso).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
  }
  function dayKey(iso){
    var d=new Date(iso);return d.getFullYear()+'-'+d.getMonth()+'-'+d.getDate();
  }
  function dayLabel(iso){
    var d=new Date(iso),now=new Date(),y=new Date(now);
    y.setDate(now.getDate()-1);
    if(d.toDateString()===now.toDateString())return 'Today';
    if(d.toDateString()===y.toDateString())return 'Yesterday';
    var opts={month:'long',day:'numeric'};
    if(d.getFullYear()!==now.getFullYear())opts.year='numeric';
    return d.toLocaleDateString([],opts);
  }
  function paint(){
    var qEl=document.querySelector('header .search input'),q=(qEl?qEl.value:'').trim().toLowerCase();
    var mine=isMember(cur),m=$('msgs'),raw=mine?(starOnly?stars:rows)[cur]:null;
    var all=(raw&&q)?raw.filter(function(x){
      var txt=((x.sender_name||'')+' '+(x.body||'')+' '+(x.files||[]).map(function(f){return f.name||''}).join(' ')).toLowerCase();
      return txt.indexOf(q)>-1;
    }):raw;
    /* stay where the reader is, unless they were already at the bottom */
    var bottom=shown!==cur||m.scrollHeight-m.scrollTop-m.clientHeight<80,top=m.scrollTop;
    shown=cur;m.textContent='';paintPins();
    var CHAT='forum';
    if(!mine)m.append(empty(CHAT,'Members only','Join the group to see the conversation.'));
    else if(!raw)m.append(empty(CHAT,failed[cur]?'Could not load messages':'Loading messages…',failed[cur]||''));
    else if(!all.length)m.append(q&&raw.length?empty(CHAT,'No matching posts','Try a different search.'):(starOnly?empty(STAR,'No starred messages','Long-press or right-click a message, then choose Star.'):empty(CHAT,'No messages yet','Start the conversation for '+cur+'.')));
    else{var lastDay='',prev=null;all.forEach(function(x){
      var dk=dayKey(x.created_at),sameDay=dk===lastDay;
      if(!sameDay){lastDay=dk;m.append(el('div','day-sep',dayLabel(x.created_at)))}
      var own=x.user_id===me,tagged=(x.mentions||[]).some(function(t){return t.id===me}),cont=sameDay&&prev&&prev.user_id===x.user_id;
      var b=el('div','msg'+(own?' me':'')+(tagged?' tagged':'')+(own&&cont?' cont':''));
      b.dataset.id=x.id;
      if(!own){
        var mh=el('div','mhead');
        mh.append(el('b','',x.sender_name));b.append(mh);
      }
      if(x.reply_to&&!gone[x.reply_to]){
        var o=original(cur,x.reply_to),q=el('button','quote');q.type='button';
        if(o){q.append(el('b','',(o.user_id===me?'You':o.sender_name)+':'),el('span','qtxt',summary(o)));q.onclick=function(id){return function(){jump(id)}}(o.id)}
        else q.append(el('span','qtxt','Original message'));
        b.append(q);
      }
      var hasFiles=x.files&&x.files.length;
      if(hasFiles&&x.body)write(b,x.body,x.mentions);
      (x.files||[]).forEach(function(a){
        var url=linkFor(a);
        if(a.img&&url){var im=el('img','att-img');im.alt=a.name;if(bottom)im.onload=function(){m.scrollTop=m.scrollHeight};im.src=url;im.onclick=function(){im.classList.toggle('big')};b.append(im)}
        else{var ext=(a.name.split('.').pop()||'FILE').slice(0,4).toUpperCase(),c=el(url?'a':'div','att-file'),ic,t=el('span'),n=el('span','n',a.name);
          if(ext==='PDF'){ic=el('span','fi-pdf');ic.innerHTML='<svg class="pdf-ic" viewBox="0 0 32 38" aria-hidden="true"><path d="M4 2h16l8 8v24a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="#DC2626"/><path d="M20 2v6a2 2 0 0 0 2 2h6z" fill="#FCA5A5" opacity=".72"/><text x="15" y="25.5" text-anchor="middle" fill="#fff" font-size="9.5" font-weight="800" font-family="Inter,system-ui,sans-serif" letter-spacing=".3">PDF</text></svg>'}
          else ic=el('span','fi',ext);
          if(url){c.href=url;c.target='_blank';c.rel='noopener'}t.append(n,el('small','',fmt(a.size)));c.append(ic,t);
          var dl=el('span','att-dl');dl.append(ico(DL));c.append(dl);
          b.append(c)}
      });
      var foot=el('small','mfoot');
      if(isPinned(x))foot.append(ico(PIN));
      if(starred[x.id])foot.append(ico(STAR));
      foot.append(document.createTextNode(when(x.created_at)));
      if(own)foot.append(ico(TICKS,'ic ticks'));
      if(!hasFiles&&x.body){
        var rowWrap=el('div','mbody-row'),mb=el('span','mbody');
        write(mb,x.body,x.mentions);rowWrap.append(mb,foot);b.append(rowWrap);
      }else{
        b.append(foot);
      }
      attach(b,x);
      if(own)m.append(b);
      else{
        var row=el('div','msg-row'+(cont?' cont':'')),av=el('span','av',initials(x.sender_name));
        av.style.background=avColor(x.user_id,x.sender_name);
        var avUrl=avUrls[x.user_id]||(x.user_id===me&&window.SH&&SH.data&&SH.data.profile?SH.data.profile.avatarUrl:'');
        var safeAvUrl='';
        if(avUrl){try{var p=new URL(avUrl,location.origin);if(p.protocol==='https:'||p.protocol==='http:')safeAvUrl=p.href}catch(e){}}
        if(safeAvUrl){
          var im=document.createElement('img');im.src=safeAvUrl;im.alt='';
          im.style.cssText='width:100%;height:100%;object-fit:cover;border-radius:50%;display:block';
          im.onerror=function(){this.remove();av.textContent=initials(x.sender_name)};
          av.textContent='';av.append(im);
        }
        row.append(av,b);m.append(row);
      }
      prev=x;
    });}
    m.scrollTop=bottom?m.scrollHeight:top;
  }
  function draw(){
    var k=cur.slice(0,3),mine=isMember(cur);
    $('badge').textContent=k;$('badge').style.background=COLORS[k];$('name').textContent=cur+' group';
    var cnt=memberCount[cur];
    $('sub').textContent=cnt!==undefined?(cnt+(cnt===1?' Member':' Members')):(NAMES[k]+' · course discussion');
    var crumb=document.querySelector('header .crumb');
    if(crumb){
      crumb.textContent='';
      var rootCrumb=el('span','', 'Forum'),sep=ico('chevron_right','ic crumb-sep-ic'),curCrumb=el('span','crumb-cur',cur+' group');
      crumb.append(rootCrumb,sep,curCrumb);
    }
    $('send').hidden=!mine||isClosed(cur);$('join').hidden=mine||isClosed(cur);
    if($('closedNotice'))$('closedNotice').hidden=!isClosed(cur);
    $('roomMore').parentElement.hidden=!mine;
    if(draw.room!==cur){draw.room=cur;setReply(null);closeMenu();closeRoomMenu();pinAt=0;starOnly=false;$('starred').setAttribute('aria-pressed',false)}
    if(mine)markRead(cur);
    hidePeople();paint();list();load(cur);loadPeople(cur);
  }
  /* new messages arrive here without reloading the page */
  function listen(){
    Promise.resolve(db.realtime&&db.realtime.setAuth()).then(function(){
      db.channel('forum-messages')
        .on('postgres_changes',{event:'INSERT',schema:'public',table:'messages'},function(p){
          var x=p.new,c=x.course_code;
          if(!isMember(c))return;
          if(rows[c])merge(c,[x]);
          if(c===cur){markRead(c);paint()}
          else if(x.user_id!==me){unread[c]=(unread[c]||0)+1;list()}
        })
        .on('postgres_changes',{event:'DELETE',schema:'public',table:'messages'},function(p){forget(p.old.id);paintPins();paint()})
        .on('postgres_changes',{event:'DELETE',schema:'public',table:'group_members'},function(p){
          if(!p.old)return;
          if(p.old.user_id&&p.old.user_id!==me)return;
          var c=p.old.course_code;if(!c)return;
          var idx=joined.indexOf(c);
          if(idx>-1){joined.splice(idx,1);delete rows[c];delete unread[c];draw()}
        })
        .on('postgres_changes',{event:'UPDATE',schema:'public',table:'courses'},function(p){
          if(!p.new||!p.new.code)return;
          closed[p.new.code]=!!p.new.is_closed;
          if(p.new.code===cur)draw();
          if($('exploreModal')&&$('exploreModal').open)drawExplore();
        })
        .on('postgres_changes',{event:'INSERT',schema:'public',table:'courses'},function(p){
          if(!p.new||!p.new.code)return;
          var c=p.new,k=c.code.slice(0,3);
          if(codes.indexOf(c.code)<0)codes.push(c.code);
          NAMES[k]=c.dept||NAMES[k]||k;COLORS[k]=c.color||COLORS[k]||'#FF5B1F';
          closed[c.code]=!!c.is_closed;
          if($('exploreModal')&&$('exploreModal').open)drawExplore();
        })
        .on('postgres_changes',{event:'INSERT',schema:'public',table:'message_pins'},function(){loadPins(cur)})
        .on('postgres_changes',{event:'DELETE',schema:'public',table:'message_pins'},function(p){
          Object.keys(pins).forEach(function(c){pins[c]=pins[c].filter(function(q){return q.message_id!==p.old.message_id})});paint();
        })
        .subscribe(function(status){if(status==='SUBSCRIBED')load(cur)});
    });
    /* catch up after the phone was locked or the tab was in the background */
    document.addEventListener('visibilitychange',function(){if(!document.hidden)load(cur)});
  }

  function member(on,target){var c=target||cur;(on?SH.join(c):SH.leave(c)).then(function(ok){if(ok){if(on)cur=c;else delete rows[c]}if(on)$('forum').classList.add('chatting');draw()})}
  /* students must be enrolled in a course before joining its group */
  function askJoin(target){
    var c=target||cur;
    if(isClosed(c))return notice('This group has been closed by an admin');
    if(enrolled.indexOf(c)<0)return sbConfirm({title:'Enroll in '+c+' first',text:'You need to be enrolled in this course before you can join its group.',ok:'Go to enroll',icon:'book'}).then(function(y){if(y)location.href='course.html?join=1&c='+encodeURIComponent(c)});
    sbConfirm({title:'Join '+c+' group?',text:'You will be able to read and send messages in this course discussion. You can leave at any time.',ok:'Join group',icon:'join'}).then(function(y){if(y)member(true,c)});
  }
  $('join-btn').onclick=function(){askJoin(cur)};
  $('leave').onclick=function(){closeRoomMenu();sbConfirm({title:'Leave '+cur+' group?',text:'You will stop seeing new messages for this course until you join again. Your earlier messages stay in the group.',ok:'Leave group',danger:true,icon:'out'}).then(function(y){if(y)member(false,cur)})};
  $('back').onclick=function(){$('forum').classList.remove('chatting')};
  var qEl=document.querySelector('header .search input');
  if(qEl){qEl.dataset.contextual='1';qEl.addEventListener('input',function(){list();paint()})}

  /* ---- attachments: pictures are made smaller before upload ---- */
  var pend=[],MAXF=10*1024*1024,MAXN=5;
  function fmt(n){return n<1024?n+' B':n<1048576?Math.round(n/1024)+' KB':(n/1048576).toFixed(1)+' MB'}
  function shrink(f){return new Promise(function(ok){var u=URL.createObjectURL(f),im=new Image();
    im.onload=function(){var s=Math.min(1,1000/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);
      var g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);
      var preview=c.toDataURL('image/jpeg',.8);c.toBlob(function(blob){ok(blob?{blob:blob,preview:preview}:null)},'image/jpeg',.8)};
    im.onerror=function(){URL.revokeObjectURL(u);ok(null)};im.src=u})}
  function syncSend(){var b=$('sendBtn');if(b)b.disabled=sending||(!$('text').value.trim()&&!pend.length)}
  function drawPend(){var b=$('pend');b.textContent='';b.hidden=!pend.length;
    pend.forEach(function(a,i){var c=el('div','pc'),x=el('button');x.type='button';x.style.display='inline-flex';x.style.alignItems='center';x.style.justifyContent='center';x.append(ico('close'));x.setAttribute('aria-label','Remove '+a.name);
      if(a.img){var im=el('img');im.src=a.preview;im.alt='';c.append(im)}else c.append(el('span','fi',(a.name.split('.').pop()||'FILE').slice(0,4).toUpperCase()));
      c.append(el('span','n',a.name),x);x.onclick=function(){pend.splice(i,1);drawPend()};b.append(c)});syncSend()}
  $('attBtn').onclick=function(){$('file').click()};
  $('file').onchange=function(){
    var fs=[].slice.call(this.files);this.value='';
    fs.forEach(function(f){
      if(f.size>MAXF){alert(f.name+' is larger than 10 MB.');return}
      (/^image\//.test(f.type)?shrink(f):Promise.resolve(null)).then(function(s){
        if(pend.length>=MAXN){alert('You can send up to '+MAXN+' files at a time.');return}
        var name=s?f.name.replace(/\.[^.]*$/,'')+'.jpg':f.name,blob=s?s.blob:f;
        pend.push({name:name,size:blob.size,img:!!s,blob:blob,preview:s&&s.preview});drawPend();
      });
    });
  };

  /* ---- emoji ---- */
  '😀 😂 🤣 😊 😍 😎 🤔 😅 😭 😢 😡 😴 🤯 🥳 😇 🙃 👍 👎 👏 🙌 🙏 💪 👀 🤝 ✅ ❌ ❓ ❗ 💯 🔥 ⭐ 🎉 ❤️ 💡 📚 📖 📝 ✏️ 🧠 🎓 ⏰ 📅 🧪 🧬 🔬 🧮 📐 🚀'.split(' ').forEach(function(face){
    var b=el('button','',face);b.type='button';b.onclick=function(){insert(face)};$('emojis').append(b);
  });
  function emojiPanel(open){$('emojis').hidden=!open;$('emoBtn').setAttribute('aria-expanded',open)}
  function insert(s){
    var t=$('text'),from=t.selectionStart,to=t.selectionEnd;
    if(t.value.length-(to-from)+s.length>t.maxLength)return;
    t.setRangeText(s,from,to,'end');t.focus();syncSend();
  }
  $('emoBtn').onclick=function(){hidePeople();emojiPanel($('emojis').hidden)};

  /* ---- tagging: type @ and pick a member of this group ---- */
  var members={},picked=[],matches=[],choice=0;
  function loadPeople(c){
    if(!isMember(c))return;
    db.rpc('group_member_names',{course:c}).then(function(r){
      if(!r.error){
        memberCount[c]=r.data.length;
        if(c===cur)$('sub').textContent=memberCount[c]+(memberCount[c]===1?' Member':' Members');
        members[c]=r.data.filter(function(p){return p.id!==me});
        if(c===cur&&document.activeElement===$('text'))suggest();
      }
    });
  }
  function typedTag(){var t=$('text');return /(^|\s)@([^@]{0,30})$/.exec(t.value.slice(0,t.selectionStart))}
  function hidePeople(){matches=[];$('people').hidden=true}
  function suggest(){
    var found=typedTag();
    if(!found)return hidePeople();
    var q=found[2].toLowerCase();
    matches=(members[cur]||[]).filter(function(p){return p.name.toLowerCase().indexOf(q)>-1}).slice(0,20);
    if(!matches.length)return hidePeople();
    choice=Math.min(choice,matches.length-1);emojiPanel(false);drawPeople();
  }
  function drawPeople(){
    var box=$('people');box.textContent='';box.hidden=false;
    matches.forEach(function(p,i){
      var b=el('button','',p.name);b.type='button';b.setAttribute('role','option');b.setAttribute('aria-selected',i===choice);
      b.onmousedown=function(e){e.preventDefault()};b.onclick=function(){pick(p)};box.append(b);
    });
    var on=box.children[choice];if(on)on.scrollIntoView({block:'nearest'});
  }
  function pick(p){
    var t=$('text'),found=typedTag();if(!found)return;
    var end=t.selectionStart,start=end-found[2].length-1;
    t.setRangeText('@'+p.name+' ',start,end,'end');t.focus();
    picked.push({id:p.id,name:p.name});hidePeople();syncSend();
  }
  $('text').addEventListener('input',function(){
    if(/(^|\s)@$/.test(this.value.slice(0,this.selectionStart))){choice=0;loadPeople(cur)} /* pick up new members */
    suggest();syncSend();
  });
  $('text').addEventListener('keydown',function(e){
    if($('people').hidden)return;
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();choice=(choice+(e.key==='ArrowDown'?1:matches.length-1))%matches.length;drawPeople()}
    else if(e.key==='Enter'||e.key==='Tab'){e.preventDefault();pick(matches[choice])}
    else if(e.key==='Escape'){e.preventDefault();hidePeople()}
  });
  document.addEventListener('click',function(e){
    if(!e.target.closest('#emojis,#emoBtn'))emojiPanel(false);
    if(!e.target.closest('#people,#text'))hidePeople();
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape')emojiPanel(false)});

  /* ---- sending ---- */
  var sending=false;
  function upload(c,a){
    var ext=(a.name.split('.').pop()||'').replace(/[^a-z0-9]/gi,'').slice(0,8).toLowerCase();
    var path=c.replace(' ','_')+'/'+me+'/'+Date.now().toString(36)+Math.random().toString(36).slice(2,8)+(ext?'.'+ext:'');
    return db.storage.from('forum-files').upload(path,a.blob,{contentType:a.blob.type||'application/octet-stream'}).then(function(r){
      if(r.error)throw r.error;
      return {path:path,name:a.name,size:a.size,img:a.img};
    });
  }
  $('send').onsubmit=function(e){
    e.preventDefault();
    var c=cur,typed=$('text').value,v=typed.trim(),files=pend.slice(),uploaded=[],button=$('sendBtn');
    if(sending||(!v&&!files.length))return;
    var answering=replyTo;
    if(starOnly)showStarred(false);
    if(v.length>4000){alert('That message is too long. Please keep it under 4000 characters.');return}
    sending=true;if(button)button.disabled=true;
    function finish(){sending=false;syncSend()}
    files.reduce(function(chain,a){return chain.then(function(){return upload(c,a).then(function(f){uploaded.push(f)})})},Promise.resolve())
      .then(function(){var seen={},tags=picked.filter(function(p){
          if(seen[p.id]||v.indexOf('@'+p.name)<0)return false;
          if(!(members[c]||[]).some(function(m){return m.id===p.id}))return false;
          return seen[p.id]=true;
        }).slice(0,20);
        return db.from('messages').insert({course_code:c,body:v,files:uploaded,mentions:tags,reply_to:answering?answering.id:null}).select().single()})
      .then(function(r){
        if(r.error)throw r.error;
        finish();
        pend=pend.filter(function(a){return files.indexOf(a)<0});drawPend();
        if($('text').value===typed){$('text').value='';picked=[]}
        syncSend();
        emojiPanel(false);hidePeople();
        if(replyTo===answering)setReply(null);
        if(rows[c])merge(c,[r.data]);
        if(c===cur){shown=null;paint()}
      }).catch(function(err){
        finish();
        if(uploaded.length)db.storage.from('forum-files').remove(uploaded.map(function(f){return f.path}));
        alert('Message not sent: '+((err&&err.message)||'check your internet and try again'));
      });
  };
  SH.ready.then(function(d){
    joined=d.groups;enrolled=d.enrolled;NAMES=d.names;COLORS=d.colors;closed=d.closed||{};codes=d.catalog.map(function(c){return c.code});
    var asked=params.get('c'),valid=codes.indexOf(asked)>-1;
    cur=valid?asked:joined[0]||enrolled[0]||'MTH 101';
    if(valid)$('forum').classList.add('chatting');
    if(!window.db){draw();return}
    db.auth.getSession().then(function(r){
      if(!r.data.session)return;
      me=r.data.session.user.id;draw();listen();loadUnreads();
      if(valid&&params.get('join')&&joined.indexOf(cur)<0)askJoin(cur);
    });
  });
})();
