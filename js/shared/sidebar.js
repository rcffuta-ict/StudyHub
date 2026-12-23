/* Sidebar collapse, theme icon & nav metadata: remembers your choice on every page */
(function(){
  var root=document.documentElement,t=document.getElementById('collapse');
  function set(c){
    root.classList.toggle('collapsed',c);
    t.setAttribute('aria-expanded',!c);
    t.setAttribute('aria-label',c?'Expand sidebar':'Collapse sidebar');t.title=c?'Expand sidebar':'Collapse sidebar';
    [].forEach.call(document.querySelectorAll('#side nav a'),function(a){if(c)a.title=a.textContent.trim();else a.removeAttribute('title')});
    try{localStorage.setItem('sidebar',c?'collapsed':'open')}catch(e){}
  }
  t.onclick=function(e){e.stopPropagation();set(!root.classList.contains('collapsed'))};
  set(root.classList.contains('collapsed'));

  /* Keep theme icon synced: sun in dark mode (switch to light), moon in light mode (switch to dark) */
  var th=document.getElementById('theme');
  function syncThemeIcon(){
    if(!th)return;
    var ic=th.querySelector('.ic');
    if(ic)ic.textContent=root.dataset.theme==='dark'?'light_mode':'dark_mode';
  }
  syncThemeIcon();
  if(window.MutationObserver){
    new MutationObserver(syncThemeIcon).observe(root,{attributes:true,attributeFilter:['data-theme']});
  }

  /* Populate sidebar metadata (enrolled courses count) */
  function paintMeta(courses){
    var cc=document.getElementById('nav-courses-count');
    if(cc)cc.textContent=courses>0?String(courses):'';
  }
  try{
    var cachedEn=JSON.parse(localStorage.getItem('enrolled')||'[]');
    paintMeta(Array.isArray(cachedEn)?cachedEn.length:0);
  }catch(e){}
  if(window.SH&&SH.ready){
    SH.ready.then(function(d){paintMeta(d.enrolled?d.enrolled.length:0)});
  }

  /* Conditionally inject Admin link for authenticated super_admin / tutor users */
  (function injectAdminNav(){
    var nav=document.querySelector('#side nav');
    if(!nav||nav.querySelector('a[href="admin.html"]')||!window.db)return;
    db.auth.getSession().then(function(res){
      var sess=res&&res.data&&res.data.session;
      if(!sess)return;
      var uid=sess.user.id,email=(sess.user.email||'').toLowerCase();
      db.from('user_roles').select('role').or('user_id.eq.'+uid+',email.ilike.'+email).maybeSingle().then(function(r){
        if(!r||r.error||!r.data||['super_admin','tutor'].indexOf(r.data.role)<0)return;
        if(nav.querySelector('a[href="admin.html"]'))return;
        var p=document.createElement('p');p.textContent='Management';
        var a=document.createElement('a');a.href='admin.html';
        a.innerHTML='<span class="material-symbols-rounded ic" aria-hidden="true">verified_user</span>Admin';
        if(root.classList.contains('collapsed'))a.title='Admin';
        nav.append(p,a);
      });
    });
  })();

  /* Dismissible Meet StudyBuddy AI promo card (persists for current session only) */
  var buddy=document.getElementById('buddy'),buddyX=document.getElementById('buddy-x');
  if(buddy){
    try{if(sessionStorage.getItem('buddy-dismissed')==='1')buddy.hidden=true}catch(e){}
    if(buddyX)buddyX.addEventListener('click',function(e){
      e.stopPropagation();
      buddy.hidden=true;
      try{sessionStorage.setItem('buddy-dismissed','1')}catch(err){}
    });
  }
})();
