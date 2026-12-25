'use strict';
const byId = id => document.getElementById(id);
const slide = byId('slide'), art = byId('art'), prev = byId('prev'), next = byId('next');
const dialog = byId('detail'), viewport = byId('viewport'), zoomPage = byId('zoomPage');
const chapters = [...document.querySelectorAll('nav a')];
const src = n => '/Wren-casestudy/pages/' + n + '.png';
let current = 0, scale = 1, start;
const cache = new Map();

function link(item, overlay) {
  const a = document.createElement('a');
  a.href = item.url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.setAttribute('aria-label', item.label + ' (opens in new tab)');
  if (!overlay) a.textContent = item.label;
  else {
    a.className = 'hotspot';
    a.title = item.label;
    Object.assign(a.style, {
      left: item.x/12.8 + '%', top: item.y/9.04 + '%',
      width: item.w/12.8 + '%', height: item.h/9.04 + '%'
    });
  }
  return a;
}

function render() {
  const hash = Number(location.hash.slice(1));
  const n = Number.isInteger(hash) && hash >= 1 && hash <= pages.length ? hash : 1;
  if (n === current) return;
  if (dialog.open) dialog.close();
  const page = pages[n - 1];
  const title = 'Page ' + n + ' of ' + pages.length + ' · ' + page.title;
  current = n;
  document.title = page.title + ' · Wren Kitchens · Hammed Shotola';
  byId('number').textContent = String(n).padStart(2,'0');
  byId('status').textContent = title;
  const focused = document.activeElement;
  prev.disabled = n === 1;
  next.disabled = n === pages.length;
  if (focused === prev && prev.disabled) next.focus({preventScroll:true});
  if (focused === next && next.disabled) prev.focus({preventScroll:true});
  const selected = chapters.filter(a => Number(a.hash.slice(1)) <= n).pop();
  for (const a of chapters) {
    if (a === selected) a.setAttribute('aria-current','step');
    else a.removeAttribute('aria-current');
  }
  art.alt = title;
  art.src = src(n);
  byId('links').replaceChildren(...page.links.map(i=>link(i,true)));
  byId('copy').replaceChildren(...page.texts.map((s,i)=>{
    const t = document.createElement(i ? 'p' : 'h2');
    t.textContent = s;
    return t;
  }), ...page.links.map(i=>link(i,false)));
  slide.classList.remove('turn');
  void slide.offsetWidth;
  slide.classList.add('turn');
  window.scrollTo(0,0);
  for (const key of cache.keys()) if (Math.abs(key - n) > 1) cache.delete(key);
  for (const k of [n+1,n-1]) {
    if (k < 1 || k > pages.length || cache.has(k)) continue;
    const image = new Image();
    image.fetchPriority = 'low';
    image.src = src(k);
    cache.set(k,image);
  }
}

function go(n) {
  if(n >= 1 && n <= pages.length && n !== current) location.hash=String(n);
}
prev.onclick=()=>go(current-1);
next.onclick=()=>go(current+1);
window.addEventListener('hashchange',render);
slide.addEventListener('touchstart',e=>{
  start=e.touches.length===1 ? e.touches[0] : null;
},{passive:true});
slide.addEventListener('touchcancel',()=>{start=null});
slide.addEventListener('touchend',e=>{
  if(!start || e.touches.length || window.visualViewport?.scale > 1.05) return;
  const dx=e.changedTouches[0].clientX-start.clientX;
  const dy=e.changedTouches[0].clientY-start.clientY;
  start=null;
  if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.5) go(current+(dx<0?1:-1));
},{passive:true});

function resizeZoom(newScale) {
  const x = (viewport.scrollLeft+viewport.clientWidth/2)/viewport.scrollWidth;
  const y = (viewport.scrollTop+viewport.clientHeight/2)/viewport.scrollHeight;
  scale = Math.min(5,Math.max(1,newScale));
  zoomPage.style.width = Math.round(art.clientWidth * scale) + 'px';
  byId('level').textContent = Math.round(scale*100)+'%';
  byId('smaller').disabled=scale<=1;
  byId('larger').disabled=scale>=5;
  viewport.scrollLeft = x*viewport.scrollWidth-viewport.clientWidth/2;
  viewport.scrollTop = y*viewport.scrollHeight-viewport.clientHeight/2;
}
function zoom() {
  const image = art.cloneNode(false);
  image.removeAttribute('id');
  zoomPage.replaceChildren(image,...pages[current-1].links.map(i=>link(i,true)));
  dialog.showModal();
  resizeZoom(Math.max(1.5,Math.ceil(1920/art.clientWidth)/2));
  viewport.scrollTo(0,0);
  byId('close').focus();
}
byId('zoom').onclick=zoom;
byId('close').onclick=()=>dialog.close();
byId('smaller').onclick=()=>resizeZoom(scale-.5);
byId('larger').onclick=()=>resizeZoom(scale+.5);
const expand = byId('expand');
if(!document.fullscreenEnabled) expand.remove();
async function fullscreen() {
  if (!document.fullscreenEnabled) return;
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch { expand.remove(); }
}
expand.onclick=fullscreen;
document.addEventListener('fullscreenchange',()=>{
  expand.setAttribute('aria-label',document.fullscreenElement?'Exit full screen':'Full screen');
  expand.title=expand.getAttribute('aria-label')+' (F)';
});
document.addEventListener('keydown',e=>{
  if (e.altKey || e.ctrlKey || e.metaKey || dialog.open) return;
  const actions = {ArrowRight:()=>go(current+1),ArrowLeft:()=>go(current-1),
    Home:()=>go(1),End:()=>go(pages.length),z:zoom,f:fullscreen};
  if (Object.hasOwn(actions,e.key)) {e.preventDefault(); actions[e.key]();}
});
render();
