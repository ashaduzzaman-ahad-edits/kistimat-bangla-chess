
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const vids=[...document.querySelectorAll('video')];
vids.forEach(v=>{
 v.addEventListener('play',()=>vids.forEach(o=>{if(o!==v)o.pause()}));
 v.addEventListener('click',()=>{if(v.paused)v.play();else v.pause()});
});
const vio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting&&!e.target.paused)e.target.pause()}),{threshold:.25});
vids.forEach(v=>vio.observe(v));
