/* Login page */
var $=function(i){return document.getElementById(i)};
document.querySelectorAll('.show').forEach(function(b){b.onclick=function(){
  var i=$(b.dataset.for),s=i.type==='password';i.type=s?'text':'password';b.textContent=s?'Hide':'Show';
}});
var msg=$('msg');
(function(){
  var vt=new URLSearchParams(location.search).get('verify_token');
  if(!vt)return;
  if(history.replaceState)history.replaceState(null,'',location.pathname);
  fetch('/api/email/verify',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:vt,type:'verify'})})
    .then(function(r){return r.json().then(function(d){return{ok:r.ok&&d.ok,data:d}})})
    .then(function(res){
      if(res.ok){msg.style.color='#1B7A3D';msg.textContent='Email verified! You can now sign in.'}
      else{msg.style.color='#B3261E';msg.textContent=(res.data&&res.data.error)||'Verification link is invalid or expired.'}
    }).catch(function(){});
})();
function showSignedIn(user){
  $('form').hidden=true;$('signed').hidden=false;
  document.querySelector('h1').textContent='You’re signed in';
  document.querySelector('.sub').textContent=user.email;
}
if(window.db)db.auth.getSession().then(function(r){if(r.data.session)showSignedIn(r.data.session.user)});
function signin(){
  if(!window.db){msg.textContent='Could not reach the server. Check your internet and reload.';return}
  var b=$('form').querySelector('[type=submit]');
  b.disabled=true;b.textContent='Signing in…';
  function fail(t){b.disabled=false;b.textContent='Sign in';msg.textContent=t}
  db.auth.signInWithPassword({email:$('lemail').value.trim(),password:$('lpw').value}).then(function(r){
    if(r.error)return fail(r.error.message);
    /* copy the name and level so the other pages can show them */
    return db.from('profiles').select('full_name,level').eq('id',r.data.user.id).maybeSingle().then(function(p){
      try{
        localStorage.removeItem('name');localStorage.removeItem('level');
        if(p.data&&p.data.full_name)localStorage.setItem('name',p.data.full_name.slice(0,30));
        if(p.data&&p.data.level)localStorage.setItem('level',p.data.level);
      }catch(x){}
      window.location.replace('dashboard.html');
    });
  }).catch(function(){fail('Something went wrong. Please try again.')});
}
$('google').onclick=async function(){
  if(!window.db){msg.style.color='';msg.textContent='Could not reach the server. Check your internet and reload.';return}
  var btn=this,orig=btn.innerHTML;
  btn.disabled=true;btn.textContent='Redirecting to Google…';
  msg.style.color='';msg.textContent='';
  try{
    const { error } = await db.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/pages/dashboard.html`
      }
    });
    if(error){
      btn.disabled=false;btn.innerHTML=orig;
      msg.textContent=error.message||'Could not sign in with Google. Please try again.';
    }
  }catch(e){
    btn.disabled=false;btn.innerHTML=orig;
    msg.textContent='Could not sign in with Google. Please try again.';
  }
};
$('out').onclick=function(){
  db.auth.signOut().then(function(r){
    if(r.error){msg.textContent=r.error.message;return}
    try{localStorage.removeItem('name');localStorage.removeItem('level')}catch(e){}
    location.reload();
  });
};
$('form').onsubmit=function(e){
  e.preventDefault();
  var bad=[].filter.call($('form').querySelectorAll('input'),function(i){return !i.checkValidity()})[0];
  if(bad){
    msg.textContent='Please check: '+(bad.closest('label').firstChild.textContent||'this field')+'.';
    return;
  }
  msg.textContent='';
  signin();
};
