/* Connects StudyHub to your Supabase project.
   The publishable key is meant to be public. NEVER put a secret key (sb_secret_...) in any of these files. */
(function(){
  var URL='https://dndkvclsvkdegmnhholt.supabase.co';
  var KEY='sb_publishable_lpDTU3SNAU008kkma8mXzg_z4yX5gEe';
  /* db stays empty if the Supabase library could not load (for example, no internet) */
  if(window.supabase)window.db=window.supabase.createClient(URL,KEY);
})();

/* Notifications, study timer and search live next to this file (js/core/) */
var SH_CORE=(document.currentScript&&document.currentScript.src||'').replace(/[^\/]*$/,'');
/* Notifications and study timer: load after the page has set itself up */
document.addEventListener('DOMContentLoaded',function(){
  if(!document.getElementById('nList'))return;
  ['notify.js','study.js','search.js'].forEach(function(file){
    var s=document.createElement('script');s.src=SH_CORE+file;document.body.appendChild(s);
  });
});