(function(){var b=document.getElementById('backToTop');function sync(){b.classList.toggle('visible',window.scrollY>300)}window.addEventListener('scroll',sync,{passive:true});window.addEventListener('hashchange',function(){requestAnimationFrame(sync)});window.addEventListener('pageshow',sync);b.addEventListener('click',function(){window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})});sync()})();(function(){
// Keep the aircraft menu alphabetical, including future additions.
var home=document.getElementById('home');
function sortAircraft(){var entries=Array.from(home.querySelectorAll('a.tile')).map(function(a){var p=a.nextElementSibling;return {a:a,p:p&&p.matches('p.source')?p:null}});entries.sort(function(x,y){return x.a.textContent.trim().localeCompare(y.a.textContent.trim(),'en',{numeric:true,sensitivity:'base'})});entries.forEach(function(entry){home.appendChild(entry.a);if(entry.p)home.appendChild(entry.p)});}
sortAircraft();

document.getElementById('refreshPage').addEventListener('click',function(){var url=new URL(window.location.href);url.searchParams.set('refresh',Date.now().toString());window.location.replace(url.href)});
})();
