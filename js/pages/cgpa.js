/* Cgpa page */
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

  var G={A:5,B:4,C:3,D:2,E:1,F:0},data;
  function row(){return{code:'',units:'',grade:''}}
  data=[[row(),row(),row()]];var ready=false;
  function esc(v){return String(v).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')}
  function total(list){var p=0,u=0;list.forEach(function(r){var n=+r.units;if(n>0&&r.grade in G){p+=n*G[r.grade];u+=n}});return{u:u,g:u?(p/u).toFixed(2):'—'}}
  function sums(){
    var all=total([].concat.apply([],data));
    $('cg').textContent=all.g;$('un').textContent=all.u;
    /* common Nigerian class bands: confirm against your university handbook */
    $('cls').textContent=!all.u?'Add your courses below':all.g>=4.5?'First Class range':all.g>=3.5?'Second Class Upper range':all.g>=2.4?'Second Class Lower range':all.g>=1.5?'Third Class range':'Below Third Class range';
    data.forEach(function(s,i){$('gpa'+i).textContent='GPA '+total(s).g});
    if(ready)SH.saveCgpa(data,all.u?+all.g:null);
  }
  function draw(){
    $('sems').innerHTML=data.map(function(s,i){
      return '<section class="panel" data-s="'+i+'"><h2><span class="hl">'+'<span class="material-symbols-rounded ic" aria-hidden="true">menu_book</span>'+'Semester '+(i+1)+'</span><span id="gpa'+i+'"></span></h2><div class="well"><div class="line head"><span>Course</span><span>Units</span><span>Grade</span><span></span></div>'+
      s.map(function(r,j){return '<div class="line" data-r="'+j+'"><input class="in" data-k="code" placeholder="MTH 101" aria-label="Course code" value="'+esc(r.code)+'"><input class="in" data-k="units" type="number" min="1" max="12" aria-label="Units" value="'+esc(r.units)+'"><select data-k="grade" aria-label="Grade"><option value="">–</option>'+Object.keys(G).map(function(g){return '<option'+(g===r.grade?' selected':'')+'>'+g+'</option>'}).join('')+'</select><button type="button" class="x" aria-label="Remove course" style="display:inline-flex;align-items:center;justify-content:center"><span class="material-symbols-rounded ic" aria-hidden="true">close</span></button></div>'}).join('')+
      '<button type="button" class="link more">+ Add course</button>'+(data.length>1?' <button type="button" class="link drop">Remove semester</button>':'')+'</div></section>'}).join('');
    if(window.sbDropdowns)sbDropdowns($('sems'));
    sums();
  }
  $('sems').oninput=function(e){var k=e.target.dataset.k;if(!k)return;data[e.target.closest('[data-s]').dataset.s][e.target.closest('[data-r]').dataset.r][k]=e.target.value;sums()};
  $('sems').onclick=function(e){var b=e.target.closest('button');if(!b)return;e.stopPropagation();var i=+b.closest('[data-s]').dataset.s;
    if(b.classList.contains('drop')){sbConfirm({title:'Remove this semester?',text:'All courses and grades in this semester will be deleted from your CGPA calculation.',ok:'Remove semester',danger:true,icon:'trash'}).then(function(y){if(y){data.splice(i,1);draw()}});return}
    if(b.classList.contains('more'))data[i].push(row());else data[i].splice(+b.closest('[data-r]').dataset.r,1);draw()};
  $('add-sem').onclick=function(){data.push([row(),row(),row()]);draw()};
  SH.ready.then(function(d){if(d.cgpaRows&&d.cgpaRows.length)data=d.cgpaRows;draw();ready=true});
})();
