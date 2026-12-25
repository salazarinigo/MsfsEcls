(function(){
var forms=Array.from(document.querySelectorAll('form'));
function registerReset(buttonId,message,ids){document.getElementById(buttonId).addEventListener('click',function(){if(confirm(message)){ids.forEach(function(id){var f=document.getElementById(id);f.reset();update(f)})}});}

// Shared parent/child checklist behavior.
function checklistGroups(f){
 var groups=[],parent=null;
 Array.from(f.querySelectorAll('label.item')).forEach(function(label){
  var c=label.querySelector('input[type=checkbox]');
  if(!c)return;
  if(label.matches('.sub,.md11-child,[data-check-child]')){
   if(parent){var g=groups[groups.length-1];if(!g||g.parent!==parent){g={parent:parent,children:[]};groups.push(g)}g.children.push(c)}
  }else{parent=c}
 });
 return groups;
}
function syncChecklistGroups(f,changed){
 checklistGroups(f).forEach(function(g){
  if(changed===g.parent){g.children.forEach(function(c){c.checked=g.parent.checked})}
  g.parent.checked=g.children.every(function(c){return c.checked});
 });
}
function update(f){syncChecklistGroups(f);var i=f.id.slice(4),a=Array.from(f.querySelectorAll('input[type=checkbox]')),n=a.filter(function(c){return c.checked}).length,p=a.length-n,complete=p===0;
document.getElementById('count'+i).textContent=complete?'✓ COMPLETE':p+' pending ›';
document.getElementById('status'+i).textContent=n+'/'+a.length+' completed · '+p+' pending';
document.getElementById('fill'+i).style.width=(100*n/a.length)+'%';
document.getElementById('tile'+i).classList.toggle('complete',complete);
f.querySelector('.done').classList.toggle('visible',complete);
a.forEach(function(c){c.closest('label').classList.toggle('checked',c.checked);try{localStorage.setItem(storageKey(c),c.checked?'1':'0')}catch(e){}});
}
forms.forEach(function(f){f.querySelectorAll('input[type=checkbox]').forEach(function(c){try{c.checked=localStorage.getItem(storageKey(c))==='1'}catch(e){}});
f.addEventListener('change',function(e){syncChecklistGroups(f,e.target);update(f)});
f.addEventListener('reset',function(){setTimeout(function(){update(f)},0)});
update(f);
});
registerReset("allFs2a320","Reset all FS2Crew checklists?",["form230","form231","form232","form233","form234","form235","form236","form237","form238","form239","form240","form241","form242","form243","form244","form245","form246","form247","form248","form249","form250"]);registerReset("all","Reset all A320 checklists?",["form0","form1","form2","form3","form4","form5","form6","form7","form8","form9","form10"]);
registerReset("allComanche","Reset all Comanche checklists?",["form11","form12","form13","form14","form15","form16","form17","form18"]);
registerReset("allCrj","Reset all CRJ checklists?",["form19","form20","form21","form22","form23","form24","form25","form26","form27","form28","form29","form30","form31"]);
registerReset("allA340","Reset all A340 checklists?",["form32","form33","form34","form35","form36","form37","form38","form39","form40","form41"]);
document.querySelectorAll('.na340').forEach(function(b){b.addEventListener('click',function(){var c=document.getElementById(b.dataset.check);c.checked=true;update(c.form)})});
registerReset("allAtr","Reset all ATR 72 checklists?",["form42","form43","form44","form45","form46","form47","form48","form49","form50","form51","form52","form53","form54"]);
registerReset("allC172","Reset all C172 checklists?",["form55","form56","form57","form58","form59","form60","form61","form62","form63","form64","form65","form66","form67","form68","form69","form70","form71","form72","form73"]);
registerReset("allb747","Reset all Boeing 747-8 checklists?",["form74","form75","form76","form77","form78","form79","form80","form81","form82"]);
registerReset("allb787","Reset all Boeing 787-10 checklists?",["form83","form84","form85","form86","form87","form88","form89","form90","form91","form92"]);
registerReset("allCj4","Reset all CJ4 checklists?",["form93","form94","form95","form96","form97","form98","form99","form100","form101","form102","form103","form104","form105","form106"]);
registerReset("allSf50","Reset all SF50 checklists?",["form107","form108","form109","form110","form111","form112","form113","form114","form115","form116","form117"]);
registerReset("allConcDc","Reset all Concorde (DC Designs) checklists?",["form118","form119","form120","form121","form122","form123","form124","form125","form126","form127","form128","form129","form130","form131","form132","form133"]);
registerReset("allConcFs","Reset all Concorde (FSLabs) checklists?",["form134","form135","form136","form137","form138","form139","form140","form141","form142","form143","form144","form145","form146","form147","form148","form149","form150"]);
registerReset("allA380","Reset all A380 checklists?",["form151","form152","form153","form154","form155","form156","form157","form158","form159"]);
registerReset("allEjet","Reset all E-Jet checklists?",["form160","form161","form162","form163","form164","form165","form166","form167","form168","form169"]);
registerReset("allA350","Reset all A350 checklists?",["form170","form171","form172","form173","form174","form175","form176","form177"]);
registerReset("allB737","Reset all B737 checklists?",["form178","form179","form180","form181","form182","form183","form184","form185","form186","form187"]);
registerReset("allB777","Reset all B777 checklists?",["form188","form189","form190","form191","form192","form193","form194","form195","form196","form197"]);
registerReset("allA220","Reset all A220 checklists?",["form198","form199","form200","form201","form202","form203","form204","form205","form206","form207","form208","form209","form210","form211","form212","form213"]);
registerReset("allMD11","Reset all MD-11 checklists?",["form214","form215","form216","form217","form218","form219","form220","form221","form222","form223","form224","form225","form226","form227","form228","form229"]);
window.addEventListener('hashchange',function(){forms.forEach(update);window.scrollTo(0,0)});
})();