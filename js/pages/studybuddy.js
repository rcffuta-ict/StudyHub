/* Studybuddy page */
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
  /* ---- StudyBuddy chat ---- */
  var SUG=[['Explain a topic','Break down a hard idea step by step','Explain this topic to me in simple terms: ','<span class="material-symbols-rounded ic" aria-hidden="true">lightbulb</span>'],
    ['Quiz me','Practice questions on a course','Quiz me on a course I am studying.','<span class="material-symbols-rounded ic" aria-hidden="true">check_circle</span>'],
    ['Plan my exams','Plan the days before your exams','Help me make a study plan for my exams.','<span class="material-symbols-rounded ic" aria-hidden="true">calendar_today</span>'],
    ['Solve a past question','Work through it one step at a time','Show me how to solve this past question step by step: ','<span class="material-symbols-rounded ic" aria-hidden="true">calculate</span>']];
  var BIG='<svg class="ic3d" viewBox="0 0 32 32" aria-hidden="true"><ellipse class="sb-shadow" cx="16" cy="29.2" rx="8" ry="1.6" fill="#000" opacity=".18"/><g class="sb-bob"><path d="M16 7V3.6" stroke="#B93A0A" stroke-width="1.6" stroke-linecap="round"/><circle cx="16" cy="3.2" r="2.2" fill="url(#sbBall)"/><circle cx="16" cy="17.5" r="11.5" fill="url(#sbBody)"/><rect x="7.2" y="12.2" width="17.6" height="10.6" rx="5.3" fill="#2A1209"/><g class="sb-eyes"><ellipse cx="12.4" cy="17" rx="2.1" ry="2.5" fill="#fff"/><ellipse cx="19.6" cy="17" rx="2.1" ry="2.5" fill="#fff"/><circle cx="12.9" cy="16.4" r=".9" fill="#2A1209"/><circle cx="20.1" cy="16.4" r=".9" fill="#2A1209"/></g><path d="M13.4 21c1.5 1.3 3.7 1.3 5.2 0" stroke="#FFB38A" stroke-width="1.3" stroke-linecap="round" fill="none"/><ellipse cx="10.6" cy="9.4" rx="4.2" ry="2.3" fill="#fff" opacity=".4" transform="rotate(-30 10.6 9.4)"/></g><path class="sb-spark" d="M27 6l.9 2.3 2.3.9-2.3.9L27 12.4l-.9-2.3-2.3-.9 2.3-.9z" fill="#FFD24A"/></svg>',chats=[],cur=null,busy=false;
  var reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function uid(){return window.crypto&&crypto.randomUUID?crypto.randomUUID():'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,function(c){var r=Math.random()*16|0;return(c==='x'?r:(r&3|8)).toString(16)})}
  function save(c){SH.saveChat(c)}
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
  function html(t,c,h){var e=el(t,c);e.innerHTML=h;return e}
  var MINI='<span class="mini"><svg viewBox="0 0 32 32" aria-hidden="true"><use href="#sbSym"/></svg></span>';
  var courseMap={};
  function syncCourseUI(){
    var sel=$('course'),ta=$('t');
    if(!sel||!ta)return;
    var code=sel.value,info=code?courseMap[code]:null;
    ta.placeholder=code?(info&&info.title?'Ask about '+code+' ('+info.title+')…':'Ask about '+code+'…'):'Ask about a topic or past question…';
  }
  /* Call the Supabase Edge Function (studybuddy-chat) which proxies to Gemini */
  async function askAI(messages){
    var recent=messages.slice(-20).map(function(m){
      var item={role:m.role,text:m.text||''};
      if(m.course)item.course=m.course;
      if(m.files&&m.files.length){
        var docBlocks=[],extraFiles=[];
        m.files.forEach(function(a){
          if(a.extractedText){
            docBlocks.push('[The user attached "'+a.name+'". Below is the extracted text from that document:]\n---\n'+a.extractedText+'\n---');
          }else{
            var f={name:a.name,size:a.size,voice:!!a.voice,dur:a.dur};
            if(a.mimeType&&a.data){f.mimeType=a.mimeType;f.data=a.data}
            extraFiles.push(f);
          }
        });
        if(docBlocks.length&&m.role==='user'){
          item.text=docBlocks.join('\n\n')+(item.text?'\n\n'+item.text:'');
        }
        if(extraFiles.length)item.files=extraFiles;
      }
      return item;
    });
    var last=recent[recent.length-1];
    var course=(last&&last.course)||($('course')?$('course').value:'')||'';
    var meta=course?courseMap[course]:null;
    var courseInfo=meta?{
      code:meta.code,
      title:meta.title||'',
      dept:meta.dept||'',
      level:meta.level||'',
      topics:Array.isArray(meta.topics)?meta.topics:undefined
    }:undefined;
    if(!window.db){
      console.error('StudyBuddy error: Supabase client (db) is not available.');
      return 'Sorry, I couldn\'t reach StudyBuddy right now. Please check your connection and try again.';
    }
    try{
      const { data, error } = await db.functions.invoke('studybuddy-chat', {
        body: { messages: recent, course: course, courseInfo: courseInfo }
      });
      if(error){
        console.error('StudyBuddy Edge Function error:', error);
        return 'Sorry, I couldn\'t reach StudyBuddy right now. Please try again.';
      }
      if(!data||!data.reply){
        console.error('StudyBuddy unexpected response:', data);
        return 'Sorry, I couldn\'t reach StudyBuddy right now. Please try again.';
      }
      return data.reply;
    }catch(err){
      console.error('StudyBuddy request failed:', err);
      return 'Sorry, I couldn\'t reach StudyBuddy right now. Please try again.';
    }
  }
  var chatEl=document.querySelector('.chat'),fineEl=document.querySelector('.fine');
  SH.ready.then(function(d){
    var sel=$('course');
    (d.catalog||[]).forEach(function(c){if(c&&c.code)courseMap[c.code]=c});
    d.enrolled.forEach(function(c){var o=el('option','',c);o.value=c;sel.append(o)});
    sel.onchange=syncCourseUI;
    syncCourseUI();
  });
  var COPY_IC='<span class="material-symbols-rounded ic" aria-hidden="true">content_copy</span>';
  var CHECK_IC='<span class="material-symbols-rounded ic" aria-hidden="true">check</span>';
  var EDIT_IC='<span class="material-symbols-rounded ic" aria-hidden="true">edit</span>';
  var PIN_IC='<span class="material-symbols-rounded ic" aria-hidden="true">push_pin</span>';
  var MORE_IC='<span class="material-symbols-rounded ic" aria-hidden="true">more_vert</span>';
  var TRASH_IC='<span class="material-symbols-rounded ic" aria-hidden="true">delete</span>';
  function getPins(){try{return JSON.parse(localStorage.getItem('sb-pinned-chats')||'{}')||{}}catch(e){return{}}}
  function setPins(m){try{localStorage.setItem('sb-pinned-chats',JSON.stringify(m))}catch(e){}}
  function isPinned(id){return !!getPins()[id]}
  function togglePin(id){var m=getPins();if(m[id])delete m[id];else m[id]=true;setPins(m)}
  function userMsg(x,idx){
    var wrap=el('div','ru-wrap'),d=el('div','ru');
    if(x.text)d.append(el('span','am',x.text));
    (x.files||[]).forEach(function(a){
      if(a.voice){if(a.url){var au=el('audio','am');au.controls=true;au.src=a.url;d.append(au)}else d.append(el('span','am','🎤 Voice note ('+a.dur+')'))}
      else if(a.img&&a.url){var im=el('img','ai');im.src=a.url;im.alt=a.name;d.append(im)}
      else d.append(html('div','af','<span class="fi"></span>')),d.lastChild.append(el('span','',a.name))});
    wrap.append(d);
    if(x.text){
      var act=el('div','ru-act'),cp=el('button'),ed=el('button');
      cp.type=ed.type='button';
      cp.setAttribute('aria-label','Copy message');cp.title='Copy';cp.innerHTML=COPY_IC;
      ed.setAttribute('aria-label','Edit message');ed.title='Edit';ed.innerHTML=EDIT_IC;
      cp.onclick=function(){
        if(!navigator.clipboard)return;
        navigator.clipboard.writeText(x.text).then(function(){
          cp.innerHTML=CHECK_IC;cp.classList.add('ok');
          setTimeout(function(){cp.innerHTML=COPY_IC;cp.classList.remove('ok')},1500);
        }).catch(function(){});
      };
      ed.onclick=function(){
        if(busy||!cur)return;
        var box=el('div','ru-edit'),ta=el('textarea'),bar=el('div','ru-ebtn'),can=el('button','ghost'),sv=el('button','btn');
        ta.value=x.text||'';ta.rows=2;ta.maxLength=2000;
        can.type=sv.type='button';can.textContent='Cancel';sv.textContent='Send';
        function fit(){ta.style.height='auto';ta.style.height=Math.min(ta.scrollHeight,180)+'px'}
        ta.oninput=fit;
        can.onclick=function(){draw()};
        function commit(){
          var nt=ta.value.trim();if(!nt)return;
          x.text=nt;cur.msgs=cur.msgs.slice(0,idx+1);
          save(cur);draw();runAI(cur);
        }
        sv.onclick=commit;
        ta.onkeydown=function(e){if(e.key==='Escape'){e.preventDefault();draw()}else if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();commit()}};
        bar.append(can,sv);box.append(ta,bar);
        wrap.innerHTML='';wrap.append(box);fit();ta.focus();ta.setSelectionRange(ta.value.length,ta.value.length);
      };
      act.append(cp,ed);wrap.append(act);
    }
    return wrap}
  /* ---- attachments + voice notes ---- */
  var pend=[],MAXF=10*1024*1024,rec=null;
  function syncSend(){
    var parsing=pend.some(function(a){return !!a.parsing});
    $('send').disabled=busy||!!rec||parsing||(!$('t').value.trim()&&!pend.length);
  }
  function fmtT(sec){return Math.floor(sec/60)+':'+String(Math.floor(sec%60)).padStart(2,'0')}
  function drawPend(){var b=$('pend');b.textContent='';b.hidden=!pend.length;
    pend.forEach(function(a,i){var c=el('div','pc'),x=el('button');x.type='button';x.style.display='inline-flex';x.style.alignItems='center';x.style.justifyContent='center';x.innerHTML='<span class="material-symbols-rounded ic" aria-hidden="true">close</span>';x.setAttribute('aria-label','Remove '+a.name);
      if(a.voice){var au=el('audio');au.controls=true;au.src=a.url;c.append(au)}
      else{if(a.img){var im=el('img');im.src=a.url;im.alt='';c.append(im)}else c.append(el('span','fi',(a.name.split('.').pop()||'FILE').slice(0,4).toUpperCase()));c.append(el('span','n',a.name))}
      c.append(x);x.onclick=function(){if(a.url)URL.revokeObjectURL(a.url);pend.splice(i,1);drawPend()};b.append(c)});syncSend()}
  var MAX_DOC_CHARS=25000;
  if(window.pdfjsLib&&pdfjsLib.GlobalWorkerOptions){
    pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
  }
  function setFileStatus(msg,isErr){
    var elSt=$('fStatus');if(!elSt)return;
    elSt.textContent=msg||'';
    elSt.classList.toggle('err',!!isErr);
    elSt.hidden=!msg;
  }
  function capText(t){
    t=String(t||'').replace(/\r\n?/g,'\n').trim();
    if(!t)return '';
    if(t.length>MAX_DOC_CHARS)return t.slice(0,MAX_DOC_CHARS)+'\n\n[Truncated: document exceeded 25,000 characters]';
    return t;
  }
  function readAsBase64(blob){
    return new Promise(function(ok,fail){
      var fr=new FileReader();
      fr.onload=function(){var s=String(fr.result||'');ok(s.slice(s.indexOf(',')+1))};
      fr.onerror=function(){fail(new Error('read failed'))};
      fr.readAsDataURL(blob);
    });
  }
  async function extractPdfText(file){
    if(!window.pdfjsLib)throw new Error('PDF parser is still loading. Please try again.');
    var buf=await file.arrayBuffer();
    var pdf=await pdfjsLib.getDocument({data:buf}).promise;
    var pages=[];
    for(var p=1;p<=pdf.numPages;p++){
      var page=await pdf.getPage(p);
      var tc=await page.getTextContent();
      var line=(tc.items||[]).map(function(it){return it.str||''}).join(' ').replace(/\s+/g,' ').trim();
      if(line)pages.push(line);
    }
    return capText(pages.join('\n\n'));
  }
  async function extractDocxText(file){
    if(!window.mammoth)throw new Error('DOCX parser is still loading. Please try again.');
    var buf=await file.arrayBuffer();
    var res=await mammoth.extractRawText({arrayBuffer:buf});
    return capText(res&&res.value||'');
  }
  async function prepareAttachment(item){
    var f=item.file;if(!f)return;
    var name=(item.name||'').toLowerCase();
    item.parsing=true;
    syncSend();
    setFileStatus('Reading '+item.name+'…',false);
    try{
      if(/\.txt$|\.md$|\.csv$/i.test(name)){
        var txt=capText(await f.text());
        if(!txt)throw new Error('This text file is empty.');
        item.extractedText=txt;
        setFileStatus('',false);
      }else if(/\.docx$/i.test(name)){
        var dtxt=await extractDocxText(f);
        if(!dtxt)throw new Error('No readable text found in '+item.name+'.');
        item.extractedText=dtxt;
        setFileStatus('',false);
      }else if(/\.pdf$/i.test(name)){
        var ptxt=await extractPdfText(f);
        if(!ptxt)throw new Error('No selectable text found in '+item.name+' (it may be a scanned image). Please paste the text or upload an image.');
        item.extractedText=ptxt;
        setFileStatus('',false);
      }else if(item.img||item.voice){
        if(f.size<=4*1024*1024){
          item.mimeType=f.type||(item.voice?'audio/webm':'image/png');
          item.data=await readAsBase64(f);
        }
        setFileStatus('',false);
      }else{
        throw new Error('Unsupported file type ('+item.name+'). Please attach a .docx, .pdf, .txt, or image file.');
      }
    }catch(err){
      var idx=pend.indexOf(item);
      if(idx>-1){
        if(item.url)URL.revokeObjectURL(item.url);
        pend.splice(idx,1);
        drawPend();
      }
      setFileStatus((err&&err.message)||'Could not read '+item.name+'.',true);
    }finally{
      item.parsing=false;
      syncSend();
    }
  }
  $('attBtn').onclick=function(){$('file').click()};
  $('file').onchange=function(){var fs=[].slice.call(this.files);this.value='';
    fs.forEach(function(f){if(f.size>MAXF){alert(f.name+' is larger than 10 MB.');return}
      var item={name:f.name,size:f.size,img:/^image\//.test(f.type),url:URL.createObjectURL(f),file:f};
      pend.push(item);drawPend();prepareAttachment(item)})};
  function recUI(on){$('rec').hidden=!on;$('t').hidden=on;$('micBtn').classList.toggle('on',on);$('micBtn').setAttribute('aria-label',on?'Stop recording':'Record a voice note');syncSend()}
  function stopTracks(){if(rec&&rec.stream)rec.stream.getTracks().forEach(function(t){t.stop()})}
  $('micBtn').onclick=function(){
    if(rec){$('rstop').click();return}
    if(!navigator.mediaDevices||!window.MediaRecorder){alert('Voice notes are not supported in this browser.');return}
    navigator.mediaDevices.getUserMedia({audio:true}).then(function(stream){
      var mr=new MediaRecorder(stream),chunks=[],t0=Date.now();
      rec={mr:mr,stream:stream,cancel:false,timer:setInterval(function(){$('rt').textContent=fmtT((Date.now()-t0)/1000)},250)};
      mr.ondataavailable=function(e){if(e.data.size)chunks.push(e.data)};
      mr.onstop=function(){clearInterval(rec.timer);var cancel=rec.cancel,dur=fmtT((Date.now()-t0)/1000);stopTracks();rec=null;recUI(false);
        if(cancel||!chunks.length)return;var blob=new Blob(chunks,{type:mr.mimeType||'audio/webm'});
        var vitem={name:'Voice note '+dur,voice:true,dur:dur,size:blob.size,url:URL.createObjectURL(blob),file:blob};
        pend.push(vitem);drawPend();prepareAttachment(vitem);$('t').focus()};
      $('rt').textContent='0:00';recUI(true);mr.start();
    }).catch(function(){alert('StudyBuddy needs microphone access to record a voice note. Allow it in your browser and try again.')});
  };
  $('rstop').onclick=function(){if(rec&&rec.mr.state!=='inactive')rec.mr.stop()};
  $('rcancel').onclick=function(){if(rec){rec.cancel=true;if(rec.mr.state!=='inactive')rec.mr.stop()}};
  function scroll(){var m=$('msgs');m.scrollTop=m.scrollHeight}
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
  function cleanTex(s){
    var sub={'0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉'};
    var sup={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','+':'⁺','-':'⁻'};
    function mapCh(str,m){return str.split('').map(function(c){return m[c]||c}).join('')}
    return s
      .replace(/\$\$([\s\S]*?)\$\$/g,'$1')
      .replace(/(^|[^\\])\$([^$\n]+?)\$/g,'$1$2')
      .replace(/\\text\{([^}]*)\}/g,'$1')
      .replace(/\\rightarrow|\\to\b/g,'→')
      .replace(/\\leftarrow\b/g,'←')
      .replace(/\\leftrightarrow\b/g,'↔')
      .replace(/\\times\b/g,'×')
      .replace(/\\div\b/g,'÷')
      .replace(/\\pm\b/g,'±')
      .replace(/\\approx\b/g,'≈')
      .replace(/\\neq\b/g,'≠')
      .replace(/\\le\b/g,'≤')
      .replace(/\\ge\b/g,'≥')
      .replace(/_\{([0-9]+)\}/g,function(_,d){return mapCh(d,sub)})
      .replace(/_([0-9])/g,function(_,d){return sub[d]||d})
      .replace(/\^\{([0-9+\-]+)\}/g,function(_,d){return mapCh(d,sup)})
      .replace(/\^([0-9])/g,function(_,d){return sup[d]||d});
  }
  function inlineMd(s){
    var codes=[];
    s=s.replace(/`([^`\n]+)`/g,function(_,c){codes.push('<code>'+c+'</code>');return '\x00C'+(codes.length-1)+'\x00'});
    s=s.replace(/\*\*([^*]+?)\*\*/g,'<strong>$1</strong>')
       .replace(/\*([^*\n]+?)\*/g,'<em>$1</em>');
    return s.replace(/\x00C(\d+)\x00/g,function(_,i){return codes[+i]});
  }
  function renderMd(raw){
    if(!raw)return '';
    var text=esc(cleanTex(raw)).replace(/\r\n?/g,'\n');
    var lines=text.split('\n'),out=[],stack=[],para=[],inPre=false,pre=[];
    function flushPara(){if(para.length){out.push('<p>'+inlineMd(para.join('<br>'))+'</p>');para=[]}}
    function closeLists(toIndent){
      while(stack.length&&stack[stack.length-1].indent>=toIndent){
        out.push('</'+stack.pop().tag+'>');
      }
    }
    for(var i=0;i<lines.length;i++){
      var line=lines[i];
      if(/^```/.test(line.trim())){
        flushPara();closeLists(-1);
        if(!inPre){inPre=true;pre=[]}
        else{out.push('<pre><code>'+pre.join('\n')+'</code></pre>');inPre=false}
        continue;
      }
      if(inPre){pre.push(line);continue}
      if(/^\s*$/.test(line)){flushPara();closeLists(-1);continue}
      if(/^\s*(?:---+|___+|\*\*\*+)\s*$/.test(line)){flushPara();closeLists(-1);out.push('<hr>');continue}
      var hm=line.match(/^(#{1,4})\s+(.+)$/);
      if(hm){flushPara();closeLists(-1);var tag=hm[1].length<=2?'h3':'h4';out.push('<'+tag+'>'+inlineMd(hm[2])+'</'+tag+'>');continue}
      var lm=line.match(/^(\s*)([-*]|\d+\.)\s+(.+)$/);
      if(lm){
        flushPara();
        var indent=lm[1].length,ltag=/^\d+\./.test(lm[2])?'ol':'ul',body=inlineMd(lm[3]);
        if(!stack.length||indent>stack[stack.length-1].indent){
          stack.push({tag:ltag,indent:indent});out.push('<'+ltag+'>');
        }else{
          closeLists(indent+1);
          if(!stack.length||stack[stack.length-1].tag!==ltag){
            if(stack.length&&stack[stack.length-1].indent===indent)out.push('</'+stack.pop().tag+'>');
            stack.push({tag:ltag,indent:indent});out.push('<'+ltag+'>');
          }
        }
        out.push('<li>'+body+'</li>');
        continue;
      }
      closeLists(-1);
      para.push(line);
    }
    if(inPre&&pre.length)out.push('<pre><code>'+pre.join('\n')+'</code></pre>');
    flushPara();closeLists(-1);
    return out.join('');
  }
  function bot(text){var b=el('div','bub'),r=el('div','rb');b.innerHTML=renderMd(text);r.innerHTML=MINI;r.append(b);return r}
  function welcome(){
    var w=el('div','welcome');w.innerHTML=BIG;
    var hr=new Date().getHours(),gr=hr<12?'Good morning':hr<18?'Good afternoon':'Good evening';
    w.append(html('h3','',gr+', <em>what are we studying?</em>'),el('p','','Ask a question, get a quiz or plan your revision.'));
    w.append($('f'));
    var g=el('div','sugg');
    SUG.forEach(function(s){var b=el('button');b.type='button';b.innerHTML=s[3];b.append(document.createTextNode(s[0]));
      b.onclick=function(){
        var code=$('course')?$('course').value:'';
        var prompt=s[2];
        if(code){
          if(s[0]==='Quiz me')prompt='Quiz me on '+code+'.';
          else if(s[0]==='Plan my exams')prompt='Help me make a study plan for '+code+'.';
          else if(s[0]==='Explain a topic')prompt='Explain this '+code+' topic to me in simple terms: ';
          else if(s[0]==='Solve a past question')prompt='Show me how to solve this '+code+' past question step by step: ';
        }
        if(/: $/.test(prompt)){$('t').value=prompt;$('t').focus();grow();syncSend()}else send(prompt);
      };g.append(b)});
    w.append(g);return w;
  }
  function draw(){
    var m=$('msgs'),empty=!cur||!cur.msgs.length;
    chatEl.insertBefore($('f'),fineEl);m.textContent='';
    chatEl.classList.toggle('start',empty);
    if(empty)m.append(welcome());
    else cur.msgs.forEach(function(x,i){m.append(x.role==='user'?userMsg(x,i):bot(x.text))});
    if(!cur||!cur.msgs.length)m.scrollTop=0;else scroll();list();
  }
  var chatPop=null,chatPopTrigger=null;
  function closeChatPop(refocus){
    if(!chatPop)return;
    chatPop.remove();chatPop=null;
    if(refocus&&chatPopTrigger)chatPopTrigger.focus();
    chatPopTrigger=null;
  }
  document.addEventListener('click',function(e){if(chatPop&&!chatPop.contains(e.target)&&e.target!==chatPopTrigger)closeChatPop()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&chatPop){e.stopPropagation();closeChatPop(true)}});
  window.addEventListener('resize',function(){closeChatPop()});
  $('hist').addEventListener('scroll',function(){closeChatPop()});
  function openChatPop(btn,c){
    var same=chatPop&&chatPopTrigger===btn;
    closeChatPop();if(same)return;
    var pop=el('div','sb-pop');pop.setAttribute('role','menu');
    var pinned=isPinned(c.id);
    var pBtn=el('button'),dBtn=el('button','danger');
    pBtn.type=dBtn.type='button';pBtn.setAttribute('role','menuitem');dBtn.setAttribute('role','menuitem');
    pBtn.innerHTML=PIN_IC+'<span>'+(pinned?'Unpin chat':'Pin chat')+'</span>';
    dBtn.innerHTML=TRASH_IC+'<span>Delete chat</span>';
    pBtn.onclick=function(e){e.stopPropagation();togglePin(c.id);closeChatPop();list()};
    dBtn.onclick=function(e){
      e.stopPropagation();closeChatPop();
      sbConfirm({title:'Delete this chat?',text:'“'+c.title+'” and its messages will be removed from your account.',ok:'Delete chat',danger:true,icon:'trash'}).then(function(y){
        if(y)SH.deleteChat(c.id).then(function(ok){if(ok){chats.splice(chats.indexOf(c),1);if(cur===c)cur=null;draw()}});
      });
    };
    pop.append(pBtn,dBtn);document.body.append(pop);
    var r=btn.getBoundingClientRect(),ph=pop.offsetHeight,pw=pop.offsetWidth;
    var top=(innerHeight-r.bottom<ph+12&&r.top>ph+12)?(r.top-ph-4):(r.bottom+4);
    var left=Math.max(8,Math.min(r.right-pw,innerWidth-pw-8));
    pop.style.top=top+'px';pop.style.left=left+'px';
    chatPop=pop;chatPopTrigger=btn;
  }
  function list(){
    closeChatPop();
    var h=$('hist');h.textContent='';
    if(!chats.length){h.append(html('div','empty','<span class="tile">'+'<span class="material-symbols-rounded ic" aria-hidden="true">forum</span>'+'</span><h3>No chats yet</h3><p>Your conversations will show up here.</p>'));return}
    var ordered=chats.slice().sort(function(a,b){return(isPinned(b.id)?1:0)-(isPinned(a.id)?1:0)});
    ordered.forEach(function(c){
      var pinned=isPinned(c.id);
      var row=el('div','hi'+(c===cur?' on':'')+(pinned?' pinned':'')),b=el('button','hi-main'),more=el('button','hi-more');
      more.innerHTML=MORE_IC;b.type=more.type='button';more.setAttribute('aria-label','Chat options');
      var titleEl=el('b');
      if(pinned){var pi=el('span','hi-pin');pi.innerHTML=PIN_IC;titleEl.append(pi)}
      titleEl.append(document.createTextNode(c.title));
      b.append(titleEl,el('small','',new Date(c.at).toLocaleDateString([],{day:'numeric',month:'short'})));
      b.onclick=function(e){
        e.stopPropagation();cur=c;
        var sel=$('course');
        if(sel&&c.msgs&&c.msgs.length){
          for(var k=c.msgs.length-1;k>=0;k--){
            if(c.msgs[k].role==='user'&&c.msgs[k].course){
              if([].some.call(sel.options,function(o){return o.value===c.msgs[k].course})){sel.value=c.msgs[k].course;syncCourseUI()}
              break;
            }
          }
        }
        closeHist();draw();
      };
      more.onclick=function(e){e.stopPropagation();openChatPop(more,c)};
      row.append(b,more);h.append(row);
    });
  }
  function typeOut(node,text,done){
    if(reduced){node.innerHTML=renderMd(text);done();return}
    var i=0;(function step(){i=Math.min(text.length,i+3);node.innerHTML=renderMd(text.slice(0,i));scroll();if(i<text.length)setTimeout(step,16);else done()})();
  }
  function runAI(chat){
    busy=true;$('send').disabled=true;
    var wait=html('div','rb',MINI);wait.append(html('div','bub dots','<i></i><i></i><i></i>'));$('msgs').append(wait);scroll();
    function finish(){busy=false;syncSend()}
    askAI(chat.msgs).then(function(reply){
      chat.msgs.push({role:'bot',text:reply});save(chat);
      if(cur!==chat){finish();list();return}
      wait.remove();var r=bot('');$('msgs').append(r);typeOut(r.querySelector('.bub'),reply,finish);
    }).catch(function(){
      if(cur===chat){wait.remove();$('msgs').append(bot('Something went wrong. Please try again.'))}finish();
    });
  }
  function send(text){
    text=(text||'').trim();if((!text&&!pend.length)||busy||rec)return;
    var fl=pend.map(function(a){return{name:a.name,size:a.size,img:a.img,voice:a.voice,dur:a.dur,url:a.url,extractedText:a.extractedText,mimeType:a.mimeType,data:a.data}});pend=[];drawPend();
    if(!cur){cur={id:uid(),title:(text||(fl[0].voice?'Voice note':fl[0].name)).slice(0,40),at:Date.now(),msgs:[]};chats.unshift(cur);
      while(chats.length>30)SH.deleteChat(chats.pop().id)}
    var chat=cur;chat.msgs.push({role:'user',text:text,course:$('course').value,files:fl.length?fl:undefined});save(chat);
    closeHist();draw();runAI(chat);
  }
  function grow(){var t=$('t');t.style.height='auto';t.style.height=Math.min(t.scrollHeight,120)+'px'}
  $('f').onsubmit=function(e){e.preventDefault();var v=$('t').value;$('t').value='';grow();syncSend();send(v)};
  $('t').oninput=function(){grow();syncSend()};
  $('t').onkeydown=function(e){if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();$('f').requestSubmit()}};
  function openHist(){
    $('sb').classList.add('showhist');
    if(!(history.state&&history.state.sbHist))history.pushState({sbHist:true},'');
  }
  function closeHist(fromPop){
    $('sb').classList.remove('showhist');
    if(!fromPop&&history.state&&history.state.sbHist)history.back();
  }
  $('new').onclick=function(){cur=null;closeHist();draw();$('t').focus()};
  $('hbtn').onclick=function(){if($('sb').classList.contains('showhist'))closeHist();else openHist()};
  if($('histBack'))$('histBack').onclick=function(){closeHist()};
  window.addEventListener('popstate',function(){if($('sb').classList.contains('showhist'))closeHist(true)});
  SH.ready.then(function(d){chats=JSON.parse(JSON.stringify(d.chats));draw();syncSend()});
})();
