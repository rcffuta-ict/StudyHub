/* Reset Password page */
var $=function(i){return document.getElementById(i)},msg=$('msg');
document.querySelectorAll('.show').forEach(function(b){b.onclick=function(){
  var i=$(b.dataset.for),s=i.type==='password';i.type=s?'text':'password';
  b.innerHTML=s
    ?'<span class="material-symbols-rounded ic" aria-hidden="true">visibility_off</span>'
    :'<span class="material-symbols-rounded ic" aria-hidden="true">visibility</span>';
}});
function flag(v){try{if(v===undefined)return sessionStorage.getItem('sh-recovery');v?sessionStorage.setItem('sh-recovery','1'):sessionStorage.removeItem('sh-recovery')}catch(e){}}
var pendingEmail='',cdTimer=null;
function startCooldown(btn,secs){
  clearInterval(cdTimer);
  var left=secs||60;
  btn.disabled=true;
  function tick(){
    if(left<=0){clearInterval(cdTimer);btn.disabled=false;btn.textContent='Resend code';return}
    btn.textContent='Resend in '+left+'s';left--;
  }
  tick();cdTimer=setInterval(tick,1000);
}
function showAsk(error){
  flag(false);$('set').hidden=true;$('verify-otp').hidden=true;$('ask').hidden=false;
  $('sub').textContent='Enter your email and we will send you a 6-digit reset code.';
  msg.style.color='#B3261E';msg.textContent=error||'';
}
function showOtp(email){
  pendingEmail=email;$('ask').hidden=true;$('set').hidden=true;$('verify-otp').hidden=false;
  $('sub').textContent='Check your inbox — we sent a 6-digit code to '+email+'.';
  msg.style.color='#6B655C';msg.textContent='';
  startCooldown($('resend-otp'),60);
  $('otp').focus();
}
function showSet(){
  flag(true);$('ask').hidden=true;$('verify-otp').hidden=true;$('set').hidden=false;
  $('sub').textContent='Choose a new password for your account.';msg.style.color='#B3261E';msg.textContent='';
}
function done(title,text){
  $('ask').hidden=$('set').hidden=$('verify-otp').hidden=true;msg.textContent='';
  $('title').textContent=title;$('sub').textContent=text;$('title').focus();
}
function busy(form,label){
  var b=form.querySelector('[type=submit]'),old=b.textContent;b.disabled=true;b.textContent=label;msg.textContent='';
  return function(text){b.disabled=false;b.textContent=old;msg.textContent=text||''};
}
var BAD='That link has expired or was already used. Ask for a new one.';
if(!window.db){showAsk('Could not reach the server. Check your internet and reload.')}
else{
  db.auth.onAuthStateChange(function(event){if(event==='PASSWORD_RECOVERY')showSet()});
  var params=new URLSearchParams(location.search),rt=params.get('reset_token');
  if(rt){
    if(history.replaceState)history.replaceState(null,'',location.pathname);
    $('sub').textContent='Verifying reset link…';
    fetch('/api/email/verify',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:rt,type:'reset'})})
      .then(function(r){return r.json().then(function(d){return{ok:r.ok&&d.ok,data:d}})})
      .then(function(res){
        if(res.ok){
          db.auth.getSession().then(function(r){
            if(r.data&&r.data.session)showSet();
            else done('Reset link verified','Please open the Supabase recovery link in your email or sign in.');
          });
        }else showAsk((res.data&&res.data.error)||BAD);
      }).catch(function(){showAsk(BAD)});
  }else if(/[#&?]error(_code)?=/.test(LINK))showAsk(BAD);
  else{
    var fromEmail=/[#&]type=recovery/.test(LINK);
    if(fromEmail||flag()){
      $('sub').textContent='Checking your link…';
      db.auth.getSession().then(function(r){r.data.session?showSet():showAsk(BAD)}).catch(function(){showAsk(BAD)});
    }else showAsk();
  }
}
function sendReset(email){
  return fetch('/api/email/send',{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({type:'reset',email:email,redirectOrigin:location.origin})
  }).then(function(r){return r.json().catch(function(){return{}}).then(function(d){return{ok:r.ok&&d.ok,status:r.status,data:d}})});
}
$('ask').onsubmit=function(e){
  e.preventDefault();
  if(!$('email').checkValidity()){msg.style.color='#B3261E';msg.textContent='Please enter a valid email address.';return}
  if(location.protocol==='file:'){msg.style.color='#B3261E';msg.textContent='Password reset only works on a web address (http or https), not a file opened from your computer.';return}
  var email=$('email').value.trim(),end=busy(this,'Sending…');
  if(window.db)db.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname}).catch(function(){});
  sendReset(email).then(function(res){
    if(!res.ok)return end((res.data&&res.data.error)||'Could not send the reset email.');
    end('');
    showOtp(email);
  }).catch(function(){end('Something went wrong. Please try again.')});
};
$('resend-otp').onclick=function(){
  if(!pendingEmail)return;
  var b=this;b.disabled=true;b.textContent='Sending…';msg.textContent='';
  sendReset(pendingEmail).then(function(res){
    if(!res.ok){
      msg.style.color='#B3261E';msg.textContent=(res.data&&res.data.error)||'Could not resend code.';
      startCooldown(b,(res.data&&res.data.retryAfter)||15);
      return;
    }
    msg.style.color='#1B7A3D';msg.textContent='A new 6-digit code was sent to '+pendingEmail+'.';
    startCooldown(b,(res.data&&res.data.cooldown)||60);
  }).catch(function(){b.disabled=false;b.textContent='Resend code';msg.style.color='#B3261E';msg.textContent='Could not reach the server.'});
};
$('verify-otp').onsubmit=function(e){
  e.preventDefault();
  var otp=$('otp').value.trim();
  if(!/^\d{6}$/.test(otp)){msg.style.color='#B3261E';msg.textContent='Please enter the 6-digit code from your email.';return}
  var end=busy(this,'Verifying…');
  fetch('/api/email/verify',{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({email:pendingEmail,otp:otp,type:'reset'})
  }).then(function(r){return r.json().catch(function(){return{}}).then(function(d){return{ok:r.ok&&d.ok,data:d}})})
    .then(function(res){
      if(!res.ok)return end((res.data&&res.data.error)||'Invalid or expired code.');
      end('');
      if(window.db)return db.auth.getSession().then(function(r){
        if(r.data&&r.data.session)showSet();
        else done('Code verified','Your 6-digit code is verified. Open the password reset link in your email to finish setting a new password.');
      });
      done('Code verified','Your 6-digit code is verified.');
    }).catch(function(){end('Something went wrong. Please try again.')});
};
$('set').onsubmit=function(e){
  e.preventDefault();
  var a=$('p1').value;
  if(a.length<8){msg.textContent='Password needs at least 8 characters.';return}
  if(a!==$('p2').value){msg.textContent='Passwords do not match.';return}
  var end=busy(this,'Saving…');
  db.auth.updateUser({password:a}).then(function(r){
    if(r.error)return end(r.error.message);
    flag(false);
    /* sign out so the student logs in with the new password */
    return db.auth.signOut().then(function(){done('Password changed','You can now sign in with your new password.')});
  }).catch(function(){end('Something went wrong. Please try again.')});
};
