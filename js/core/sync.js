/* For pages that need a logged-in student. Loads their courses, groups and progress from Supabase. */
(function(){
  var root=document.documentElement,style=document.createElement('style');
  style.textContent='.sh-wait main{visibility:hidden}';
  document.head.appendChild(style);root.classList.add('sh-wait');

  function cache(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
  function problem(text,stay){
    root.classList.remove('sh-wait');
    var p=document.createElement('p');p.setAttribute('role','alert');p.textContent=text;
    p.style.cssText='position:fixed;left:16px;right:16px;bottom:16px;z-index:999;background:#B3261E;color:#fff;padding:12px 16px;border-radius:12px;text-align:center;font-size:14px';
    document.body.appendChild(p);if(!stay)setTimeout(function(){p.remove()},8000);
  }
  var parsed=new Promise(function(ok){
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ok);else ok();
  });
  function check(r){if(r.error)throw r.error;return r.data}

  var data={enrolled:[],groups:[],progress:{},cp:{},cgpaRows:null,cgpa:null,goals:[],results:[],chats:[],catalog:[],names:{},colors:{},schools:{},closed:{},profile:{name:'',level:'100 Level',avatarUrl:''},loaded:false};
  var USER_KEYS=['name','level','avatar_url','theme','exam-end','nt-owner','nt-exam','nt-forum','nt-daily','nt-lib','enrolled','progress','cp','cl','cgpa','cgpa-data','goals','cbt-history','cbt-last','cbt-run'];
  function clearUserCache(){try{USER_KEYS.forEach(function(k){localStorage.removeItem(k)})}catch(x){}}
  function say(text){var t=document.getElementById('toast');if(!t)return;t.textContent=text;t.classList.add('on');clearTimeout(say.t);say.t=setTimeout(function(){t.classList.remove('on')},2600)}
  function safeUrl(u){
    if(!u||typeof u!=='string')return '';
    try{var p=new URL(u,location.origin);return(p.protocol==='https:'||p.protocol==='http:')?p.href:''}catch(e){return ''}
  }
  function paintAvatar(el,url,name){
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
  function applyProfile(name,level,avatarUrl){
    var av=avatarUrl===undefined?(function(){try{return localStorage.getItem('avatar_url')||''}catch(e){return ''}})():(avatarUrl||'');
    try{
      if(name)localStorage.setItem('name',name.slice(0,30));else localStorage.removeItem('name');
      localStorage.setItem('level',level||'100 Level');
      if(av)localStorage.setItem('avatar_url',av);else localStorage.removeItem('avatar_url');
    }catch(x){}
    data.profile.name=name||'';data.profile.level=level||'100 Level';data.profile.avatarUrl=av;
    var b=document.querySelector('.user summary b'),i=document.querySelector('.user summary i');
    if(b)b.textContent=name||'Guest';
    paintAvatar(i,av,name);
    paintAvatar(document.getElementById('sAvatarPreview'),av,name);
    var rm=document.getElementById('sAvatarRemove');if(rm)rm.hidden=!av;
    var sn=document.getElementById('sName'),sl=document.getElementById('sLevel');
    if(sn&&document.activeElement!==sn)sn.value=name||'';
    if(sl&&document.activeElement!==sl)sl.value=level||'100 Level';
  }
  function two(n){return String(n).padStart(2,'0')}
  function today(){var d=new Date();return d.getFullYear()+'-'+two(d.getMonth()+1)+'-'+two(d.getDate())}
  function when(iso){var d=new Date(iso);return d.toLocaleDateString([],{day:'numeric',month:'short'})+', '+d.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}
  /* keep a copy in the browser so the Quizzes and StudyBuddy pages still see your courses */
  function remember(){cache('enrolled',data.enrolled);cache('progress',data.progress);cache('cp',data.cp)}

  function load(){
    if(!window.db)return Promise.reject(new Error('offline'));
    return db.auth.getSession().then(function(r){
      if(!r.data.session){location.replace(window.SH_LOGIN_URL||'login.html');return new Promise(function(){})}
      var uid=r.data.session.user.id;
      try{var prev=localStorage.getItem('nt-owner');if(prev&&prev!==uid)clearUserCache();localStorage.setItem('nt-owner',uid)}catch(x){}
      return Promise.all([
        db.from('enrollments').select('course_code').order('created_at'),
        db.from('group_members').select('course_code').order('created_at'),
        db.from('course_progress').select('course_code,done,total'),
        db.from('cgpa_records').select('data,cgpa').maybeSingle(),
        db.from('daily_goals').select('goals').eq('day',today()).maybeSingle(),
        db.from('quiz_results').select('course_code,score,total,secs,created_at').order('created_at',{ascending:false}).limit(20),
        db.from('studybuddy_chats').select('id,title,msgs,created_at').order('created_at',{ascending:false}).limit(30),
        db.from('courses').select('code,title,school,dept,level,topics,lessons,color,is_closed').order('code'),
        db.from('profiles').select('*').eq('id',uid).maybeSingle()
      ]).then(function(res){
        data.enrolled=check(res[0]).map(function(x){return x.course_code});
        data.groups=check(res[1]).map(function(x){return x.course_code});
        check(res[2]).forEach(function(x){
          data.progress[x.course_code]=x.done;
          data.cp[x.course_code]={done:Object.keys(x.done).length,total:x.total};
        });
        var c=check(res[3]);if(c){data.cgpaRows=c.data;data.cgpa=c.cgpa==null?null:+c.cgpa}
        var g=check(res[4]);data.goals=g?g.goals:[];
        data.results=check(res[5]).map(function(x){return{code:x.course_code,score:x.score,total:x.total,pct:Math.round(x.score/x.total*100),secs:x.secs,date:when(x.created_at)}});
        data.chats=check(res[6]).map(function(x){return{id:x.id,title:x.title,at:Date.parse(x.created_at),msgs:x.msgs}});
        data.catalog=check(res[7]);
        data.catalog.forEach(function(c){var p=c.code.slice(0,3);data.names[p]=c.dept||data.names[p]||p;data.colors[p]=c.color||data.colors[p]||'#FF5B1F';data.schools[p]=c.school||data.schools[p]||'General Studies';data.closed[c.code]=!!c.is_closed});
        var prof=check(res[8]);
        if(location.pathname.indexOf('admin.html')<0&&(!prof||!prof.faculty||!prof.department)){
          location.replace((window.SH_SIGNUP_URL||'signup.html')+'?oauth=google');
          return new Promise(function(){});
        }
        var meta=(r.data.session.user&&r.data.session.user.user_metadata)||{};
        var oauthAv=(meta.avatar_url||meta.picture||'');
        var profAv=(prof&&prof.avatar_url)||'';
        var resolvedAv=profAv?profAv:((prof&&prof.avatar_url==='')||meta.avatar_removed?'':oauthAv);
        data.profile={name:(prof&&prof.full_name)||'',level:(prof&&prof.level)||'100 Level',avatarUrl:resolvedAv};
        applyProfile(data.profile.name,data.profile.level,data.profile.avatarUrl);
        data.loaded=true;
        remember();
      });
    });
  }

  /* Every change goes to Supabase first. Resolves true if it was saved. */
  var queue=Promise.resolve();
  function save(request,after){
    queue=queue.then(function(){return request()}).then(function(r){check(r);if(after){after();remember()}return true})
      .catch(function(){problem('Could not save. Check your internet and try again.');return false});
    return queue;
  }
  function add(list,code){if(list.indexOf(code)<0)list.push(code)}
  function drop(list,code){var i=list.indexOf(code);if(i>-1)list.splice(i,1)}
  function insert(table,code){return db.from(table).upsert({course_code:code},{onConflict:'user_id,course_code',ignoreDuplicates:true})}
  function remove(table,code){return db.from(table).delete().eq('course_code',code)}

  var pending=null,timer=null;
  function flushCgpa(){
    clearTimeout(timer);timer=null;
    if(!pending)return;
    var p=pending;pending=null;
    save(function(){return db.from('cgpa_records').upsert({data:p.rows,cgpa:p.cg,updated_at:new Date().toISOString()},{onConflict:'user_id'})},
      function(){data.cgpaRows=p.rows;data.cgpa=p.cg});
  }
  /* leaving the page: send any CGPA change that is still waiting */
  addEventListener('pagehide',flushCgpa);
  document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden')flushCgpa()});

  window.SH={
    /* if loading fails, the page still shows (with no saved courses) and says why */
    ready:Promise.all([load().then(function(){return null},function(err){return err}),parsed]).then(function(res){
      var err=res[0];root.classList.remove('sh-wait');
      if(err){
        var missing=err.code==='PGRST205'||err.code==='42P01';
        problem(missing?'Database tables are missing. Run the latest supabase-setup SQL files in Supabase, then reload.':'Could not load your saved courses: '+(err.message||'unknown error'),true);
      }
      return data;
    }),
    enroll:function(c){return save(function(){return insert('enrollments',c)},function(){add(data.enrolled,c)})},
    unenroll:function(c){return save(function(){return remove('enrollments',c)},function(){drop(data.enrolled,c);drop(data.groups,c)})},
    join:function(c){return save(function(){return insert('group_members',c)},function(){add(data.groups,c)})},
    leave:function(c){return save(function(){return remove('group_members',c)},function(){drop(data.groups,c)})},
    data:data,
    /* CGPA: waits a moment after typing stops, then saves all semesters in one go */
    saveCgpa:function(rows,cg){
      if(!data.loaded)return;
      pending={rows:JSON.parse(JSON.stringify(rows)),cg:cg};
      clearTimeout(timer);timer=setTimeout(flushCgpa,400);
    },
    saveGoals:function(list){
      if(!data.loaded)return Promise.resolve(false);
      var copy=JSON.parse(JSON.stringify(list));
      return save(function(){return db.from('daily_goals').upsert({day:today(),goals:copy,updated_at:new Date().toISOString()},{onConflict:'user_id,day'})},
        function(){data.goals=copy});
    },
    addResult:function(code,score,total,secs){
      if(!data.loaded)return Promise.resolve(false);
      return save(function(){return db.from('quiz_results').insert({course_code:code,score:score,total:total,secs:secs})},
        function(){data.results.unshift({code:code,score:score,total:total,pct:Math.round(score/total*100),secs:secs,date:when(new Date())});data.results.length=Math.min(data.results.length,20)});
    },
    saveChat:function(c){
      if(!data.loaded)return Promise.resolve(false);
      var copy=JSON.parse(JSON.stringify(c,function(k,v){return(k==='url'||k==='data'||k==='extractedText')?undefined:v}));
      return save(function(){return db.from('studybuddy_chats').upsert({id:copy.id,title:copy.title,msgs:copy.msgs,created_at:new Date(copy.at).toISOString(),updated_at:new Date().toISOString()},{onConflict:'id'})});
    },
    deleteChat:function(id){return save(function(){return db.from('studybuddy_chats').delete().eq('id',id)})},
    /* Reset: deletes this student's own courses, groups, progress, CGPA, goals, quiz results and chats */
    reset:function(){
      pending=null;clearTimeout(timer);
      queue=queue.then(function(){
        return Promise.all(['enrollments','group_members','course_progress','cgpa_records','daily_goals','quiz_results','studybuddy_chats'].map(function(t){
          return db.from(t).delete().not('user_id','is',null);
        }));
      }).then(function(rs){rs.forEach(check);return true})
        .catch(function(err){problem('Could not reset your data: '+((err&&err.message)||'unknown error')+'. Nothing else was changed on this device.');return false});
      return queue;
    },
    saveProgress:function(c,done,total){
      var copy=JSON.parse(JSON.stringify(done));
      return save(function(){return db.from('course_progress').upsert({course_code:c,done:copy,total:total},{onConflict:'user_id,course_code'})},
        function(){data.progress[c]=copy;data.cp[c]={done:Object.keys(copy).length,total:total}});
    },
    uploadAvatar:function(file){
      if(!window.db)return Promise.reject(new Error('Offline'));
      return db.auth.getSession().then(function(r){
        var sess=r&&r.data&&r.data.session;
        if(!sess)throw new Error('Please log in again.');
        var uid=sess.user.id;
        var ext=({ 'image/png':'png', 'image/jpeg':'jpg', 'image/webp':'webp' }[file.type])||'png';
        var path=uid+'/avatar-'+Date.now()+'.'+ext;
        return db.storage.from('avatars').list(uid).then(function(lr){
          if(lr&&lr.data&&lr.data.length){
            return db.storage.from('avatars').remove(lr.data.map(function(f){return uid+'/'+f.name}));
          }
        },function(){}).then(function(){
          return db.storage.from('avatars').upload(path,file,{contentType:file.type,upsert:true});
        }).then(function(up){
          if(up.error)throw up.error;
          var pub=db.storage.from('avatars').getPublicUrl(path);
          var url=pub&&pub.data&&pub.data.publicUrl;
          if(!url)throw new Error('Could not get public avatar URL.');
          return Promise.all([
            db.from('profiles').update({avatar_url:url}).eq('id',uid),
            db.auth.updateUser({data:{avatar_url:url,avatar_removed:false}})
          ]).then(function(res){
            if(res[1]&&res[1].error)throw res[1].error;
            applyProfile(data.profile.name,data.profile.level,url);
            return url;
          });
        });
      });
    },
    removeAvatar:function(){
      if(!window.db)return Promise.reject(new Error('Offline'));
      return db.auth.getSession().then(function(r){
        var sess=r&&r.data&&r.data.session;
        if(!sess)throw new Error('Please log in again.');
        var uid=sess.user.id;
        return db.storage.from('avatars').list(uid).then(function(lr){
          if(lr&&lr.data&&lr.data.length){
            return db.storage.from('avatars').remove(lr.data.map(function(f){return uid+'/'+f.name}));
          }
        },function(){}).then(function(){
          return Promise.all([
            db.from('profiles').update({avatar_url:''}).eq('id',uid),
            db.auth.updateUser({data:{avatar_url:null,avatar_removed:true}})
          ]);
        }).then(function(){
          applyProfile(data.profile.name,data.profile.level,'');
        });
      });
    }
  };

/* Log out buttons: really sign out of Supabase */
document.addEventListener('click',function(e){
  var link=e.target.closest&&e.target.closest('a[href="login.html"]');
  if(!link)return;
  e.preventDefault();e.stopPropagation();
  var ask=window.sbConfirm?sbConfirm({title:'Log out?',text:'You will need to log in again to see your account.',ok:'Log out',icon:'out'}):Promise.resolve(confirm('Log out?'));
  ask.then(function(yes){
    if(!yes)return;
    if(!window.db){alert('Could not log out. Check your internet and reload.');return}
    db.auth.signOut().then(function(r){
      if(r&&r.error){alert('Could not log out: '+r.error.message);return}
      clearUserCache();
      location.replace('login.html');
    }).catch(function(err){
      alert('Could not log out: '+((err&&err.message)||'Check your internet and try again.'));
    });
  });
},true);

/* Settings: Reset all your data. Really deletes the account data, not just this browser */
document.addEventListener('click',function(e){
  var btn=e.target.closest&&e.target.closest('#sReset');
  if(!btn)return;
  e.preventDefault();e.stopPropagation();
  var text='This permanently deletes your enrolled courses, study groups, course progress, CGPA, goals, quiz results and StudyBuddy chats from your account, on every device. Your name, level and forum messages are kept. It cannot be undone.';
  var ask=window.sbConfirm?sbConfirm({title:'Reset all your data?',text:text,ok:'Reset data',danger:true,icon:'trash'}):Promise.resolve(confirm(text));
  ask.then(function(yes){
    if(!yes)return;
    if(!window.db||!SH.data.loaded){alert('Could not reset. Check your internet and reload the page.');return}
    SH.reset().then(function(ok){
      if(!ok)return;
      try{Object.keys(localStorage).forEach(function(k){if(k!=='name'&&k!=='level')localStorage.removeItem(k)})}catch(x){}
      location.reload();
    });
  });
},true);

/* Settings: save name and level to the student's profile */
document.addEventListener('change',function(e){
  var column={sName:'full_name',sLevel:'level'}[e.target.id],value=e.target.value.trim();
  if(!column||!value)return;
  if(!window.db){say('Could not save to your account. Check your internet.');return}
  db.auth.getSession().then(function(r){
    if(!r.data.session){say('Could not save. Please log in again.');return}
    var change={};change[column]=value;
    return db.from('profiles').update(change).eq('id',r.data.session.user.id).then(function(res){
      if(res.error)say('Could not save to your account: '+res.error.message);
      else{
        if(column==='full_name')applyProfile(value,localStorage.getItem('level')||'100 Level');
        else applyProfile(localStorage.getItem('name')||'',value);
        say('Saved');
      }
    });
  }).catch(function(){say('Could not save to your account. Check your internet.')});
});
})();