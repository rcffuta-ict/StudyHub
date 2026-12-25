/* Dedicated Admin Portal Login */
(function(){
  var $=function(i){return document.getElementById(i)};
  var form=$('alForm'),emailEl=$('alEmail'),pwEl=$('alPassword'),
      msgEl=$('alMsg'),btnEl=$('alSubmit'),toggleBtn=$('alTogglePw');

  function showError(text){
    msgEl.textContent=text;
    msgEl.hidden=!text;
  }
  function setBusy(busy){
    btnEl.disabled=busy;
    var span=btnEl.querySelector('span');
    if(span)span.textContent=busy?'Verifying access…':'Sign in to Admin Dashboard';
  }

  toggleBtn.onclick=function(){
    var show=pwEl.type==='password';
    pwEl.type=show?'text':'password';
    toggleBtn.setAttribute('aria-pressed',show?'true':'false');
    toggleBtn.setAttribute('aria-label',show?'Hide password':'Show password');
  };

  function checkAdminRole(user){
    var uid=user.id,email=(user.email||'').trim().toLowerCase();
    return db.from('user_roles')
      .select('role,name,email,user_id')
      .eq('user_id',uid)
      .maybeSingle()
      .then(function(r){
        if(r.error){
          console.error('[AdminLogin] user_roles lookup error:',r.error);
          throw new Error(r.error.message||'Could not verify admin role.');
        }
        if(r.data)return r.data;
        if(!email)return null;
        return db.from('user_roles')
          .select('role,name,email,user_id')
          .ilike('email',email)
          .maybeSingle()
          .then(function(r2){
            if(r2.error){
              console.error('[AdminLogin] user_roles email lookup error:',r2.error);
              throw new Error(r2.error.message||'Could not verify admin role.');
            }
            return r2.data||null;
          });
      })
      .then(function(row){
        if(!row||['super_admin','tutor'].indexOf(row.role)<0){
          return null;
        }
        return row;
      });
  }

  /* If already signed in as an admin, go straight to admin.html */
  if(window.db){
    db.auth.getSession().then(function(res){
      var sess=res&&res.data&&res.data.session;
      if(!sess)return;
      checkAdminRole(sess.user).then(function(roleRow){
        if(roleRow)location.replace('admin.html');
      }).catch(function(err){
        console.error('[AdminLogin] session check error:',err);
      });
    });
  }

  form.onsubmit=function(e){
    e.preventDefault();
    showError('');
    if(!window.db){
      return showError('Could not connect to Supabase. Check your internet and reload.');
    }
    var email=emailEl.value.trim(),pw=pwEl.value;
    if(!email||!pw){
      return showError('Please enter both your email address and password.');
    }
    setBusy(true);
    db.auth.signInWithPassword({email:email,password:pw}).then(function(res){
      if(res.error){
        console.error('[AdminLogin] signInWithPassword error:',res.error);
        throw new Error(res.error.message||'Invalid email or password.');
      }
      var user=res.data&&res.data.user;
      if(!user)throw new Error('Sign in succeeded but no user session was returned.');
      return checkAdminRole(user).then(function(roleRow){
        if(!roleRow){
          return db.auth.signOut().then(function(){
            throw new Error('This account does not have admin access.');
          });
        }
        location.replace('admin.html');
      });
    }).catch(function(err){
      setBusy(false);
      showError((err&&err.message)||'Could not sign in. Please try again.');
    });
  };
})();
