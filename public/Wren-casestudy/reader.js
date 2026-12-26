'use strict';
const byId = id => document.getElementById(id);
const slide = byId('slide'), art = byId('art'), prev = byId('prev'), next = byId('next');
const dialog = byId('detail'), viewport = byId('viewport'), zoomPage = byId('zoomPage');
const chapters = [...document.querySelectorAll('nav a')];
const src = n => '/Wren-casestudy/pages/' + n + '.png?v=hiring1';
let current = 0, scale = 1, start;
const cache = new Map();

function link(item, overlay) {
  const a = document.createElement('a');
  a.href = item.url;
  const external = !item.url.startsWith('#');
  if (external) a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.setAttribute('aria-label', item.label + (external ? ' (opens in new tab)' : ''));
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

// The real slide stays underneath this temporary, non-interactive sheet.
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
let finishTurn = () => {};
reduceMotion.addEventListener('change', () => finishTurn());

function prepareTurn(backwards) {
  finishTurn();
  if (!current || reduceMotion.matches || !art.complete || !art.naturalWidth) return;
  const layer = document.createElement('canvas');
  layer.className = 'page-turn';
  layer.setAttribute('aria-hidden', 'true');
  const snapshot = document.createElement('canvas');
  const width = Math.min(1920, Math.ceil(slide.clientWidth * devicePixelRatio));
  if (!width) return;
  layer.width = snapshot.width = width;
  layer.height = snapshot.height = Math.round(width * 113 / 160);
  const ctx = layer.getContext('2d'), previous = snapshot.getContext('2d');
  if (!ctx || !previous) return;
  previous.imageSmoothingQuality = 'high';
  ctx.imageSmoothingQuality = 'medium';
  previous.drawImage(art, 0, 0, width, layer.height);
  ctx.drawImage(snapshot, 0, 0);
  slide.append(layer);

  let id, firstFrame;
  const done = () => {
    cancelAnimationFrame(id);
    layer.remove();
    if (finishTurn === done) finishTurn = () => {};
  };
  finishTurn = done;
  function draw(time) {
    if (firstFrame === undefined) firstFrame = time;
    const t = Math.min(1, (time - firstFrame) / 720);
    if (t === 1) return done();
    const progress = t * t * (3 - 2 * t);
    ctx.clearRect(0, 0, width, layer.height);
    if (backwards) ctx.drawImage(snapshot, 0, 0);
    paintLeaf(ctx, backwards ? art : snapshot, backwards ? 1 - progress : progress);
    id = requestAnimationFrame(draw);
  }

  // Keep the current sheet visible until the incoming image can be painted.
  return () => art.decode().then(() => {
    if (layer.isConnected) id = requestAnimationFrame(draw);
  }, done);
}

function paintLeaf(ctx, image, progress) {
  const w = ctx.canvas.width, h = ctx.canvas.height;
  const lift = Math.sin(progress * Math.PI);
  const tilt = 0.24 * (1 - progress);
  const x = (1 - progress) * w + tilt * h * (1 - progress);
  const angle = Math.atan(tilt);
  const curl = w * (0.022 + 0.105 * lift);

  // Work perpendicular to the tilted crease. The bottom corner lifts first.
  ctx.save();
  ctx.translate(x, 0);
  ctx.rotate(angle);
  function shade(start, end, stops) {
    const gradient = ctx.createLinearGradient(start, 0, end, 0);
    for (const [offset, color] of stops) gradient.addColorStop(offset, color);
    ctx.fillStyle = gradient;
    ctx.fillRect(start, -h, end - start, h * 3);
  }
  function sheet(back) {
    ctx.save();
    if (back) ctx.scale(-0.78, 1);
    ctx.rotate(-angle);
    ctx.translate(-x, 0);
    if (back) {
      ctx.fillStyle = '#f7f6f0';
      ctx.fillRect(0, 0, w, h);
      ctx.globalAlpha = 0.065;
    }
    ctx.drawImage(image, 0, 0, w, h);
    ctx.restore();
  }

  // Shadow on the exposed page, then the printed face left of the fold.
  ctx.globalAlpha = Math.min(1, lift * 6);
  shade(0, curl * 1.6, [[0,'#0a0c0bb0'],[0.18,'#0a0c0b68'],[0.54,'#0a0c0b22'],[1,'#0a0c0b00']]);
  ctx.globalAlpha = 1;
  ctx.beginPath();
  ctx.rect(-2*w, -h, 2*w, 3*h);
  ctx.clip();
  sheet(false);

  // Reflect the lifted portion. Its free edge throws a narrower shadow
  // over the artwork, while the curved spine catches the light.
  ctx.save();
  ctx.scale(-0.78, 1);
  ctx.rotate(-angle);
  ctx.translate(-x, 0);
  ctx.beginPath();
  ctx.rect(0, 0, w, h);
  ctx.restore();
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.42)';
  ctx.shadowBlur = curl * 0.35;
  ctx.shadowOffsetX = -curl * 0.09;
  ctx.fillStyle = '#e9e8e4';
  ctx.fill();
  ctx.restore();
  ctx.clip();
  sheet(true);
  shade(-curl*2.6, 0, [[0,'#29292300'],[0.42,'#29292312'],[0.72,'#ffffff66'],
    [0.84,'#ffffffdb'],[0.94,'#77756e44'],[1,'#1919128c']]);
  ctx.restore();
}

const mainCount = 15;
const mainChapters = chapters.map(a => [Number(a.hash.slice(1)), a.textContent]);
const supportingChapters = [
  [1, 'Main presentation'], [16, 'Background'], [18, 'Research notes'],
  [22, 'Wireframes'], [28, 'Style guide and gallery']
];

function render() {
  const hash = Number(location.hash.slice(1));
  const n = Number.isInteger(hash) && hash >= 1 && hash <= pages.length ? hash : 1;
  if (n === current) return;
  if (dialog.open) dialog.close();
  const page = pages[n - 1];
  const supporting = n > mainCount;
  const label = supporting ? 'Supporting slide' : 'Page';
  const total = supporting ? pages.length - mainCount : mainCount;
  const number = (supporting ? 'A' : '') + String(supporting ? n - mainCount : n).padStart(2, '0');
  const title = label + ' ' + number + ' of ' + total + ' · ' + page.title;
  const turn = prepareTurn(n < current);
  current = n;
  document.title = page.title + ' · Wren Kitchens · Hammed Shotola';
  byId('section').textContent = label + ' ';
  byId('number').textContent = number;
  byId('total').textContent = '/ ' + total;
  byId('status').textContent = title;
  const focused = document.activeElement;
  prev.disabled = n === 1;
  next.disabled = n === pages.length;
  if (focused === prev && prev.disabled) next.focus({preventScroll:true});
  if (focused === next && next.disabled) prev.focus({preventScroll:true});
  const menu = supporting ? supportingChapters : mainChapters;
  menu.forEach(([target, text], index) => {
    chapters[index].href = '#' + target;
    chapters[index].textContent = text;
  });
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
  turn?.();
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
  finishTurn();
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
