/* Library page */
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

  var PAGE_SIZE=12;
  var rows=[],page=0,total=0,tab='',reqId=0,searchTimer=null,readyOk=false;
  var DL='<span class="material-symbols-rounded ic" aria-hidden="true">download</span>';

  function esc(s){
    return String(s==null?'':s).replace(/[&<>"']/g,function(c){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
    });
  }
  function fmtSize(bytes){
    if(!bytes||bytes<=0)return '';
    if(bytes<1024)return bytes+' B';
    if(bytes<1024*1024)return Math.round(bytes/1024)+' KB';
    return (bytes/(1024*1024)).toFixed(1)+' MB';
  }
  function normCode(c){return String(c||'').replace(/^MTS\b/i,'MTH')}
  function normTitle(t){return String(t||'').replace(/\bMTS\b/gi,'MTH')}
  function fname(r,ext){return (r.code+' '+r.title).replace(/[^A-Za-z0-9]+/g,'-').replace(/^-|-$/g,'')+'.'+ext}

  function showLoading(){
    $('list').setAttribute('aria-busy','true');
    $('list').innerHTML='<div class="lib-state"><span class="lib-spin" aria-hidden="true"></span><h3>Loading library materials…</h3><p>Fetching PDFs for your current filters.</p></div>';
    $('pager').hidden=true;
  }

  function showError(msg){
    $('list').setAttribute('aria-busy','false');
    $('list').innerHTML='<div class="lib-state"><h3>Could not load library</h3><p>'+esc(msg||'Check your internet connection and try again.')+'</p><button type="button" class="btn" id="libRetry">Retry</button></div>';
    $('pager').hidden=true;
    var retry=$('libRetry');
    if(retry)retry.onclick=function(){loadPage(page)};
  }

  function drawList(){
    $('list').setAttribute('aria-busy','false');
    if(!rows.length){
      $('list').innerHTML='<div class="empty"><span class="tile"><span class="material-symbols-rounded ic" aria-hidden="true">search</span></span><h3>No matching resources</h3><p>Try another search, course, tab or level.</p></div>';
      $('pager').hidden=true;
      return;
    }
    $('list').innerHTML=rows.map(function(r,i){
      var size=fmtSize(r.size);
      var meta=esc(r.title)+(size?' · '+size:'');
      var typeLabel=r.type==='review'?'Needs review':r.type;
      var codeLabel=r.code==='review'?'General':r.code;
      return '<div class="item"><span class="pdf">PDF</span><div><b>'+esc(codeLabel)+' · '+esc(typeLabel)+'</b><small>'+meta+'</small></div><button type="button" class="ghost dl" data-i="'+i+'" aria-label="Download '+esc(r.title)+'" title="Download">'+DL+'</button></div>';
    }).join('');
    drawPager();
  }

  function drawPager(){
    var pager=$('pager');
    if(total<=PAGE_SIZE){pager.hidden=true;pager.innerHTML='';return}
    var start=page*PAGE_SIZE+1;
    var end=Math.min(total,(page+1)*PAGE_SIZE);
    var totalPages=Math.ceil(total/PAGE_SIZE);
    pager.hidden=false;
    pager.innerHTML='<span>Showing '+start+'–'+end+' of '+total+'</span><div class="pager-btns"><button type="button" class="ghost" id="pgPrev"'+(page<=0?' disabled':'')+'>Previous</button><button type="button" class="ghost" id="pgNext"'+(page+1>=totalPages?' disabled':'')+'>Next</button></div>';
    $('pgPrev').onclick=function(){if(page>0)loadPage(page-1)};
    $('pgNext').onclick=function(){if(page+1<totalPages)loadPage(page+1)};
  }

  function populateCourses(){
    var sel=$('course');
    if(!sel)return;
    var catalog=(window.SH&&SH.data&&Array.isArray(SH.data.catalog))?SH.data.catalog:[];
    var seen={},codes=[];
    function addCode(code){
      if(!code||code==='review')return;
      if(!seen[code]){seen[code]=true;codes.push(code)}
    }
    catalog.forEach(function(c){if(c)addCode(normCode(c.code))});
    ['BIO 101','CHE 101','MTH 101','PHY 101','PHY 103'].forEach(addCode);

    function renderOptions(){
      var cur=sel.value;
      sel.innerHTML='<option value="">All courses</option>';
      codes.slice().sort().forEach(function(code){
        var opt=document.createElement('option');
        opt.value=code;opt.textContent=code;
        sel.appendChild(opt);
      });
      if(cur&&seen[cur])sel.value=cur;
    }
    renderOptions();

    if(window.db){
      db.from('library_resources')
        .select('course_code')
        .neq('course_code','review')
        .neq('type','review')
        .or('level.is.null,level.neq.review')
        .limit(2000)
        .then(function(r){
          if(r&&!r.error&&Array.isArray(r.data)){
            r.data.forEach(function(row){addCode(normCode(row.course_code))});
            renderOptions();
          }
        });
    }
  }

  function loadPage(targetPage){
    if(!readyOk)return;
    if(!window.db){showError('Database connection is unavailable.');return}
    page=Math.max(0,targetPage||0);
    var id=++reqId;
    showLoading();

    var qEl=document.querySelector('header .search input');
    var qText=(qEl?qEl.value:'').trim().replace(/[,()]/g,' ');
    var course=$('course')?$('course').value:'';
    var lvl=$('lvl').value;
    var from=page*PAGE_SIZE;
    var to=from+PAGE_SIZE-1;

    var query=db
      .from('library_resources')
      .select('course_code,title,type,level,file_path,file_url,file_size',{count:'exact'})
      .neq('course_code','review')
      .neq('type','review')
      .or('level.is.null,level.neq.review')
      .or('file_url.is.null,file_url.not.ilike.%test_pdf_upload.pdf%');

    if(tab)query=query.eq('type',tab);
    if(course){
      if(/^MTH\b/i.test(course))query=query.in('course_code',[course,course.replace(/^MTH\b/i,'MTS')]);
      else query=query.eq('course_code',course);
    }
    if(lvl){
      var lvlLabel=lvl+'00 Level';
      query=query.or('level.eq.'+lvlLabel+',course_code.ilike.% '+lvl+'%');
    }
    if(qText){
      if(/\bmth\b/i.test(qText)){
        var qAlt=qText.replace(/\bmth\b/gi,'MTS');
        query=query.or('course_code.ilike.%'+qText+'%,title.ilike.%'+qText+'%,course_code.ilike.%'+qAlt+'%,title.ilike.%'+qAlt+'%');
      }else{
        query=query.or('course_code.ilike.%'+qText+'%,title.ilike.%'+qText+'%');
      }
    }

    query
      .order('course_code',{ascending:true})
      .order('title',{ascending:true})
      .range(from,to)
      .then(function(r){
        if(id!==reqId)return;
        if(r.error){showError('Could not load the Library. Check your internet and try again.');return}
        total=typeof r.count==='number'?r.count:(r.data?r.data.length:0);
        rows=(r.data||[]).map(function(x){
          return{
            code:normCode(x.course_code),
            title:normTitle(x.title),
            type:x.type,
            level:x.level,
            path:x.file_path,
            url:x.file_url,
            size:x.file_size
          };
        });
        drawList();
      },function(){
        if(id!==reqId)return;
        showError('Could not load the Library. Check your internet and try again.');
      });
  }

  if($('type'))$('type').onchange=function(){
    tab=this.value;
    loadPage(0);
  };

  $('list').onclick=function(e){
    var b=e.target.closest('button.dl');if(!b)return;
    var r=rows[+b.dataset.i];if(!r)return;
    var ext=((r.url||r.path||'pdf').split('?')[0].split('.').pop()||'pdf').toLowerCase();
    var downloadName=fname(r,ext);

    function markDone(){
      b.classList.add('done');
      b.innerHTML='<span class="material-symbols-rounded ic" aria-hidden="true">check</span>';
      setTimeout(function(){b.classList.remove('done');b.innerHTML=DL},1800);
    }

    function safeUrl(u){
      if(!u||typeof u!=='string')return '';
      try{var p=new URL(u,location.origin);return(p.protocol==='https:'||p.protocol==='http:')?p.href:''}catch(e){return ''}
    }

    var safeFileUrl=safeUrl(r.url);
    if(safeFileUrl){
      fetch(safeFileUrl).then(function(res){
        if(!res.ok)throw new Error('HTTP '+res.status);
        return res.blob();
      }).then(function(blob){
        var u=URL.createObjectURL(blob);
        var a=document.createElement('a');
        a.href=u;a.download=downloadName;
        document.body.append(a);a.click();a.remove();
        setTimeout(function(){URL.revokeObjectURL(u)},1000);
        markDone();
      }).catch(function(){
        window.open(safeFileUrl,'_blank','noopener');
        markDone();
      });
      return;
    }

    if(r.path){
      db.storage.from('library').createSignedUrl(r.path,120,{download:downloadName}).then(function(x){
        var su=x.data&&safeUrl(x.data.signedUrl);
        if(x.error||!su){alert('Could not download this file. Check your internet and try again.');return}
        location.assign(su);
        markDone();
      });
    }
  };

  var qEl=document.querySelector('header .search input');
  if(qEl){
    qEl.dataset.contextual='1';
    qEl.addEventListener('input',function(){
      clearTimeout(searchTimer);
      searchTimer=setTimeout(function(){loadPage(0)},250);
    });
  }
  if($('course'))$('course').onchange=function(){loadPage(0)};
  $('lvl').onchange=function(){loadPage(0)};

  showLoading();
  SH.ready.then(function(){
    readyOk=true;
    populateCourses();
    loadPage(0);
  });
})();
