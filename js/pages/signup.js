/* Signup page */
var $=function(i){return document.getElementById(i)};
document.querySelectorAll('.show').forEach(function(b){b.onclick=function(){
  var i=$(b.dataset.for),s=i.type==='password';i.type=s?'text':'password';b.textContent=s?'Hide':'Show';
}});
/* Shown after Supabase accepts the sign-up */
function resendVerification(email){
  return db.auth.resend({
    type:'signup',
    email:email,
    options:{emailRedirectTo:location.origin+'/pages/login.html'}
  }).then(function(r){
    return{ok:!r.error,data:r.error?{error:r.error.message}:{}};
  });
}
function startCooldown(btn,secs){
  var left=secs||60;
  btn.disabled=true;
  function tick(){
    if(left<=0){btn.disabled=false;btn.textContent='Resend verification email';return}
    btn.textContent='Resend in '+left+'s';left--;setTimeout(tick,1000);
  }
  tick();
}
function done(title,text,href,label,email,name){var m=document.querySelector('main');
  [].slice.call(m.children,1).forEach(function(e){e.remove()});
  m.insertAdjacentHTML('beforeend','<h1 tabindex="-1"></h1><p class="sub"></p><a class="btn"></a>'+(email?'<button class="btn alt-btn" type="button" id="resend" style="margin-top:10px">Resend verification email</button><p id="rmsg" role="status" style="text-align:center;font-size:13px;margin-top:10px;color:#6B655C"></p>':''));
  var h=m.querySelector('h1'),l=m.querySelector('a.btn');
  h.textContent=title;m.querySelector('.sub').textContent=text;l.href=href;l.textContent=label;h.focus();
  var rb=$('resend'),rm=$('rmsg');
  if(rb&&email){
    startCooldown(rb,60);
    rb.onclick=function(){
      rb.disabled=true;rb.textContent='Sending…';rm.textContent='';rm.style.color='#6B655C';
      resendVerification(email).then(function(r){
        if(!r.ok){
          rm.style.color='#B3261E';
          rm.textContent=(r.data&&r.data.error)||'Could not resend email.';
          startCooldown(rb,(r.data&&r.data.retryAfter)||15);
          return;
        }
        rm.textContent='Verification email resent to '+email+'.';
        startCooldown(rb,(r.data&&r.data.cooldown)||60);
      }).catch(function(){rb.disabled=false;rb.textContent='Resend verification email';rm.style.color='#B3261E';rm.textContent='Could not reach the server.'});
    };
  }
}
/* Create the account. The extra details go into the profiles table (see supabase-setup.sql). */
function createAccount(){
  var m=$('msg'),b=$('next');
  if(!window.db){m.textContent='Could not reach the server. Check your internet and reload.';return}
  var name=$('name').value.trim(),email=$('email').value.trim(),level=$('level').value;
  b.disabled=true;b.textContent='Creating account…';m.textContent='';
  function fail(t){b.disabled=false;b.textContent='Create account';m.textContent=t}
  db.auth.signUp({email:email,password:$('p1').value,
    options:{
      data:{full_name:name,faculty:$('faculty').value,department:$('department').value,level:level},
      emailRedirectTo:location.origin+'/pages/login.html'
    }
  }).then(function(r){
    if(r.error)return fail(r.error.message);
    if(!r.data.session)return done('Check your email','Check your inbox — we sent a verification link to '+email+'. Open it, then log in.','login.html','Go to log in',email,name);
    try{localStorage.setItem('name',name.slice(0,30));localStorage.setItem('level',level)}catch(e){}
    window.location.replace('dashboard.html');
  }).catch(function(){fail('Something went wrong. Please try again.')});
}
var oauthUser=null;
function completeOAuthProfile(){
  var m=$('msg'),b=$('next');
  if(!window.db||!oauthUser){m.textContent='Could not reach the server. Check your internet and reload.';return}
  var faculty=$('faculty').value,department=$('department').value,level=$('level').value;
  var meta=oauthUser.user_metadata||{};
  var name=(meta.full_name||meta.name||'').trim();
  b.disabled=true;b.textContent='Saving…';m.textContent='';
  function fail(t){b.disabled=false;b.textContent='Continue to dashboard';m.textContent=t}
  var row={id:oauthUser.id,faculty:faculty,department:department,level:level};
  if(name)row.full_name=name;
  Promise.all([
    db.from('profiles').upsert(row,{onConflict:'id'}),
    db.auth.updateUser({data:{faculty:faculty,department:department,level:level}})
  ]).then(function(res){
    if(res[0]&&res[0].error)return fail(res[0].error.message);
    if(res[1]&&res[1].error)return fail(res[1].error.message);
    try{
      if(name)localStorage.setItem('name',name.slice(0,30));
      localStorage.setItem('level',level);
    }catch(e){}
    window.location.replace('dashboard.html');
  }).catch(function(){fail('Something went wrong. Please try again.')});
}
$('google').onclick=async function(){
  var m=$('msg');
  if(!window.db){m.textContent='Could not reach the server. Check your internet and reload.';return}
  var btn=this,orig=btn.innerHTML;
  btn.disabled=true;btn.textContent='Redirecting to Google…';
  m.textContent='';
  try{
    const { error } = await db.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/pages/signup.html?oauth=google`
      }
    });
    if(error){
      btn.disabled=false;btn.innerHTML=orig;
      m.textContent=error.message||'Could not sign up with Google. Please try again.';
    }
  }catch(e){
    btn.disabled=false;btn.innerHTML=orig;
    m.textContent='Could not sign up with Google. Please try again.';
  }
};
var step=1;
function go(n){step=n;[1,2].forEach(function(k){$('s'+k).hidden=$('s'+k).disabled=k!==n});
  $('chip').textContent='Step '+n+' of 2 · '+(n===1?'Account details':'Your studies');
  $('next').textContent=n===1?'Continue':'Create account';$('msg').textContent=''}
function match(){$('p2').setCustomValidity($('p1').value===$('p2').value?'':'Passwords do not match')}
$('p1').oninput=$('p2').oninput=match;
/* Re-check on click (autofill may skip input events) and say what is blocking Continue. */
$('next').onclick=function(){
  match();$('msg').textContent='';
  var bad=[].filter.call($('s'+step).querySelectorAll('input,select'),function(i){return !i.checkValidity()})[0];
  if(bad){var name=bad.closest('label').firstChild.textContent;
    $('msg').textContent=bad.id==='p2'&&bad.value?'Passwords do not match.':bad.id==='p1'&&bad.value?'Password needs at least 8 characters.':'Please check: '+name+'.';}
};
$('back').onclick=function(e){e.preventDefault();if(!oauthUser)go(1)};
$('form').onsubmit=function(e){e.preventDefault();if(step===1)go(2);else if(oauthUser)completeOAuthProfile();else createAccount()};
/* Step 2: Faculty > Department > Level */
var DATA={
  "School of Agriculture and Agricultural Technology (SAAT)": [
    "Agricultural Extension and Communication Technology",
    "Agricultural and Resource Economics",
    "Animal Production and Health",
    "Crop, Soil and Pest Management",
    "Ecotourism and Wildlife Management",
    "Fisheries and Aquaculture Technology",
    "Food Science and Technology",
    "Forestry and Wood Technology",
    "Nutrition and Dietetics"
  ],
  "School of Computing (SOC)": [
    "Computer Science",
    "Cyber Security",
    "Information Systems",
    "Information Technology",
    "Software Engineering"
  ],
  "School of Earth and Mineral Sciences (SEMS)": [
    "Applied Geology",
    "Applied Geophysics",
    "Marine Science and Technology",
    "Meteorology and Climate Science",
    "Remote Sensing and Geoinformatics (GIS)"
  ],
  "School of Electrical and Systems Engineering (SESE)": [
    "Computer Engineering",
    "Electrical and Electronics Engineering",
    "Information and Communication Engineering"
  ],
  "School of Infrastructural, Minerals and Manufacturing Engineering (SIMME)": [
    "Agricultural Engineering",
    "Biomedical Engineering",
    "Chemical Engineering",
    "Civil Engineering",
    "Industrial and Production Engineering",
    "Mechanical Engineering",
    "Mechatronics Engineering",
    "Metallurgical and Materials Engineering",
    "Mining Engineering"
  ],
  "School of Environmental Technology (SET)": [
    "Architecture",
    "Building Technology",
    "Estate Management",
    "Industrial Design",
    "Quantity Surveying",
    "Surveying and Geoinformatics",
    "Textile Design Technology",
    "Urban and Regional Planning"
  ],
  "School of Life Sciences (SLS)": [
    "Biochemistry",
    "Biology",
    "Biotechnology",
    "Microbiology"
  ],
  "School of Logistics and Innovation Technology (SLIT)": [
    "Business Information Technology",
    "Business Management Technology",
    "Entrepreneurship Management Technology",
    "Library Management Technology",
    "Logistics and Transport Technology",
    "Project Management Technology",
    "Security and Investment Management Technology"
  ],
  "School of Physical Sciences (SPS)": [
    "Chemistry",
    "Education Technology",
    "General Studies",
    "Library and Information Science",
    "Mathematical Sciences",
    "Physics",
    "Statistics"
  ],
  "College of Health Sciences (CHS)": [
    "Anatomy",
    "Biomedical Technology",
    "Medical Laboratory Science",
    "Medicine and Surgery (MBBS)",
    "Physiology"
  ]
};
function fill(el,label,items){el.length=0;el.add(new Option(label,''));
  items.forEach(function(x){el.add(new Option(x,x))});el.disabled=!items.length}
fill($('faculty'),'Select your school',Object.keys(DATA));
$('faculty').onchange=function(){
  fill($('department'),'Select your department',DATA[this.value]||[]);
  fill($('level'),'Select your level',[]);$('msg').textContent=''};
$('department').onchange=function(){
  var top=this.value.indexOf('Medicine and Surgery')===0?6:5,levels=[];
  if(this.value)for(var i=1;i<=top;i++)levels.push(i*100+' Level');
  fill($('level'),'Select your level',levels);$('msg').textContent=''};
if(window.db){
  db.auth.getSession().then(function(r){
    var sess=r&&r.data&&r.data.session;
    if(!sess)return;
    db.from('profiles').select('full_name,faculty,department,level').eq('id',sess.user.id).maybeSingle().then(function(p){
      var prof=p&&p.data;
      if(prof&&prof.faculty&&prof.department){
        try{
          if(prof.full_name)localStorage.setItem('name',prof.full_name.slice(0,30));
          if(prof.level)localStorage.setItem('level',prof.level);
        }catch(e){}
        window.location.replace('dashboard.html');
        return;
      }
      oauthUser=sess.user;
      go(2);
      var h1=document.querySelector('main h1'),sub=document.querySelector('main .sub');
      if(h1)h1.textContent='Complete your profile';
      if(sub)sub.textContent='Choose your school, department, and level';
      $('next').textContent='Continue to dashboard';
      var backWrap=$('back')&&$('back').parentElement;
      if(backWrap)backWrap.hidden=true;
      ['.or','#google','.swap'].forEach(function(sel){
        var el=document.querySelector(sel);
        if(el)el.hidden=true;
      });
    }).catch(function(){});
  });
}
