export function initializeScene(root: HTMLElement, signal: AbortSignal) {
  const canvas = root.querySelector<HTMLCanvasElement>('[data-scene-canvas]');
  const context = canvas?.getContext('2d');
  if (!canvas || !context) return () => {};
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const modes = [
    {name:'PanganWatch',slug:'panganwatch',caption:'From public sources to tested, traceable data.'},
    {name:'NusaLens',slug:'nusalens',caption:'From a question to an answer with inspectable evidence.'},
    {name:'FulfillIQ',slug:'fulfilliq',caption:'From order records to independently reconciled metrics.'},
  ];
  let mode = 0, width = 0, height = 0, frame = 0, time = 0, previous = 0;
  let paused = motion.matches, visible = true, pointer = 0;
  const pause = root.querySelector<HTMLButtonElement>('[data-scene-pause]')!;
  const controls = [...root.querySelectorAll<HTMLButtonElement>('[data-scene-mode]')];
  const syncPause = () => { pause.setAttribute('aria-pressed', String(paused)); pause.textContent = paused ? 'Play motion' : 'Pause motion'; pause.setAttribute('aria-label', paused ? 'Play visualization' : 'Pause visualization'); root.dataset.motion = paused ? 'paused' : 'playing'; };
  function draw() {
    if (!canvas || !context) return;
    context.clearRect(0,0,width,height);
    const dark = document.documentElement.classList.contains('dark');
    const accent = dark ? '204,232,57' : '65,93,0';
    const neutral = dark ? '126,149,171' : '87,110,132';
    const angle = -.34 + Math.sin(time * .12) * .08 + pointer * .12;
    const points: {x:number;y:number;r:number;bright:boolean;depth:number}[] = [];
    for (let z=0;z<30;z++) for(let x=0;x<43;x++) {
      const u=(x-21)/21, v=(z-14.5)/14.5;
      let y = Math.sin(u*3 + time*.55)*.2 + Math.cos(v*3-time*.35)*.13;
      if(mode===1) y = Math.cos(Math.sqrt(u*u+v*v)*6-time*.8)*.25;
      if(mode===2) y = Math.sin(u*4+v*2+time*.45)*.13 + u*.22;
      const px=u*Math.cos(angle)-v*Math.sin(angle), pz=u*Math.sin(angle)+v*Math.cos(angle);
      const scale=1/(1+pz*.2);
      points.push({x:width*.5+px*width*.43*scale,y:height*.57+(pz*.28-y)*height*.53*scale,r:scale,bright:mode===0?(x+z)%8===0:mode===1?Math.abs(y)>.2:(z%6===0),depth:pz});
    }
    points.sort((a,b)=>b.depth-a.depth);
    for(const p of points){context.fillStyle=`rgba(${p.bright?accent:neutral},${p.bright?.85:.3})`;context.beginPath();context.arc(p.x,p.y,p.r,0,Math.PI*2);context.fill();}
    root.dataset.rendered = 'true';
    pause.hidden = false;
    root.querySelector<HTMLElement>('.scene-tabs')!.hidden = false;
  }
  function tick(stamp:number) {
    frame = 0;
    if (signal.aborted || paused || !visible || document.hidden) return;
    if (stamp-previous>32) { time += Math.min((stamp-previous)/1000,.05); previous=stamp; draw(); }
    frame=requestAnimationFrame(tick);
  }
  const start = () => { if(!frame && !paused && visible && !document.hidden && !signal.aborted) {previous=performance.now();frame=requestAnimationFrame(tick);} };
  const stop = () => {cancelAnimationFrame(frame);frame=0;};
  const resize = new ResizeObserver(entries=>{
    const box=entries[0].contentRect;
    width=box.width; height=box.height;
    const ratio=Math.min(devicePixelRatio,2);
    canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);context.setTransform(ratio,0,0,ratio,0,0);draw();
  });
  resize.observe(canvas);
  const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible) start();else stop();});observer.observe(root);
  controls.forEach(button=>button.addEventListener('click',()=>{
    mode=Number(button.dataset.sceneMode);root.dataset.mode=String(mode);
    controls.forEach(control=>control.setAttribute('aria-pressed',String(control===button)));
    root.querySelector('[data-scene-name]')!.textContent=modes[mode].name;
    root.querySelector('[data-scene-caption]')!.textContent=modes[mode].caption;
    const link=root.querySelector<HTMLAnchorElement>('[data-scene-link]')!;
    link.href='/projects/'+modes[mode].slug;link.setAttribute('aria-label','Explore '+modes[mode].name);draw();
  },{signal}));
  pause.addEventListener('click',()=>{paused=!paused;syncPause();if(paused)stop();else start();},{signal});
  root.addEventListener('pointermove',event=>{pointer=(event.clientX-root.getBoundingClientRect().left)/width-.5;if(paused)draw();},{signal});
  root.addEventListener('pointerleave',()=>{pointer=0;},{signal});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else start();},{signal});
  const theme=new MutationObserver(()=>draw());theme.observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  motion.addEventListener('change',event=>{paused=event.matches;syncPause();if(paused){stop();draw();}else start();},{signal});
  syncPause();start();
  return ()=>{stop();resize.disconnect();observer.disconnect();theme.disconnect();};
}
