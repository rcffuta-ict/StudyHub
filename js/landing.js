/* ---- 3D Rotating Card Stage ---- */
(function(){
  var stage=document.getElementById('stage'),ring=document.getElementById('ring');
  if(!stage||!ring)return;
  var base=[].slice.call(ring.querySelectorAll('.card'));
  var SLOTS=16, STEP=360/SLOTS;
  var RATE=9.4;
  var DIR=-1;
  for(var k=base.length;k<SLOTS;k++){var c=base[k%base.length].cloneNode(true);c.setAttribute('aria-hidden','true');ring.appendChild(c)}
  var cards=[].slice.call(ring.querySelectorAll('.card'));
  var still=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var angle=-2*STEP, last=null, paused=false, R=700, cs=.85, sc=1;
  function size(){
    var w=stage.clientWidth;
    cs=Math.max(.62,Math.min(1,w/1771));
    sc=Math.max(.62,Math.min(1,w/1440));
    R=805*cs;
    stage.style.perspective=(R*3.44)+'px';
    ring.style.transform='translateZ('+(-R)+'px)';
  }
  function place(){
    for(var i=0;i<SLOTS;i++){
      var th=((i*STEP+angle)%360+540)%360-180;
      var a=Math.abs(th);
      cards[i].style.transform='rotateY('+th+'deg) translateZ('+R+'px) scale('+sc+')';
      cards[i].style.opacity=a<62?1:Math.max(0,1-(a-62)/30);
      cards[i].style.pointerEvents=a<70?'auto':'none';
    }
  }
  function tick(ts){
    if(last===null)last=ts;
    var dt=Math.min(.05,(ts-last)/1000);last=ts;
    if(!paused&&!still)angle+=DIR*RATE*dt;
    place();
    requestAnimationFrame(tick);
  }
  stage.addEventListener('mouseenter',function(){paused=true});
  stage.addEventListener('mouseleave',function(){paused=false});
  window.addEventListener('resize',function(){size();place()});
  size();place();
  requestAnimationFrame(tick);
})();

/* ---- Level tabs: the bookshelf ---- */
(function(){
  var L=[
   ["100 level","MTH 101:Elementary Mathematics","PHY 102:General Physics","CHM 101:General Chemistry","GNS 101:Use of English","BIO 101:General Biology"],
   ["200 level","MTH 201:Mathematical Methods","PHY 203:Waves and Optics","EEE 201:Circuit Theory","CSC 201:Programming","MEE 203:Engineering Drawing"],
   ["300 level","MEE 301:Thermodynamics","EEE 311:Electronics","CSC 305:Data Structures","CVE 303:Structures","MTH 301:Numerical Analysis"],
   ["400 level","SIWES:Industrial Training","MEE 401:Machine Design","EEE 405:Control Systems","CSC 403:Software Engineering","CVE 401:Soil Mechanics"],
   ["Final year","PROJECT:Final Year Project","MEE 501:Heat Transfer","EEE 503:Power Systems","CVE 505:Water Resources","CSC 501:Artificial Intelligence"]
  ];
  var C=["#8E2F1C","#1F3F7A","#1F5445","#C4581D","#3B2A4F"],H=[262,288,246,274,256],W=[62,74,56,68,60];
  var tabs=document.querySelectorAll('#tabs .tab'),pin=document.getElementById('panelIn');
  var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!tabs.length||!pin)return;
  function pagesHtml(lvl,book){
    return '<div class="page"><small>'+lvl+'</small><h3>'+book[0]+'</h3><p>'+book[1]+'</p></div><div class="page"><ul><li>Past questions</li><li>Lecture notes and handouts</li><li>Timed CBT practice</li></ul><a class="btn btn-orange" href="pages/login.html">Get this course</a></div>';
  }
  function easeOutQuint(t){return 1-Math.pow(1-t,5)}
  function draw(i){
    var books=L[i].slice(1).map(function(s){return s.split(':')});
    pin.innerHTML='<div class="case">'+books.map(function(b,n){return '<button class="bk" style="--c:'+C[n]+';--h:'+H[n]+'px;--w:'+W[n]+'px" aria-label="'+b[0]+', '+b[1]+'"><b>'+b[0]+'</b><span>'+b[1]+'</span></button>'}).join('')+'</div><div class="open" aria-live="polite"></div>';
    var btns=pin.querySelectorAll('.bk'),open=pin.querySelector('.open'),curIdx=-1,turnRaf=0;
    function clearCurl(){
      if(turnRaf){cancelAnimationFrame(turnRaf);turnRaf=0}
      var oldLayer=open.querySelector('.curl-layer');
      if(oldLayer)oldLayer.remove();
    }
    function pick(n){
      if(n===curIdx)return;
      var prevIdx=curIdx;
      curIdx=n;
      btns.forEach(function(x,k){x.setAttribute('aria-pressed',k===n)});
      var oldPages=open.querySelectorAll(':scope > .page');
      var canCurl=!reduced&&prevIdx>-1&&oldPages.length===2&&window.innerWidth>480;
      clearCurl();
      if(!canCurl){
        open.innerHTML=pagesHtml(L[i][0],books[n]);
        return;
      }
      var prevLeftHtml=oldPages[0].innerHTML;
      var prevRightHtml=oldPages[1].innerHTML;
      var halfW=oldPages[1].offsetWidth||260;
      open.innerHTML=pagesHtml(L[i][0],books[n]);
      var layer=document.createElement('div');
      layer.className='curl-layer';
      layer.setAttribute('aria-hidden','true');
      layer.innerHTML='<div class="page curl-hold-left">'+prevLeftHtml+'</div><div class="curl-shadow"></div><div class="curl-old-right"><div class="page curl-old-inner" style="width:'+halfW+'px">'+prevRightHtml+'</div></div><div class="curl-crest"></div>';
      open.appendChild(layer);
      var holdL=layer.querySelector('.curl-hold-left'),
          oldR=layer.querySelector('.curl-old-right'),
          shad=layer.querySelector('.curl-shadow'),
          crest=layer.querySelector('.curl-crest');
      var start=null,dur=750;
      function frame(ts){
        if(start===null)start=ts;
        var raw=Math.min(1,(ts-start)/dur);
        var p=easeOutQuint(raw);
        var arch=Math.sin(p*Math.PI);
        /* Sweep right-to-left across the right page: w goes from 50% (right edge) to 0% (spine) */
        var w=(1-p)*50;
        var radX=(arch*20).toFixed(1),radY=(arch*54).toFixed(1);
        oldR.style.width=w+'%';
        oldR.style.borderTopRightRadius=radX+'px '+radY+'px';
        oldR.style.borderBottomRightRadius=radX+'px '+radY+'px';
        oldR.style.transform='perspective(1200px) rotateY('+(-arch*12)+'deg) scaleY('+(1-arch*0.025)+')';
        /* Curved paper-back cylinder crest riding along the peel edge */
        var crestW=arch*16;
        var edgeX=50+w;
        crest.style.left=(edgeX-crestW*0.42)+'%';
        crest.style.width=crestW+'%';
        crest.style.opacity=p<0.02||p>0.98?0:1;
        crest.style.transform='scaleY('+(1+arch*0.03)+') rotateY('+(-arch*14)+'deg)';
        /* Cast shadow sweeping across newly revealed right page underneath */
        shad.style.opacity=(arch*0.6).toFixed(3);
        shad.style.left=edgeX+'%';
        shad.style.width=Math.max(0,100-edgeX)+'%';
        /* Smoothly cross-fade left page as curl reaches spine */
        holdL.style.opacity=p<0.52?1:Math.max(0,1-(p-0.52)/0.4);
        if(raw<1){
          turnRaf=requestAnimationFrame(frame);
        }else{
          clearCurl();
        }
      }
      turnRaf=requestAnimationFrame(frame);
    }
    btns.forEach(function(x,n){x.addEventListener('click',function(){pick(n)})});
    pick(0);
  }
  tabs.forEach(function(b){b.addEventListener('click',function(){
    tabs.forEach(function(x){x.setAttribute('aria-selected','false')});b.setAttribute('aria-selected','true');draw(+b.dataset.i);
  })});draw(0);
})();

/* ---- Accordions ---- */
document.querySelectorAll('.acc-head').forEach(function(h){
  h.addEventListener('click',function(){
    var a=h.parentElement,o=a.classList.toggle('open');
    document.querySelectorAll('.acc').forEach(function(x){
      if(x!==a){x.classList.remove('open');var bh=x.querySelector('.acc-head');bh.setAttribute('aria-expanded','false');}
    });
    h.setAttribute('aria-expanded',o);
  });
});

/* ---- Hamburger menu ---- */
(function(){
  var burger=document.querySelector('.burger');
  var nav=document.getElementById('navLinks');
  var navIn=document.querySelector('.nav-in');
  if(!burger||!nav)return;
  function setOpen(open){
    nav.classList.toggle('show',open);
    burger.setAttribute('aria-expanded',String(open));
    nav.setAttribute('aria-expanded',String(open));
    burger.setAttribute('aria-label',open?'Close menu':'Open menu');
  }
  burger.addEventListener('click',function(e){
    e.stopPropagation();
    setOpen(!nav.classList.contains('show'));
  });
  nav.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click',function(){setOpen(false)});
  });
  document.addEventListener('click',function(e){
    if(nav.classList.contains('show')&&navIn&&!navIn.contains(e.target))setOpen(false);
  });
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'&&nav.classList.contains('show')){setOpen(false);burger.focus()}
  });
})();

/* ---- Card animations: "What you get" and "How it works" ---- */
(function(){
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var LOOP=7000;
  function build(card,demo){
    var timers=[],undo=[];
    var t={at:function(ms,fn){t.list.push([ms,fn])},list:[],show:function(el,ms){if(!el)return;el.classList.add('st');undo.push(function(){el.classList.remove('on')});t.at(ms,function(){el.classList.add('on')})},cls:function(el,name,ms){undo.push(function(){el.classList.remove(name)});t.at(ms,function(){el.classList.add(name)})},tap:function(el,ms){t.cls(el,'press',ms);t.at(ms+180,function(){el.classList.remove('press')})},reset:function(fn){undo.push(fn);fn()}};
    demo(card,t);
    function play(){undo.forEach(function(f){f()});timers=t.list.map(function(x){return setTimeout(x[1],x[0])});timers.push(setTimeout(play,LOOP));}
    return {start:play,stop:function(){timers.forEach(clearTimeout);timers=[]}};
  }
  function cursor(box,t,from,to,ms){var c=document.createElement('span');c.className='cur';c.innerHTML='<svg viewBox="0 0 24 24" fill="#14120F" stroke="#fff" stroke-width="1.6"><path d="M5 3l15 9-7 1.5L9.500 20z"/></svg>';box.appendChild(c);function put(p){c.style.left=p[0]+'px';c.style.top=p[1]+'px'}t.reset(function(){c.style.opacity=0;c.classList.remove('tap');put(from)});t.at(ms,function(){c.style.opacity=1;put(to)});t.at(ms+800,function(){c.classList.add('tap')});t.at(ms+1000,function(){c.classList.remove('tap')});t.at(ms+1900,function(){c.style.opacity=0});}
  function all(el,q){return [].slice.call(el.querySelectorAll(q))}
  function each(list,t,start,gap){list.forEach(function(el,i){t.show(el,start+i*gap)})}
  var feats=[
    function(c,t){var vz=c.querySelector('.fz-vz'),time=c.querySelector('.fz-m b.fz-a'),opts=all(c,'.fz-opt'),ok=opts[1];each(opts,t,300,150);t.reset(function(){ok.classList.remove('ok');ok.textContent='B';time.textContent='14:59'});for(var i=1;i<7;i++)(function(n){t.at(n*1000,function(){time.textContent='14:'+(59-n)})})(i);cursor(vz,t,[300,190],[276,124],1500);t.at(2400,function(){ok.classList.add('ok');ok.textContent='B Correct'});},
    function(c,t){var bubbles=all(c,'.fz-m .fz-a > i.fz-a');t.show(c.querySelector('.fz-live'),300);t.show(bubbles[0],900);t.show(bubbles[1],1900);t.show(c.querySelector('.fz-dots'),2800);},
    function(c,t){var rows=all(c,'.fz-m > div.fz-a'),bell=c.querySelector('svg.fz-vz > svg, .fz-vz > svg');t.show(rows[1],400);t.show(rows[2],1400);t.show(c.querySelector('.fz-cal'),2100);t.show(bell,2500);t.cls(bell,'ring-bell',2900);},
    function(c,t){all(c,'.fz-vz .fz-m').forEach(function(m,i){t.show(m,300+i*350);var bar=document.createElement('span');bar.className='dl-bar';bar.innerHTML='<i></i>';m.appendChild(bar);var label=m.querySelector('.fz-dl').lastChild;t.reset(function(){label.textContent='Download'});t.at(1500+i*700,function(){label.textContent='Downloading…'});t.cls(bar.firstChild,'on',1500+i*700);t.at(3200+i*700,function(){label.innerHTML='Downloaded <span class="material-symbols-rounded" style="font-size:14px;vertical-align:-2px" aria-hidden="true">check</span>'});});},
    function(c,t){var vz=c.querySelector('.fz-vz'),btn=c.querySelector('.tutor-btn');each([c.querySelector('.tutor-tags'),c.querySelector('.tutor-rate'),c.querySelector('.tutor-on'),btn],t,400,350);cursor(vz,t,[420,200],[286,148],2100);t.tap(btn,2900);t.reset(function(){btn.textContent='Book 1-on-1'});t.at(3100,function(){btn.innerHTML='Booked<span class="material-symbols-rounded" style="font-size:14px" aria-hidden="true">check</span>'});}
  ];
  var flows=[
    function(c,t){var field=c.querySelector('.field'),full=field.textContent,q='MTH 201';t.reset(function(){field.textContent=full});q.split('').forEach(function(_,i){t.at(500+i*180,function(){field.textContent=q.slice(0,i+1)})});each(all(c,'.row'),t,2000,350);t.tap(c.querySelector('.mini-btn'),4000);},
    function(c,t){
      var fac=c.querySelector('[data-pick="faculty"]'),
          dep=c.querySelector('[data-pick="department"]'),
          lvl=c.querySelector('[data-pick="level"]'),
          sum=c.querySelector('[data-pick="summary"]'),
          go=c.querySelector('[data-pick="go"]');
      if(!fac||!dep||!lvl||!sum||!go)return;
      var facTxt=fac.querySelector('span'),depTxt=dep.querySelector('span'),lvlTxt=lvl.querySelector('span');
      t.reset(function(){
        fac.className='field select-mock';facTxt.textContent='Select Faculty';
        dep.className='field select-mock is-disabled';depTxt.textContent='Select Department';
        lvl.className='field select-mock is-disabled';lvlTxt.textContent='Select Level';
        sum.textContent='—';
        go.className='mini-btn is-disabled';
      });
      t.at(450,function(){fac.className='field select-mock is-active'});
      t.at(950,function(){fac.className='field select-mock is-filled';facTxt.textContent='Faculty of Engineering';dep.className='field select-mock is-active'});
      t.at(1850,function(){dep.className='field select-mock is-filled';depTxt.textContent='Electrical / Electronic Eng.';lvl.className='field select-mock is-active'});
      t.at(2750,function(){lvl.className='field select-mock is-filled';lvlTxt.textContent='200 Level'});
      t.at(3300,function(){sum.textContent='Engineering · EEE · 200L';go.className='mini-btn'});
      t.tap(go,4200);
    },
    function(c,t){var num=c.querySelector('.big-num'),bar=c.querySelector('.bar i'),done=all(c,'.step.done');t.reset(function(){num.textContent='0%';bar.style.width='0%';done.forEach(function(d){d.classList.remove('done')})});for(var i=1;i<=36;i++)(function(v){t.at(400+v*55,function(){num.textContent=v*2+'%';bar.style.width=v*2+'%'})})(i);done.forEach(function(d,i){t.at(1200+i*900,function(){d.classList.add('done')})});t.show(c.querySelector('.row'),2800);t.tap(c.querySelector('.mini-btn'),4200);}
  ];
  var runs=new Map();
  var io=new IntersectionObserver(function(entries){entries.forEach(function(e){var r=runs.get(e.target);if(e.isIntersecting&&!r.live){r.live=true;e.target.classList.add('in');r.start()}else if(!e.isIntersecting&&r.live){r.live=false;r.stop()}})},{threshold:.25});
  function wire(list,demos){list.forEach(function(el,i){el.classList.add('rv');el.style.transitionDelay=(i%3)*.15+'s';el.addEventListener('transitionend',function(){el.style.transitionDelay='0s'});runs.set(el,build(el,demos[i]));io.observe(el);})}
  wire(all(document,'#products .feat'),feats);
  wire(all(document,'#how .flow-step'),flows);

  /* ---------- Contact Us Form ---------- */
  var cf=document.getElementById('contactForm');
  if(cf){
    var cName=document.getElementById('cName'),
        cEmail=document.getElementById('cEmail'),
        cSubject=document.getElementById('cSubject'),
        cMessage=document.getElementById('cMessage'),
        cStatus=document.getElementById('contactStatus'),
        cBtn=document.getElementById('contactSubmit');
    function setStatus(msg,ok){
      cStatus.textContent=msg;
      cStatus.className='contact-status '+(ok?'ok':'err');
      cStatus.hidden=false;
    }
    cf.addEventListener('submit',function(e){
      e.preventDefault();
      cStatus.hidden=true;
      var name=cName.value.trim(),email=cEmail.value.trim(),subject=cSubject.value.trim(),message=cMessage.value.trim();
      if(!name||!email||!subject||!message||!cEmail.checkValidity()){
        setStatus('Please fill in all required fields with a valid email address.',false);
        return;
      }
      cBtn.disabled=true;
      cBtn.textContent='Sending…';
      fetch('/api/email/send',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({type:'contact',name:name,email:email,subject:subject,message:message})
      }).then(function(r){
        return r.json().catch(function(){return {}}).then(function(d){
          if(!r.ok||!d.ok)throw new Error((d&&d.error)||'Could not send message. Please try again.');
          cf.reset();
          setStatus('Message sent! Thank you for reaching out — our admin team will reply soon.',true);
        });
      }).catch(function(err){
        setStatus((err&&err.message)||'Could not send message. Please try again.',false);
      }).then(function(){
        cBtn.disabled=false;
        cBtn.textContent='Send to Admin';
      });
    });
  }
})();
