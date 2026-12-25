/* Admin Dashboard: role-based management for Super Admins and Course Tutors */
(function(){
  var $=function(i){return document.getElementById(i)},root=document.documentElement;
  $('theme').onclick=function(){
    var t=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=t;root.classList.toggle('dark',t==='dark');root.style.colorScheme=t;
    try{localStorage.setItem('theme',t)}catch(e){}
  };
  var MENU_OPEN='<path d="M4 7h16M4 12h16M4 17h16"/>';
  var MENU_CLOSE='<path d="M6 6l12 12M18 6L6 18"/>';
  function menu(o){
    document.body.classList.toggle('open',o);
    var btn=$('menu');
    if(!btn)return;
    btn.setAttribute('aria-expanded',o?'true':'false');
    btn.setAttribute('aria-label',o?'Close menu':'Open menu');
    var ic=btn.querySelector('svg');
    if(ic)ic.innerHTML=o?MENU_CLOSE:MENU_OPEN;
  }
  $('menu').onclick=function(e){e.stopPropagation();menu(!document.body.classList.contains('open'))};
  document.addEventListener('click',function(e){if(!$('side').contains(e.target))menu(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')menu(false)});
  if($('buddy-x'))$('buddy-x').onclick=function(e){e.stopPropagation();$('buddy').hidden=true};

  function safeUrl(u){
    if(!u||typeof u!=='string')return '';
    try{var p=new URL(u,location.origin);return(p.protocol==='https:'||p.protocol==='http:')?p.href:''}catch(e){return ''}
  }
  function esc(s){
    return String(s==null?'':s).replace(/[&<>"']/g,function(c){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
    });
  }
  function fmtSize(bytes){
    if(!bytes||bytes<=0)return '–';
    if(bytes<1024)return bytes+' B';
    if(bytes<1048576)return Math.round(bytes/1024)+' KB';
    return (bytes/1048576).toFixed(1)+' MB';
  }
  function fmtTime(iso){
    if(!iso)return '';
    var d=new Date(iso);
    return d.toLocaleDateString([],{day:'numeric',month:'short'})+', '+d.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
  }
  function toast(msg){
    var t=$('toast');if(!t)return;
    t.textContent=msg;t.classList.add('on');
    clearTimeout(toast.t);toast.t=setTimeout(function(){t.classList.remove('on')},2600);
  }

  var ICONS={
    trash:'<span class="material-symbols-rounded ic" aria-hidden="true">delete</span>',
    dl:'<span class="material-symbols-rounded ic" aria-hidden="true">download</span>',
    edit:'<span class="material-symbols-rounded ic" aria-hidden="true">edit</span>'
  };

  var state={
    me:null,
    email:'',
    name:'',
    role:null, // 'super_admin' | 'tutor'
    assigned:[],
    tab:'overview',
    courses:[],
    memberCounts:{},
    tutors:[],
    library:[],
    logs:[],
    modCourse:null,
    modMessages:[],
    modMembers:[]
  };

  function isSuper(){return state.role==='super_admin'}
  function filterText(){return ($('admSearch')?$('admSearch').value:'').trim().toLowerCase()}

  function logAction(action,target,details){
    var entry={
      actor_name:state.name||state.email||'Admin',
      actor_email:state.email,
      action:action,
      target:target,
      details:details||'',
      created_at:new Date().toISOString()
    };
    state.logs.unshift(entry);
    if(state.logs.length>25)state.logs.length=25;
    if(state.tab==='overview')renderOverview();
    if(!window.db)return;
    db.from('moderation_logs').insert(entry).then(function(){},function(){});
  }

  /* ---- Tabs ---- */
  function setTab(tab){
    if(tab==='tutors'&&!isSuper())tab='overview';
    state.tab=tab;
    [].forEach.call($('admTabs').querySelectorAll('button'),function(b){
      b.setAttribute('aria-selected',b.dataset.tab===tab?'true':'false');
    });
    ['overview','tutors','courses','library','moderation'].forEach(function(id){
      var el=$('sec-'+id);if(el)el.hidden=id!==tab;
    });
    if(tab==='overview')loadOverview();
    if(tab==='tutors')loadTutors();
    if(tab==='courses')loadCourses();
    if(tab==='library')loadLibrary();
    if(tab==='moderation')loadModeration();
  }
  $('admTabs').onclick=function(e){
    var b=e.target.closest('button[data-tab]');
    if(b)setTab(b.dataset.tab);
  };
  if($('admSearch')){
    $('admSearch').dataset.contextual='1';
    $('admSearch').addEventListener('input',function(){
      if(state.tab==='tutors')renderTutors();
      if(state.tab==='courses')renderCourses();
      if(state.tab==='library')renderLibrary();
      if(state.tab==='moderation'){renderModGroups();renderModMessages()}
    });
  }

  /* ---- Full-width Custom Modal Dropdowns ---- */
  var DD_CH='<span class="material-symbols-rounded ic" aria-hidden="true">keyboard_arrow_down</span>';
  var DD_OK='<span class="material-symbols-rounded ic" aria-hidden="true">check</span>';
  var openAdmDd=null;
  function closeAdmDropdown(restoreFocus){
    if(!openAdmDd)return;
    openAdmDd.menu.hidden=true;
    openAdmDd.btn.setAttribute('aria-expanded','false');
    if(restoreFocus)openAdmDd.btn.focus();
    openAdmDd=null;
  }
  function setAdmDropdownValue(ddId,val){
    var wrap=$(ddId);if(!wrap||!wrap._admDd)return;
    var dd=wrap._admDd,opts=dd.options;
    var hit=opts.find(function(o){return o.v===val})||opts[0];
    dd.input.value=hit?hit.v:'';
    dd.label.textContent=hit?hit.l:'Select…';
    [].forEach.call(dd.menu.children,function(b){
      b.setAttribute('aria-selected',hit&&b.dataset.val===hit.v?'true':'false');
    });
  }
  function setAdmDropdownOptions(ddId,opts,selectedVal){
    var wrap=$(ddId);if(!wrap)return;
    var dd=wrap._admDd;
    dd.options=opts||[];
    dd.menu.innerHTML='';
    dd.options.forEach(function(o){
      var b=document.createElement('button');b.type='button';b.className='adm-dd-opt';
      b.setAttribute('role','option');b.dataset.val=o.v;
      b.innerHTML='<span></span>'+DD_OK;b.firstChild.textContent=o.l;
      b.onclick=function(e){
        e.stopPropagation();
        setAdmDropdownValue(ddId,o.v);
        closeAdmDropdown(true);
        dd.input.dispatchEvent(new Event('change',{bubbles:true}));
      };
      dd.menu.appendChild(b);
    });
    setAdmDropdownValue(ddId,selectedVal!==undefined?selectedVal:dd.input.value);
  }
  function initAdmDropdowns(){
    [].forEach.call(document.querySelectorAll('.adm-dd'),function(wrap){
      if(wrap._admDd)return;
      var targetId=wrap.dataset.target,input=$(targetId);
      if(!input)return;
      var opts=[];
      try{opts=JSON.parse(wrap.dataset.options||'[]')}catch(e){}
      var btn=document.createElement('button');btn.type='button';btn.className='adm-dd-btn';
      btn.setAttribute('aria-haspopup','listbox');btn.setAttribute('aria-expanded','false');
      var lab=document.createElement('span');btn.appendChild(lab);btn.insertAdjacentHTML('beforeend',DD_CH);
      var menu=document.createElement('div');menu.className='adm-dd-menu';menu.setAttribute('role','listbox');menu.hidden=true;
      wrap.appendChild(btn);wrap.appendChild(menu);
      var dd={wrap:wrap,input:input,btn:btn,label:lab,menu:menu,options:opts};
      wrap._admDd=dd;
      setAdmDropdownOptions(wrap.id,opts,input.value);
      btn.onclick=function(e){
        e.preventDefault();e.stopPropagation();
        if(openAdmDd===dd){closeAdmDropdown(true);return}
        closeAdmDropdown(false);
        openAdmDd=dd;
        menu.hidden=false;btn.setAttribute('aria-expanded','true');
        var r=btn.getBoundingClientRect(),h=Math.min(220,menu.scrollHeight||120);
        var below=innerHeight-r.bottom,up=below<h+16&&r.top>below;
        menu.style.width=r.width+'px';
        menu.style.left=r.left+'px';
        menu.style.top=up?Math.max(8,r.top-h-6)+'px':(r.bottom+6)+'px';
      };
    });
  }
  initAdmDropdowns();
  document.addEventListener('click',function(e){
    if(openAdmDd&&!openAdmDd.wrap.contains(e.target))closeAdmDropdown(false);
  });
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'&&openAdmDd){e.preventDefault();e.stopPropagation();closeAdmDropdown(true)}
  },true);

  /* ---- Modals & Drawers ---- */
  function setModalErr(id,msg){
    var el=$(id);if(!el)return;
    el.textContent=msg||'';el.hidden=!msg;
  }
  function resetModal(d){
    if(!d)return;
    closeAdmDropdown(false);
    var f=d.querySelector('form');
    if(f)f.reset();
    [].forEach.call(d.querySelectorAll('.adm-ferr'),function(el){el.textContent='';el.hidden=true});
    var sub=d.querySelector('button[type="submit"]');
    if(sub){sub.disabled=false;if(sub.dataset.label)sub.textContent=sub.dataset.label}
  }
  function openModal(id){
    var d=$(id);if(!d)return;
    [].forEach.call(d.querySelectorAll('.adm-ferr'),function(el){el.textContent='';el.hidden=true});
    var sub=d.querySelector('button[type="submit"]');
    if(sub&&!sub.dataset.label)sub.dataset.label=sub.textContent;
    if(d.showModal)d.showModal();
  }
  function closeModal(d){
    if(!d)return;
    resetModal(d);
    if(d.open&&d.close)d.close();
  }
  document.addEventListener('click',function(e){
    var c=e.target.closest('[data-close-modal]');
    if(c){e.preventDefault();closeModal(c.closest('dialog'))}
  });
  [].forEach.call(document.querySelectorAll('dialog.adm-modal'),function(d){
    d.addEventListener('click',function(e){if(e.target===d)closeModal(d)});
    d.addEventListener('cancel',function(e){e.preventDefault();closeModal(d)});
  });

  function openMembersDrawer(){
    var d=$('dMembers'),sc=$('scrim');
    if(!d)return;
    d.classList.add('on');d.setAttribute('aria-hidden','false');
    if(sc)sc.classList.add('on');
    loadGroupMembers(state.modCourse);
  }
  function closeMembersDrawer(){
    var d=$('dMembers'),sc=$('scrim');
    if(!d)return;
    d.classList.remove('on');d.setAttribute('aria-hidden','true');
    if(sc&&!document.querySelector('.drawer.on'))sc.classList.remove('on');
  }
  if($('dmClose'))$('dmClose').onclick=closeMembersDrawer;
  if($('scrim'))$('scrim').addEventListener('click',closeMembersDrawer);

  /* ---- Overview ---- */
  function loadOverview(){
    if(!window.db)return;
    Promise.all([
      db.from('profiles').select('id',{count:'exact',head:true}),
      db.from('courses').select('code,is_closed'),
      db.from('library_resources').select('id',{count:'exact',head:true}),
      db.from('moderation_logs').select('actor_name,action,target,details,created_at').order('created_at',{ascending:false}).limit(15)
    ]).then(function(res){
      var pCount=res[0]&&typeof res[0].count==='number'?res[0].count:'–';
      var cRows=(res[1]&&!res[1].error&&res[1].data)||state.courses;
      var lCount=res[2]&&typeof res[2].count==='number'?res[2].count:'–';
      var openCount=cRows.filter(function(c){return !c.is_closed}).length;
      $('kpiStudents').textContent=pCount;
      $('kpiCourses').textContent=cRows.length;
      $('kpiPdfs').textContent=lCount;
      $('kpiGroups').textContent=openCount;
      $('kpiGroupsSub').textContent=(cRows.length-openCount)+' closed';
      if(res[3]&&!res[3].error&&Array.isArray(res[3].data)){
        state.logs=res[3].data;
      }
      renderOverview();
    });
  }
  function renderOverview(){
    var box=$('modLogBox');if(!box)return;
    if(!state.logs.length){
      box.innerHTML='<div class="empty" style="min-height:140px"><h3>No moderation actions yet</h3><p>Actions like adding courses, uploading PDFs, closing groups, or removing members will appear here.</p></div>';
      return;
    }
    box.innerHTML='<div class="log-list">'+state.logs.map(function(l){
      return '<div class="log-row"><div class="log-main"><span class="log-dot"></span><div class="log-txt"><b>'+esc(l.action)+(l.target?' · '+esc(l.target):'')+'</b><small>'+esc(l.actor_name)+(l.details?' — '+esc(l.details):'')+'</small></div></div><span class="log-time">'+esc(fmtTime(l.created_at))+'</span></div>';
    }).join('')+'</div>';
  }
  if($('refreshOverview'))$('refreshOverview').onclick=loadOverview;

  /* ---- Tutors (Super Admin Only) ---- */
  function loadTutors(){
    if(!isSuper()||!window.db)return;
    db.from('user_roles').select('id,name,email,role,assigned_courses,created_at').order('created_at',{ascending:true}).then(function(r){
      if(r.error){toast('Could not load tutors: '+r.error.message);return}
      state.tutors=r.data||[];
      renderTutors();
    });
  }
  function renderTutors(){
    var body=$('tutorsBody'),q=filterText();if(!body)return;
    var rows=state.tutors.filter(function(t){
      return !q||((t.name||'')+' '+(t.email||'')+' '+(t.role||'')).toLowerCase().indexOf(q)>-1;
    });
    if(!rows.length){
      body.innerHTML='<tr><td colspan="5" class="muted">No admins or tutors found.</td></tr>';
      return;
    }
    body.innerHTML=rows.map(function(t){
      var isSup=t.role==='super_admin';
      var courses=Array.isArray(t.assigned_courses)&&t.assigned_courses.length
        ?'<div class="course-chips">'+t.assigned_courses.map(function(c){return '<span class="course-chip">'+esc(c)+'</span>'}).join('')+'</div>'
        :'<span class="muted">'+(isSup?'All courses':'None assigned')+'</span>';
      var self=(t.email||'').toLowerCase()===state.email.toLowerCase();
      return '<tr>'+
        '<td><b>'+esc(t.name||'Unnamed')+'</b></td>'+
        '<td class="muted">'+esc(t.email)+'</td>'+
        '<td><span class="badge-role '+(isSup?'super':'tutor')+'">'+(isSup?'Super Admin':'Course Tutor')+'</span></td>'+
        '<td>'+courses+'</td>'+
        '<td><div class="tbl-acts">'+
          '<button type="button" class="icon-btn edit-tutor" data-id="'+esc(t.id)+'" aria-label="Edit '+esc(t.email)+'">'+ICONS.edit+'</button>'+
          (self?'':'<button type="button" class="icon-btn danger del-tutor" data-id="'+esc(t.id)+'" data-email="'+esc(t.email)+'" aria-label="Revoke '+esc(t.email)+'">'+ICONS.trash+'</button>')+
        '</div></td>'+
      '</tr>';
    }).join('');
  }
  function populateTutorCourses(selected){
    var grid=$('tCoursesGrid');if(!grid)return;
    var selSet={};(selected||[]).forEach(function(c){selSet[c]=true});
    grid.innerHTML=state.courses.map(function(c){
      return '<label class="chk-item"><input type="checkbox" value="'+esc(c.code)+'"'+(selSet[c.code]?' checked':'')+'><span>'+esc(c.code)+'</span></label>';
    }).join('')||'<span class="muted">No courses available</span>';
  }
  function syncTutorCoursesVisibility(){
    var wrap=$('tCoursesWrap'),roleEl=$('tRole');
    if(wrap&&roleEl)wrap.hidden=roleEl.value==='super_admin';
  }
  if($('tRole'))$('tRole').addEventListener('change',syncTutorCoursesVisibility);
  if($('btnAddTutor'))$('btnAddTutor').onclick=function(){
    $('dlgTutorTitle').textContent='Add Course Tutor';
    $('tName').value='';$('tEmail').value='';$('tEmail').disabled=false;
    setAdmDropdownValue('ddTRole','tutor');
    populateTutorCourses([]);
    syncTutorCoursesVisibility();
    openModal('dlgTutor');
  };
  if($('tutorsBody'))$('tutorsBody').onclick=function(e){
    var ed=e.target.closest('.edit-tutor'),del=e.target.closest('.del-tutor');
    if(ed){
      var t=state.tutors.find(function(x){return String(x.id)===ed.dataset.id});
      if(!t)return;
      $('dlgTutorTitle').textContent='Edit Admin / Tutor';
      $('tName').value=t.name||'';$('tEmail').value=t.email||'';$('tEmail').disabled=true;
      setAdmDropdownValue('ddTRole',t.role||'tutor');
      populateTutorCourses(t.assigned_courses||[]);
      syncTutorCoursesVisibility();
      openModal('dlgTutor');
    }else if(del){
      var email=del.dataset.email,id=del.dataset.id;
      sbConfirm({title:'Revoke admin access?',text:email+' will immediately lose access to the Admin Dashboard.',ok:'Revoke',danger:true,icon:'trash'}).then(function(y){
        if(!y)return;
        db.from('user_roles').delete().eq('id',id).then(function(r){
          if(r.error){toast('Could not revoke: '+r.error.message);return}
          logAction('Revoked admin',email,'Removed role access');
          toast('Access revoked');loadTutors();
        });
      });
    }
  };
  if($('formTutor'))$('formTutor').onsubmit=function(e){
    e.preventDefault();
    setModalErr('tErr','');
    var name=$('tName').value.trim(),email=$('tEmail').value.trim().toLowerCase(),role=$('tRole').value;
    if(!name)return setModalErr('tErr','Please enter the tutor’s full name.');
    if(!email||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return setModalErr('tErr','Please enter a valid email address.');
    var assigned=role==='super_admin'?[]:[].slice.call($('tCoursesGrid').querySelectorAll('input:checked')).map(function(i){return i.value});
    var btn=$('tSubmit');btn.disabled=true;btn.textContent='Saving…';
    db.from('user_roles').upsert({name:name,email:email,role:role,assigned_courses:assigned},{onConflict:'email'}).then(function(r){
      btn.disabled=false;btn.textContent=btn.dataset.label||'Save Tutor';
      if(r.error){setModalErr('tErr',r.error.message||'Could not save tutor.');return}
      closeModal($('dlgTutor'));
      logAction('Saved '+role,email,assigned.length?assigned.join(', '):(role==='super_admin'?'All courses':'No specific courses'));
      toast('Tutor saved');loadTutors();
    });
  };

  /* ---- Courses ---- */
  function loadCourses(){
    if(!window.db)return Promise.resolve();
    return Promise.all([
      db.from('courses').select('code,title,school,dept,level,color,is_closed').order('code'),
      db.from('group_members').select('course_code')
    ]).then(function(res){
      if(res[0].error){toast('Could not load courses: '+res[0].error.message);return}
      state.courses=res[0].data||[];
      var counts={};
      ((res[1]&&!res[1].error&&res[1].data)||[]).forEach(function(m){
        counts[m.course_code]=(counts[m.course_code]||0)+1;
      });
      state.memberCounts=counts;
      populateCourseSelects();
      renderCourses();
      renderModGroups();
    });
  }
  function populateCourseSelects(){
    var opts=state.courses.map(function(c){
      return {v:c.code,l:c.code+' — '+(c.title||c.dept||'')};
    });
    setAdmDropdownOptions('ddPCourse',opts,$('pCourse')?$('pCourse').value:'');
  }
  function renderCourses(){
    var body=$('coursesBody'),q=filterText();if(!body)return;
    var rows=state.courses.filter(function(c){
      return !q||(c.code+' '+(c.title||'')+' '+(c.dept||'')+' '+(c.school||'')).toLowerCase().indexOf(q)>-1;
    });
    if(!rows.length){
      body.innerHTML='<tr><td colspan="6" class="muted">No courses match your filter.</td></tr>';
      return;
    }
    body.innerHTML=rows.map(function(c){
      var closed=!!c.is_closed;
      return '<tr>'+
        '<td><b>'+esc(c.code)+'</b></td>'+
        '<td>'+esc(c.title||'Untitled Course')+'</td>'+
        '<td class="muted">'+esc(c.dept||'General')+(c.school?' · '+esc(c.school):'')+'</td>'+
        '<td>'+esc((c.level||100)+'L')+'</td>'+
        '<td>'+esc(state.memberCounts[c.code]||0)+'</td>'+
        '<td><span class="status-pill '+(closed?'closed':'open')+'">'+(closed?'Closed':'Open')+'</span></td>'+
      '</tr>';
    }).join('');
  }
  if($('btnAddCourse'))$('btnAddCourse').onclick=function(){
    $('cCode').value='';$('cTitle').value='';$('cDept').value='';$('cSchool').value='';
    setAdmDropdownValue('ddCLevel','100');$('cColor').value='#FF5B1F';
    openModal('dlgCourse');
  };
  if($('formCourse'))$('formCourse').onsubmit=function(e){
    e.preventDefault();
    setModalErr('cErr','');
    var code=$('cCode').value.trim().toUpperCase().replace(/\s+/g,' ');
    var title=$('cTitle').value.trim();
    var pref=code.slice(0,3)||'GEN';
    var dept=$('cDept').value.trim()||pref;
    var school=$('cSchool').value.trim()||'General Studies';
    var level=Number($('cLevel').value)||100;
    var color=$('cColor').value||'#FF5C1A';
    if(!code)return setModalErr('cErr','Please enter a course code (e.g. CSC 201).');
    if(!title)return setModalErr('cErr','Please enter a course title.');
    var btn=$('cSubmit');btn.disabled=true;btn.textContent='Adding…';
    db.from('courses').insert({
      code:code,title:title,dept:dept,school:school,level:level,color:color,is_closed:false
    }).then(function(r){
      btn.disabled=false;btn.textContent=btn.dataset.label||'Add Course';
      if(r.error){setModalErr('cErr',r.error.message||'Could not add course.');return}
      closeModal($('dlgCourse'));
      logAction('Added course',code,title);
      toast('Course '+code+' added');
      loadCourses();
    });
  };

  /* ---- Library ---- */
  function loadLibrary(){
    if(!window.db)return;
    db.from('library_resources')
      .select('id,course_code,title,type,level,file_path,file_url,file_size,uploaded_by,created_at')
      .neq('course_code','review')
      .order('created_at',{ascending:false})
      .limit(200)
      .then(function(r){
        if(r.error){toast('Could not load library: '+r.error.message);return}
        state.library=r.data||[];
        renderLibrary();
      });
  }
  function renderLibrary(){
    var body=$('libraryBody'),q=filterText();if(!body)return;
    var rows=state.library.filter(function(r){
      return !q||((r.title||'')+' '+(r.course_code||'')+' '+(r.type||'')).toLowerCase().indexOf(q)>-1;
    });
    if(!rows.length){
      body.innerHTML='<tr><td colspan="5" class="muted">No library PDFs found.</td></tr>';
      return;
    }
    body.innerHTML=rows.map(function(r){
      return '<tr>'+
        '<td><b>'+esc(r.title)+'</b><br><small class="muted">'+esc(r.type||'Material')+(r.level?' · '+esc(r.level):'')+'</small></td>'+
        '<td><span class="course-chip">'+esc(r.course_code)+'</span></td>'+
        '<td class="muted">'+esc(fmtSize(r.file_size))+'</td>'+
        '<td class="muted">'+esc(r.uploaded_by||'StudyHub')+'</td>'+
        '<td><div class="tbl-acts">'+
          '<button type="button" class="icon-btn dl-pdf" data-id="'+esc(r.id)+'" aria-label="Open '+esc(r.title)+'">'+ICONS.dl+'</button>'+
          '<button type="button" class="icon-btn danger del-pdf" data-id="'+esc(r.id)+'" aria-label="Delete '+esc(r.title)+'">'+ICONS.trash+'</button>'+
        '</div></td>'+
      '</tr>';
    }).join('');
  }
  if($('btnUploadPdf'))$('btnUploadPdf').onclick=function(){
    populateCourseSelects();
    setAdmDropdownValue('ddPType','Lecture Note');
    setAdmDropdownValue('ddPLevel','100 Level');
    $('pTitle').value='';$('pFile').value='';
    openModal('dlgPdf');
  };
  if($('formPdf'))$('formPdf').onsubmit=function(e){
    e.preventDefault();
    setModalErr('pErr','');
    var title=$('pTitle').value.trim(),code=$('pCourse').value,type=$('pType').value,level=$('pLevel').value;
    var file=$('pFile').files&&$('pFile').files[0];
    if(!title)return setModalErr('pErr','Please enter a material title.');
    if(!file)return setModalErr('pErr','Please select a PDF file to upload.');
    if(file.size>50*1024*1024)return setModalErr('pErr','PDF must be 50 MB or smaller.');
    var safeName=file.name.replace(/[^a-zA-Z0-9._-]+/g,'-');
    var path=code.replace(/\s+/g,'_')+'/'+Date.now()+'-'+safeName;
    var btn=$('pSubmit');btn.disabled=true;btn.textContent='Uploading…';
    db.storage.from('library').upload(path,file,{contentType:'application/pdf'}).then(function(up){
      if(up.error)throw up.error;
      return db.from('library_resources').insert({
        course_code:code,title:title,type:type,level:level,
        file_path:path,file_size:file.size,uploaded_by:state.name||state.email||'Admin'
      });
    }).then(function(ins){
      btn.disabled=false;btn.textContent=btn.dataset.label||'Upload PDF';
      if(ins&&ins.error)throw ins.error;
      closeModal($('dlgPdf'));
      logAction('Uploaded PDF',code,title);
      toast('PDF uploaded to Library');
      loadLibrary();
    }).catch(function(err){
      btn.disabled=false;btn.textContent=btn.dataset.label||'Upload PDF';
      setModalErr('pErr',(err&&err.message)||'Upload failed. Check permissions.');
    });
  };
  if($('libraryBody'))$('libraryBody').onclick=function(e){
    var dl=e.target.closest('.dl-pdf'),del=e.target.closest('.del-pdf');
    if(dl){
      var item=state.library.find(function(x){return String(x.id)===dl.dataset.id});
      if(!item)return;
      if(item.file_url){var su=safeUrl(item.file_url);if(su)window.open(su,'_blank','noopener');else toast('Invalid file URL');return}
      if(item.file_path){
        db.storage.from('library').createSignedUrl(item.file_path,120).then(function(r){
          var su=r.data&&safeUrl(r.data.signedUrl);
          if(r.error||!su)return toast('Could not open file');
          window.open(su,'_blank','noopener');
        });
      }
    }else if(del){
      var target=state.library.find(function(x){return String(x.id)===del.dataset.id});
      if(!target)return;
      sbConfirm({title:'Delete PDF material?',text:'"'+target.title+'" will be permanently removed from the Library.',ok:'Delete',danger:true,icon:'trash'}).then(function(y){
        if(!y)return;
        db.from('library_resources').delete().eq('id',target.id).then(function(r){
          if(r.error){toast('Could not delete: '+r.error.message);return}
          if(target.file_path)db.storage.from('library').remove([target.file_path]);
          logAction('Deleted PDF',target.course_code,target.title);
          toast('PDF deleted');loadLibrary();
        });
      });
    }
  };

  /* ---- Group Moderation ---- */
  function loadModeration(){
    loadCourses().then(function(){
      if(!state.modCourse&&state.courses.length)selectModGroup(state.courses[0].code);
      else renderModHeader();
    });
  }
  function renderModGroups(){
    var box=$('modGroups'),q=filterText();if(!box)return;
    var items=state.courses.filter(function(c){
      return !q||(c.code+' '+(c.title||'')+' '+(c.dept||'')).toLowerCase().indexOf(q)>-1;
    });
    if(!items.length){
      box.innerHTML='<div class="empty" style="min-height:180px"><h3>No groups found</h3></div>';
      return;
    }
    box.innerHTML=items.map(function(c){
      var closed=!!c.is_closed,cnt=state.memberCounts[c.code]||0;
      var col=/^#[0-9a-f]{3,8}$/i.test(c.color||'')?c.color:'#FF5C1A';
      return '<button type="button" class="mod-gbtn" data-code="'+esc(c.code)+'" aria-current="'+(c.code===state.modCourse?'true':'false')+'">'+
        '<div class="mod-gleft"><span class="badge" style="background:'+col+'">'+esc(c.code.slice(0,3))+'</span>'+
        '<div class="mod-gtxt"><b>'+esc(c.code)+'</b><small>'+cnt+(cnt===1?' member':' members')+'</small></div></div>'+
        '<span class="status-pill '+(closed?'closed':'open')+'">'+(closed?'Closed':'Open')+'</span>'+
      '</button>';
    }).join('');
  }
  function renderModHeader(){
    var c=state.courses.find(function(x){return x.code===state.modCourse});
    if(!c){
      $('modChatActions').hidden=true;$('modGroupStatus').hidden=true;
      return;
    }
    var closed=!!c.is_closed,col=/^#[0-9a-f]{3,8}$/i.test(c.color||'')?c.color:'#FF5C1A';
    $('modBadge').textContent=c.code.slice(0,3);$('modBadge').style.background=col;
    $('modGroupTitle').textContent=c.code+' group';
    $('modGroupSub').textContent=c.title||c.dept||'Course discussion';
    $('modGroupStatus').hidden=false;
    $('modGroupStatus').className='status-pill '+(closed?'closed':'open');
    $('modGroupStatus').textContent=closed?'Closed':'Open';
    $('modMemberCount').textContent=state.memberCounts[c.code]||0;
    $('btnToggleGroup').textContent=closed?'Reopen Group':'Close Group';
    $('btnToggleGroup').className=closed?'btn sm':'btn outline sm';
    $('modChatActions').hidden=false;
  }
  function selectModGroup(code){
    state.modCourse=code;
    $('modSplit').classList.add('chatting');
    renderModGroups();renderModHeader();
    loadGroupMessages(code);
  }
  if($('modGroups'))$('modGroups').onclick=function(e){
    var b=e.target.closest('.mod-gbtn');
    if(b)selectModGroup(b.dataset.code);
  };
  if($('modBack'))$('modBack').onclick=function(){$('modSplit').classList.remove('chatting')};

  function loadGroupMessages(code){
    if(!window.db||!code)return;
    $('modMsgs').innerHTML='<div class="empty" style="min-height:180px"><p>Loading messages…</p></div>';
    db.from('messages')
      .select('id,course_code,user_id,sender_name,body,files,created_at')
      .eq('course_code',code)
      .order('id',{ascending:false})
      .limit(100)
      .then(function(r){
        if(r.error){$('modMsgs').innerHTML='<div class="empty" style="min-height:180px"><p>Could not load messages.</p></div>';return}
        state.modMessages=(r.data||[]).reverse();
        renderModMessages();
      });
  }
  function renderModMessages(){
    var box=$('modMsgs'),q=filterText();if(!box)return;
    if(!state.modCourse){
      box.innerHTML='<div class="empty" style="min-height:220px"><h3>Select a course group</h3><p>Pick any group on the left to inspect messages and manage members.</p></div>';
      return;
    }
    var list=state.modMessages.filter(function(m){
      return !q||((m.sender_name||'')+' '+(m.body||'')).toLowerCase().indexOf(q)>-1;
    });
    if(!list.length){
      box.innerHTML='<div class="empty" style="min-height:220px"><h3>No messages</h3><p>This group has no messages matching your filter.</p></div>';
      return;
    }
    box.innerHTML=list.map(function(m){
      var files=(m.files||[]).map(function(f){return '<span class="mod-file-pill">'+esc(f.name||'Attachment')+'</span>'}).join('');
      return '<div class="mod-msg" data-id="'+esc(m.id)+'">'+
        '<div class="mod-msg-body">'+
          '<div class="mod-msg-meta"><b>'+esc(m.sender_name||'Student')+'</b><small>'+esc(fmtTime(m.created_at))+'</small></div>'+
          (m.body?'<div class="mod-msg-text">'+esc(m.body)+'</div>':'')+
          (files?'<div class="mod-msg-files">'+files+'</div>':'')+
        '</div>'+
        '<button type="button" class="icon-btn danger del-msg" data-id="'+esc(m.id)+'" aria-label="Delete message">'+ICONS.trash+'</button>'+
      '</div>';
    }).join('');
    box.scrollTop=box.scrollHeight;
  }
  if($('modMsgs'))$('modMsgs').onclick=function(e){
    var b=e.target.closest('.del-msg');if(!b)return;
    var m=state.modMessages.find(function(x){return String(x.id)===b.dataset.id});
    if(!m)return;
    sbConfirm({title:'Delete message?',text:'This message from '+(m.sender_name||'student')+' will be permanently deleted for everyone.',ok:'Delete',danger:true,icon:'trash'}).then(function(y){
      if(!y)return;
      db.from('messages').delete().eq('id',m.id).then(function(r){
        if(r.error){toast('Could not delete message: '+r.error.message);return}
        if(m.files&&m.files.length)db.storage.from('forum-files').remove(m.files.map(function(f){return f.path}));
        state.modMessages=state.modMessages.filter(function(x){return x.id!==m.id});
        renderModMessages();
        logAction('Deleted message',m.course_code,'From '+(m.sender_name||'student'));
        toast('Message deleted');
      });
    });
  };

  if($('btnViewMembers'))$('btnViewMembers').onclick=openMembersDrawer;
  function loadGroupMembers(code){
    var box=$('dmList');if(!box||!code)return;
    box.innerHTML='<p class="muted">Loading members…</p>';
    db.from('group_members')
      .select('user_id,course_code,created_at')
      .eq('course_code',code)
      .order('created_at',{ascending:true})
      .then(function(r){
        if(r.error){box.innerHTML='<p class="muted">Could not load members.</p>';return}
        var rows=r.data||[],ids=rows.map(function(x){return x.user_id});
        if(!ids.length){state.modMembers=[];renderGroupMembers();return}
        db.from('profiles').select('id,full_name,level').in('id',ids).then(function(pr){
          var map={};
          ((pr&&!pr.error&&pr.data)||[]).forEach(function(p){map[p.id]=p});
          state.modMembers=rows.map(function(x){
            var p=map[x.user_id]||{};
            return {user_id:x.user_id,course_code:x.course_code,name:p.full_name||'Student',level:p.level||'',created_at:x.created_at};
          });
          renderGroupMembers();
        });
      });
  }
  function renderGroupMembers(){
    var box=$('dmList');if(!box)return;
    if(!state.modMembers.length){
      box.innerHTML='<div class="empty" style="min-height:160px"><h3>No members</h3><p>No students have joined this group yet.</p></div>';
      return;
    }
    box.innerHTML=state.modMembers.map(function(m){
      return '<div class="mem-row">'+
        '<div class="mem-info"><b>'+esc(m.name)+'</b><small>'+(m.level?esc(m.level)+' · ':'')+'Joined '+esc(fmtTime(m.created_at))+'</small></div>'+
        '<button type="button" class="btn outline sm rm-mem" data-uid="'+esc(m.user_id)+'" data-name="'+esc(m.name)+'">Remove</button>'+
      '</div>';
    }).join('');
  }
  if($('dmList'))$('dmList').onclick=function(e){
    var b=e.target.closest('.rm-mem');if(!b)return;
    var uid=b.dataset.uid,name=b.dataset.name,code=state.modCourse;
    sbConfirm({title:'Remove '+name+'?',text:'They will be removed from the '+code+' group and can no longer post until they rejoin.',ok:'Remove',danger:true,icon:'out'}).then(function(y){
      if(!y)return;
      db.from('group_members').delete().eq('user_id',uid).eq('course_code',code).then(function(r){
        if(r.error){toast('Could not remove member: '+r.error.message);return}
        state.modMembers=state.modMembers.filter(function(m){return m.user_id!==uid});
        state.memberCounts[code]=Math.max(0,(state.memberCounts[code]||1)-1);
        renderGroupMembers();renderModHeader();renderModGroups();
        logAction('Removed member',code,name);
        toast('Member removed');
      });
    });
  };

  if($('btnToggleGroup'))$('btnToggleGroup').onclick=function(){
    var c=state.courses.find(function(x){return x.code===state.modCourse});
    if(!c)return;
    var next=!c.is_closed;
    sbConfirm({
      title:(next?'Close ':'Reopen ')+c.code+' group?',
      text:next?'Students will not be able to send messages or join this group while it is closed.':'Students will be able to join and send messages again.',
      ok:next?'Close Group':'Reopen Group',
      danger:next,
      icon:'warn'
    }).then(function(y){
      if(!y)return;
      db.from('courses').update({is_closed:next}).eq('code',c.code).then(function(r){
        if(r.error){toast('Could not update group: '+r.error.message);return}
        c.is_closed=next;
        renderModHeader();renderModGroups();renderCourses();
        logAction(next?'Closed group':'Reopened group',c.code,'');
        toast(c.code+(next?' closed':' reopened'));
      });
    });
  };

  function listenModeration(){
    if(!window.db||!db.channel)return;
    db.channel('admin-moderation')
      .on('postgres_changes',{event:'INSERT',schema:'public',table:'messages'},function(p){
        if(p.new&&p.new.course_code===state.modCourse){
          state.modMessages.push(p.new);
          renderModMessages();
        }
      })
      .on('postgres_changes',{event:'DELETE',schema:'public',table:'messages'},function(p){
        if(p.old&&p.old.id){
          state.modMessages=state.modMessages.filter(function(m){return m.id!==p.old.id});
          renderModMessages();
        }
      })
      .on('postgres_changes',{event:'UPDATE',schema:'public',table:'courses'},function(p){
        if(!p.new)return;
        var c=state.courses.find(function(x){return x.code===p.new.code});
        if(c){c.is_closed=!!p.new.is_closed;renderModGroups();renderModHeader();renderCourses()}
      })
      .subscribe();
  }

  /* ---- Admin Logout ---- */
  document.addEventListener('click',function(e){
    var out=e.target.closest('[data-admin-logout]');
    if(!out)return;
    e.preventDefault();
    if(window.db&&db.auth){
      db.auth.signOut().then(function(){location.replace('admin-login.html')},function(){location.replace('admin-login.html')});
    }else{
      location.replace('admin-login.html');
    }
  });

  /* ---- Access Guard ---- */
  function deny(title,text){
    $('admGuard').hidden=false;$('admApp').hidden=true;
    $('guardTitle').textContent=title;$('guardText').textContent=text;$('guardBack').hidden=false;
  }
  $('admGuard').hidden=false;

  SH.ready.then(function(d){
    if(!window.db)return deny('Offline','Connect to the internet to access the Admin Dashboard.');
    db.auth.getSession().then(function(res){
      var sess=res&&res.data&&res.data.session;
      if(!sess){location.replace('admin-login.html');return}
      state.me=sess.user.id;
      state.email=(sess.user.email||'').trim().toLowerCase();
      state.name=(d&&d.profile&&d.profile.name)||state.email;

      function lookupRole(){
        return db.from('user_roles')
          .select('role,assigned_courses,name,email,user_id')
          .eq('user_id',state.me)
          .maybeSingle()
          .then(function(r){
            if(r.error||r.data||!state.email)return r;
            return db.from('user_roles')
              .select('role,assigned_courses,name,email,user_id')
              .ilike('email',state.email)
              .maybeSingle();
          });
      }

      lookupRole()
        .then(function(r){
          if(r.error){
            console.error('[Admin] user_roles lookup error:',r.error);
            return deny('Admin role check failed',(r.error.message||'Could not query user_roles.')+(r.error.code?' (code: '+r.error.code+')':''));
          }
          if(!r.data||['super_admin','tutor'].indexOf(r.data.role)<0){
            return deny('Access restricted','No admin role found for '+(state.email||'this account')+'.');
          }
          state.role=r.data.role;
          state.assigned=Array.isArray(r.data.assigned_courses)?r.data.assigned_courses:[];
          if(r.data.name)state.name=r.data.name;

          $('admGuard').hidden=true;$('admApp').hidden=false;
          var pill=$('rolePill');
          pill.hidden=false;
          pill.className='role-pill '+(isSuper()?'super':'tutor');
          pill.textContent=isSuper()?'Super Admin':'Course Tutor';
          if($('admUserRole'))$('admUserRole').textContent=pill.textContent;
          if(isSuper())$('tabTutors').hidden=false;

          loadCourses().then(function(){
            loadOverview();
            listenModeration();
          });
        });
    });
  });
})();
