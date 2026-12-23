/* Study timer, study hours and the weekly chart. Loaded by supabase-config.js. */
(function(){
  if(!window.db)return;
  var KEY='study-run',MIN=60,MAX=4*3600,uid=null,busy=false,tick=null;
  function headingText(h){
    if(!h)return '';
    var out='';
    [].forEach.call(h.childNodes,function(n){
      if(n.nodeType===3)out+=n.textContent;
      else if(n.nodeType===1&&!n.classList.contains('material-symbols-rounded')&&n.getAttribute('aria-hidden')!=='true')out+=n.textContent;
    });
    return out.trim();
  }
  function find(title){
    return [].filter.call(document.querySelectorAll('main section.panel'),function(s){
      return headingText(s.querySelector('h2'))===title;
    })[0];
  }
  var hours=find('Study time')||find('Study hours'),activity=find('Study activity');
  function el(tag,text,css){var e=document.createElement(tag);if(text)e.textContent=text;if(css)e.style.cssText=css;return e}
  function button(text,fn,plain){
    var b=el('button',text);b.type='button';b.className='btn';b.onclick=fn;
    if(plain)b.style.cssText='background:transparent;color:inherit;border:1px solid var(--line)';
    return b;
  }

  /* the running timer lives in the browser, so it keeps counting across pages and reloads */
  function read(){
    try{var r=JSON.parse(localStorage.getItem(KEY));return r&&r.uid===uid?r:null}catch(e){return null}
  }
  function write(r){try{r?localStorage.setItem(KEY,JSON.stringify(r)):localStorage.removeItem(KEY)}catch(e){}}
  function elapsed(r){return Math.min(MAX,Math.floor(r.acc+(r.since?(Date.now()-r.since)/1000:0)))}
  function clock(s){
    function two(n){return String(n).padStart(2,'0')}
    return (s>=3600?Math.floor(s/3600)+':':'')+two(Math.floor(s/60)%60)+':'+two(s%60);
  }
  function short(s){
    var m=Math.floor(s/60);
    return m<60?m+'m':Math.floor(m/60)+'h'+(m%60?' '+(m%60)+'m':'');
  }
  function newId(){
    return '10000000-1000-4000-8000-100000000000'.replace(/[018]/g,function(c){
      return (+c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>+c/4).toString(16);
    });
  }

  /* panel with the timer */
  var box=el('div',null,'position:fixed;right:16px;bottom:16px;z-index:50;width:min(300px,calc(100vw - 32px));background:var(--well,#fff);color:var(--ink,#14120F);border:1px solid var(--line,#E9E2D6);border-radius:16px;padding:16px;box-shadow:0 12px 32px rgba(0,0,0,.18);text-align:center');
  box.setAttribute('role','dialog');box.setAttribute('aria-label','Study session');box.hidden=true;
  var heading=el('b'),time=el('div',null,'font-size:34px;font-weight:600;font-variant-numeric:tabular-nums;margin:4px 0'),
      pick=el('select',null,'width:100%;height:38px;margin:8px 0;border-radius:10px;border:1px solid var(--line);background:var(--well);color:inherit;font:inherit;padding:0 8px'),
      note=el('p',null,'font-size:12px;color:var(--muted);margin:6px 0 10px'),
      actions=el('div',null,'display:flex;gap:8px;justify-content:center');
  pick.setAttribute('aria-label','Course');
  box.append(heading,time,pick,note,actions);document.body.appendChild(box);
  note.setAttribute('role','status');

  function paint(message){
    var r=read();
    clearInterval(tick);tick=null;
    actions.textContent='';
    if(r){
      var s=elapsed(r);
      box.hidden=false;pick.hidden=true;
      heading.textContent=(r.since&&s<MAX?'Studying':'Paused')+(r.course?' '+r.course:'');
      time.textContent=clock(s);
      note.textContent=message||(s>=MAX?'A session stops at 4 hours. Save it to start another.':'');
      if(s<MAX)actions.append(button(r.since?'Pause':'Resume',function(){
        var n=read();if(!n)return paint();
        if(n.since){n.acc=elapsed(n);n.since=null}else n.since=Date.now();
        write(n);paint();
      },true));
      actions.append(button('Finish',finish));
      if(r.since&&s<MAX)tick=setInterval(function(){
        var n=read();if(!n||!n.since||elapsed(n)>=MAX)return paint();
        time.textContent=clock(elapsed(n));
      },1000);
    }else if(message){
      box.hidden=false;pick.hidden=true;heading.textContent='Study session';time.textContent='';note.textContent=message;
      actions.append(button('Close',function(){box.hidden=true}));
    }else box.hidden=true;
    if(startLink)startLink.textContent=r?'Show timer':'Start studying';
  }

  function openStart(){
    if(!uid){location.href='login.html';return}
    if(read())return paint();
    box.hidden=false;pick.hidden=false;heading.textContent='Start a study session';time.textContent='';note.textContent='';
    pick.length=0;pick.add(new Option('General study',''));
    db.from('enrollments').select('course_code').then(function(r){
      (r.data||[]).forEach(function(x){pick.add(new Option(x.course_code,x.course_code))});
    });
    actions.textContent='';
    actions.append(button('Cancel',function(){box.hidden=true},true),button('Start',function(){
      write({id:newId(),uid:uid,course:pick.value,started:Date.now(),since:Date.now(),acc:0});paint();
    }));
  }

  function finish(){
    var r=read();if(!r||busy)return paint();
    var s=elapsed(r);
    r.acc=s;r.since=null;write(r);
    if(s<MIN){write(null);return paint('Sessions under 1 minute are not saved.')}
    busy=true;paint('Saving…');
    db.from('study_sessions').upsert({id:r.id,course_code:r.course||null,started_at:new Date(r.started).toISOString(),seconds:s},{onConflict:'id',ignoreDuplicates:true}).then(function(res){
      if(res.error)throw res.error;
      busy=false;write(null);paint('Saved '+short(s)+' of study. Well done.');load();
    }).catch(function(){busy=false;paint('Could not save. Your time is kept. Check your internet and press Finish again.')});
  }

  /* dashboard: total hours and the last 7 days */
  var startLink=activity&&activity.querySelector('a.btn');
  if(startLink){startLink.setAttribute('role','button');startLink.onclick=function(e){e.preventDefault();openStart()}}

  function chart(days){
    var well=activity.querySelector('.well'),top=Math.max.apply(null,days.map(function(d){return d.s}));
    if(!top)return;
    well.className='well';well.textContent='';
    var bars=el('div',null,'display:grid;grid-template-columns:repeat(7,1fr);gap:8px;align-items:end');
    days.forEach(function(d){
      var col=el('div',null,'text-align:center;font-size:11px'),
          track=el('div',null,'height:96px;width:60%;max-width:28px;margin:6px auto;border-radius:7px;background:var(--panel);display:flex;align-items:flex-end;overflow:hidden');
      if(d.s)track.append(el('div',null,'width:100%;border-radius:7px;background:var(--orange);height:'+Math.max(6,Math.round(d.s/top*100))+'%'));
      col.append(el('div',d.s?short(d.s):'\u00A0','color:var(--muted);min-height:16px'),track,el('div',d.name,'color:var(--muted)'));
      bars.append(col);
    });
    well.append(bars);
  }

  function load(){
    if(!hours&&!activity)return;
    var days=[],now=new Date();
    for(var i=6;i>=0;i--){
      var d=new Date(now.getFullYear(),now.getMonth(),now.getDate()-i);
      days.push({key:d.toDateString(),name:d.toLocaleDateString([],{weekday:'short'}),from:d,s:0});
    }
    Promise.all([
      db.rpc('study_total'),
      db.from('study_sessions').select('started_at,seconds').gte('started_at',days[0].from.toISOString())
    ]).then(function(res){
      if(res[0].error||res[1].error)throw 0;
      var total=Number(res[0].data)||0;
      if(hours)hours.querySelector('.stat b').textContent=total<3600?Math.floor(total/60)+'m':(Math.floor(total/360)/10)+'h';
      res[1].data.forEach(function(x){
        var key=new Date(x.started_at).toDateString();
        days.forEach(function(d){if(d.key===key)d.s+=x.seconds});
      });
      if(activity&&startLink)chart(days);
    }).catch(function(){if(hours)hours.querySelector('.stat span').textContent='Could not load study hours'});
  }

  /* "Reset my data" also clears study history */
  if(window.SH&&SH.reset){
    var reset=SH.reset;
    SH.reset=function(){
      return db.from('study_sessions').delete().not('user_id','is',null).then(function(r){
        if(r.error){alert('Could not reset your study hours. Nothing was changed.');return false}
        write(null);return reset();
      });
    };
  }

  db.auth.getSession().then(function(r){
    if(!r.data.session)return;
    uid=r.data.session.user.id;paint();load();
  });
  addEventListener('storage',function(e){if(e.key===KEY&&!busy)paint()});
})();