// Weekly auto-release gating (Asia/Dhaka date).
// Episodes carry data-release="YYYY-MM-DD". Before that date an .upcoming
// placeholder (blurred poster + lock badge) is shown with no video element;
// on/after the date JS swaps in the real player automatically.
(function(){
  var todayDhaka;
  try{
    todayDhaka=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Dhaka',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  }catch(e){
    todayDhaka=new Date().toISOString().slice(0,10);
  }
  window.__kistimatTodayDhaka=todayDhaka;
  document.querySelectorAll('.upcoming[data-release]').forEach(function(el){
    if(todayDhaka>=el.dataset.release){
      var v=document.createElement('video');
      v.setAttribute('controlsList','nodownload');
      v.setAttribute('disablePictureInPicture','');
      v.controls=true;
      v.preload='none';
      v.poster=el.dataset.poster;
      v.src=el.dataset.src;
      v.setAttribute('playsinline','');
      v.dataset.release=el.dataset.release;
      el.replaceWith(v);
      var note=document.querySelector('[data-release-note="'+el.dataset.release+'"]');
      if(note)note.remove();
    }
  });
  document.querySelectorAll('[data-series-grid-start]').forEach(function(el){
    if(todayDhaka>=el.dataset.seriesGridStart)el.hidden=false;
  });
  document.querySelectorAll('[data-series-placeholder]').forEach(function(el){
    if(todayDhaka>=el.dataset.seriesPlaceholder)el.remove();
  });
})();

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const vids=[...document.querySelectorAll('video')];
vids.forEach(v=>{
 v.addEventListener('play',()=>vids.forEach(o=>{if(o!==v)o.pause()}));
 v.addEventListener('click',()=>{if(v.paused)v.play();else v.pause()});
});
const vio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting&&!e.target.paused)e.target.pause()}),{threshold:.25});
vids.forEach(v=>vio.observe(v));
