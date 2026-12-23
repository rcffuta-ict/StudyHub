/* Quizzes page */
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

  var BANK={};
  /* ---- CBT engine ---- */
  var NAMES={},CODES=[];
  function pool(code){return BANK[code]||BANK[code.slice(0,3)]||[]}
  function ls(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
  function lw(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function mmss(s){s=Math.max(0,Math.round(s));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
  function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
  function pick(id,on){['vSetup','vExam','vResult'].forEach(function(v){$(v).hidden=v!==id});window.scrollTo(0,0)}
  var enrolled=ls('enrolled',[]),run=null,tick=null,L='ABCDEFGH',said={};
  var FLAG='<span class="material-symbols-rounded ic" aria-hidden="true">flag</span>';
  function say(t){var e=$('qLive');e.textContent='';setTimeout(function(){e.textContent=t},30)}

  /* setup: built once your account data has loaded */
  function setup(){var c=$('qc'),o=[];
    var mine=CODES.filter(function(x){return enrolled.indexOf(x)>-1}),rest=CODES.filter(function(x){return enrolled.indexOf(x)<0});
    mine.concat(rest).forEach(function(x){o.push('<option value="'+x+'">'+x+' · '+NAMES[x.slice(0,3)]+(enrolled.indexOf(x)>-1?' (enrolled)':'')+'</option>')});
    c.innerHTML=o.join('');var last=ls('cbt-last',null);if(last&&CODES.indexOf(last)>-1)c.value=last;
    c.addEventListener('change',fillN);
    $('qn').addEventListener('change',function(){var n=+this.value,t=n<=5?5:n<=10?10:n<=15?15:20;$('qt').value=String(t)});fillN();
  }
  function fillN(){var n=pool($('qc').value).length,s=$('qn'),v=[5,10].filter(function(x){return x<n}),h='';
    v.forEach(function(x){h+='<option value="'+x+'">'+x+' questions</option>'});h+='<option value="'+n+'">All '+n+' questions</option>';
    s.innerHTML=h;s.value=String(Math.min(10,n));if(s.value!==String(Math.min(10,n)))s.selectedIndex=s.options.length-1;
    if(window.ddBuild)s.dispatchEvent(new Event('change'));else s.dispatchEvent(new Event('change'));
    $('qNote').textContent='Questions are picked at random from the course question bank.'}
  function hist(){var h=SH.data.results,b=$('qHist');
    if(!h.length){b.innerHTML='<div class="empty"><span class="tile"><span class="material-symbols-rounded ic" aria-hidden="true">fact_check</span></span><h3>No tests taken yet</h3><p>Your scores will show up here after your first test.</p></div>';return}
    b.innerHTML=h.slice(0,6).map(function(x,i){var cls=x.pct>=60?'good':x.pct<40?'low':'';
      return '<div class="qh '+cls+'"><span class="sc">'+x.pct+'%</span><div><b>'+esc(x.code)+' · '+esc(NAMES[x.code.slice(0,3)])+'</b><small>'+x.score+' of '+x.total+' correct · '+mmss(x.secs)+' · '+esc(x.date)+'</small></div><button type="button" data-re="'+esc(x.code)+'" data-n="'+x.total+'">Retake</button></div>'}).join('')}
  $('qHist').onclick=function(e){var b=e.target.closest('[data-re]');if(!b)return;$('qc').value=b.dataset.re;fillN();$('qn').value=b.dataset.n;begin()};

  /* start */
  function begin(){
    var code=$('qc').value,P=pool(code),n=Math.min(+$('qn').value||P.length,P.length),mins=+$('qt').value||10;
    if(!P.length){alert('There are no questions for this course yet.');return}
    lw('cbt-last',code);
    var qs=shuffle(P.map(function(_,i){return i})).slice(0,n).map(function(i){return{i:i,ord:shuffle([0,1,2,3])}});
    run={code:code,qs:qs,ans:{},flag:{},idx:0,start:Date.now(),end:Date.now()+mins*60000,mins:mins};
    lw('cbt-run',run);said={};openExam()}
  $('qStart').onclick=begin;

  /* exam */
  function openExam(){pick('vExam');if(run.mins*60<=300)said[300]=1;if(run.mins*60<=60)said[60]=1;$('eCourse').textContent=run.code+' · '+NAMES[run.code.slice(0,3)];paint();clearInterval(tick);tick=setInterval(clock,500);clock()}
  function left(){return Math.max(0,Math.ceil((run.end-Date.now())/1000))}
  function clock(){var s=left(),t=$('eTimer');$('eTime').textContent=mmss(s);
    t.classList.toggle('warn',s<=300&&s>60);t.classList.toggle('late',s<=60);
    if(s===300&&!said[300]){said[300]=1;say('5 minutes left')}if(s===60&&!said[60]){said[60]=1;say('1 minute left')}
    if(s<=0){clearInterval(tick);finish(true)}}
  function cur(){return run.qs[run.idx]}
  function nAns(){return Object.keys(run.ans).length}
  function paint(){
    var q=cur(),Q=pool(run.code)[q.i],a=run.ans[run.idx],last=run.idx===run.qs.length-1;
    $('eCount').textContent='Question '+(run.idx+1)+' of '+run.qs.length;
    $('eProg').style.width=(nAns()/run.qs.length*100)+'%';$('eAns').textContent=nAns()+'/'+run.qs.length;
    $('eCard').innerHTML='<div class="qz-qh"><b>Question '+(run.idx+1)+'</b><button type="button" class="qz-flag" id="eFlag" aria-pressed="'+!!run.flag[run.idx]+'">'+FLAG+'<span>'+(run.flag[run.idx]?'Flagged':'Flag for review')+'</span></button></div>'
     +'<p class="qz-q" id="eQ">'+esc(Q.q)+'</p><div class="qz-opts" role="radiogroup" aria-labelledby="eQ">'
     +q.ord.map(function(oi,k){return '<button type="button" class="qz-opt" role="radio" aria-checked="'+(a===oi)+'" data-o="'+oi+'"><span class="k">'+L[k]+'</span><span>'+esc(Q.o[oi])+'</span></button>'}).join('')
     +'</div><div class="qz-foot"><button type="button" class="qz-btn" id="ePrev"'+(run.idx?'':' disabled')+'><span class="material-symbols-rounded ic" aria-hidden="true">chevron_left</span><span>Previous</span></button><span class="sp"></span>'
     +(a!==undefined?'<button type="button" class="qz-btn" id="eClear">Clear answer</button>':'')
     +(last?'<button type="button" class="qz-btn pri" id="eFin">Finish</button>':'<button type="button" class="qz-btn pri" id="eNext"><span>Next</span><span class="material-symbols-rounded ic" aria-hidden="true">chevron_right</span></button>')+'</div>';
    $('eGrid').innerHTML=run.qs.map(function(_,i){return '<button type="button" class="qn'+(i===run.idx?' cur':'')+(run.ans[i]!==undefined?' ans':'')+(run.flag[i]?' flg':'')+'" data-i="'+i+'" aria-label="Question '+(i+1)+(run.ans[i]!==undefined?', answered':', not answered')+(run.flag[i]?', flagged':'')+'"'+(i===run.idx?' aria-current="true"':'')+'>'+(i+1)+'</button>'}).join('');
    lw('cbt-run',run)}
  function go(i){if(i<0||i>=run.qs.length)return;run.idx=i;paint();var f=document.querySelector('.qz-opt[aria-checked=true]')||document.querySelector('.qz-opt');}
  $('eCard').onclick=function(e){var b=e.target.closest('button');if(!b)return;
    if(b.dataset.o!==undefined){run.ans[run.idx]=+b.dataset.o;paint();var k=document.querySelector('.qz-opt[aria-checked=true]');k&&k.focus()}
    else if(b.id==='eFlag'){run.flag[run.idx]=!run.flag[run.idx];if(!run.flag[run.idx])delete run.flag[run.idx];paint();$('eFlag').focus()}
    else if(b.id==='eClear'){delete run.ans[run.idx];paint()}
    else if(b.id==='ePrev')go(run.idx-1);else if(b.id==='eNext')go(run.idx+1);else if(b.id==='eFin')confirmSubmit()};
  $('eGrid').onclick=function(e){var b=e.target.closest('.qn');if(b)go(+b.dataset.i)};
  $('eSubmit').onclick=confirmSubmit;
  document.addEventListener('keydown',function(e){
    if(!run||$('vExam').hidden||!$('qModal').hidden||e.ctrlKey||e.metaKey||e.altKey)return;
    var t=e.target;if(t&&/INPUT|TEXTAREA|SELECT/.test(t.tagName))return;var k=e.key.toLowerCase(),i='abcd'.indexOf(k);if(i<0&&'1234'.indexOf(k)>-1)i=+k-1;
    if(i>-1&&i<4&&k.length===1){var o=document.querySelectorAll('.qz-opt')[i];if(o){o.click();e.preventDefault()}}
    else if(e.key==='ArrowRight'||k==='n'){go(run.idx+1)}else if(e.key==='ArrowLeft'||k==='p'){go(run.idx-1)}else if(k==='f'){var f=$('eFlag');f&&f.click()}});

  /* submit */
  var lastFocus=null;
  function confirmSubmit(){var un=run.qs.length-nAns(),fl=Object.keys(run.flag).length;lastFocus=document.activeElement;
    $('mA').textContent=nAns();$('mU').textContent=un;$('mF').textContent=fl;
    $('mP').textContent=un?'You still have '+un+' unanswered question'+(un>1?'s':'')+'. Unanswered questions score zero.':'You have answered every question. Once you submit you cannot change your answers.';
    $('qModal').hidden=false;$('mBack').focus()}
  function closeModal(){$('qModal').hidden=true;lastFocus&&lastFocus.focus&&lastFocus.focus()}
  $('mBack').onclick=closeModal;$('mGo').onclick=function(){$('qModal').hidden=true;finish(false)};
  $('qModal').addEventListener('keydown',function(e){if(e.key==='Escape'){e.stopPropagation();closeModal()}
    if(e.key==='Tab'){var b=[$('mBack'),$('mGo')],i=b.indexOf(document.activeElement);e.preventDefault();b[(i+(e.shiftKey?-1:1)+2)%2].focus()}});
  window.addEventListener('beforeunload',function(e){if(run&&!$('vExam').hidden){e.preventDefault();e.returnValue=''}});

  function finish(timeUp){
    clearInterval(tick);$('qModal').hidden=true;
    var P=pool(run.code),score=0;
    run.qs.forEach(function(q,i){if(run.ans[i]!==undefined&&run.ans[i]===P[q.i].a)score++});
    var secs=Math.min(run.mins*60,Math.round((Date.now()-run.start)/1000)),total=run.qs.length,pct=Math.round(score/total*100);
    SH.addResult(run.code,score,total,secs).then(hist);
    var done={run:run,score:score,secs:secs,timeUp:timeUp};try{localStorage.removeItem('cbt-run')}catch(e){}
    result(done)}
  var rv='all';
  function result(d){
    var r=d.run,P=pool(r.code),total=r.qs.length,pct=Math.round(d.score/total*100),wrong=0,skip=0;
    r.qs.forEach(function(q,i){if(r.ans[i]===undefined)skip++;else if(r.ans[i]!==P[q.i].a)wrong++});
    var msg=pct>=70?['Excellent work','You are well prepared for this course.']:pct>=50?['Good effort','You are getting there. Review the questions you missed.']:['Keep practising','Go through the answers below, then try again.'];
    var C=2*Math.PI*58;
    $('vResult').innerHTML='<section class="panel"><div class="well"><div class="rs-top"><div class="ring"><svg viewBox="0 0 140 140" aria-hidden="true"><circle class="bg" cx="70" cy="70" r="58"/><circle class="fg" cx="70" cy="70" r="58" stroke-dasharray="'+C+'" stroke-dashoffset="'+C+'"/></svg><b>'+pct+'%</b></div>'
     +'<div><h2>'+msg[0]+'</h2><p>'+(d.timeUp?'Time was up, so your test was submitted for you. ':'')+esc(r.code)+' · '+d.score+' of '+total+' correct. '+msg[1]+'</p>'
     +'<div class="rs-act"><button type="button" class="btn" id="rAgain">Retake test</button><button type="button" class="qz-btn" id="rNew">New test</button><a class="qz-btn" href="studybuddy.html" style="text-decoration:none">Ask StudyBuddy</a></div></div></div>'
     +'<div class="rs-stats"><div><b>'+d.score+'</b><small>Correct</small></div><div><b>'+wrong+'</b><small>Wrong</small></div><div><b>'+skip+'</b><small>Skipped</small></div><div><b>'+mmss(d.secs)+'</b><small>Time used</small></div></div></div></section>'
     +'<div class="rv-h"><h3>Review your answers</h3><div class="rv-f" role="group" aria-label="Filter answers"><button type="button" data-f="all" aria-pressed="true">All</button><button type="button" data-f="wrong" aria-pressed="false">Wrong</button><button type="button" data-f="skip" aria-pressed="false">Skipped</button></div></div><div id="rvList"></div>';
    pick('vResult');rv='all';reviewList(r);hist();
    requestAnimationFrame(function(){requestAnimationFrame(function(){var f=document.querySelector('.ring .fg');f&&(f.style.strokeDashoffset=C*(1-pct/100))})});
    $('vResult').onclick=function(e){var b=e.target.closest('button');if(!b)return;
      if(b.id==='rAgain'){$('qc').value=r.code;fillN();$('qn').value=String(total);begin()}
      else if(b.id==='rNew'){pick('vSetup');hist()}
      else if(b.dataset.f){rv=b.dataset.f;[].forEach.call(document.querySelectorAll('.rv-f button'),function(x){x.setAttribute('aria-pressed',x===b)});reviewList(r)}};
    say('Test submitted. You scored '+pct+' percent.')}
  function reviewList(r){var P=pool(r.code),h='';
    r.qs.forEach(function(q,i){var Q=P[q.i],a=r.ans[i],st=a===undefined?'sk':a===Q.a?'ok':'no';
      if(rv==='wrong'&&st!=='no')return;if(rv==='skip'&&st!=='sk')return;
      h+='<div class="rv"><div class="rv-t"><b>'+(i+1)+'. '+esc(Q.q)+'</b><span class="rv-tag '+st+'" style="display:inline-flex;align-items:center;gap:4px">'+(st==='ok'?'<span class="material-symbols-rounded ic" style="width:14px;height:14px;font-size:14px" aria-hidden="true">check</span><span>Correct</span>':st==='no'?'<span class="material-symbols-rounded ic" style="width:14px;height:14px;font-size:14px" aria-hidden="true">close</span><span>Wrong</span>':'Skipped')+'</span></div><div class="rv-a">'
        +'<span><em>Your answer</em>'+(a===undefined?'No answer':esc(Q.o[a]))+'</span>'+(st==='ok'?'':'<span><em>Correct answer</em><b>'+esc(Q.o[Q.a])+'</b></span>')+'</div><div class="rv-e">'+esc(Q.e)+'</div></div>'});
    $('rvList').innerHTML=h||'<div class="empty"><span class="tile"><span class="material-symbols-rounded ic" aria-hidden="true">check</span></span><h3>Nothing to show here</h3><p>No questions match this filter.</p></div>'}

  /* resume a test that was running when the page closed */
  /* questions come from the quiz_questions table */
  function loadBank(d){
    var q=window.db?db.from('quiz_questions').select('course_code,question,options,answer,explanation').order('position'):Promise.resolve({data:[]});
    return q.then(function(r){
      if(r.error)alert('Could not load the quiz questions. Check your internet and reload.');
      (r.data||[]).forEach(function(x){(BANK[x.course_code]=BANK[x.course_code]||[]).push({q:x.question,o:x.options,a:x.answer,e:x.explanation})});
      CODES=d.catalog.map(function(c){return c.code}).filter(function(c){return pool(c).length});
    });
  }
  SH.ready.then(function(d){enrolled=d.enrolled;NAMES=d.names;return loadBank(d)}).then(function(){setup();hist();
  (function(){var r=ls('cbt-run',null);
    if(r&&r.qs&&pool(r.code).length&&r.qs.every(function(q){return pool(r.code)[q.i]})){run=r;if(Date.now()>=run.end)finish(true);else openExam()}})();
  });
})();
