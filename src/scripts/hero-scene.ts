export function initializeScene(root: HTMLElement, signal: AbortSignal) {
  const canvas = root.querySelector<HTMLCanvasElement>('[data-scene-canvas]');
  const context = canvas?.getContext('2d');
  if (!canvas || !context) return () => {};
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const modes = [
    {name:'PanganWatch',slug:'panganwatch',caption:'From public sources to tested, traceable data.',stages:['Sources','Raw records','Quality gates','Data marts']},
    {name:'NusaLens',slug:'nusalens',caption:'From a question to an answer with inspectable evidence.',stages:['Question','Retrieval','Evidence gate','Answer']},
    {name:'FulfillIQ',slug:'fulfilliq',caption:'From order records to independently reconciled metrics.',stages:['Orders','Order model','Reconciliation','Metrics']},
  ];
  let mode = 0, width = 0, height = 0, frame = 0, time = 0, previous = 0;
  let paused = motion.matches, visible = true, pointer = 0;
  const pause = root.querySelector<HTMLButtonElement>('[data-scene-pause]')!;
  const controls = [...root.querySelectorAll<HTMLButtonElement>('[data-scene-mode]')];
  const syncPause = () => { pause.setAttribute('aria-pressed', String(paused)); pause.textContent = paused ? 'Play motion' : 'Pause motion'; pause.setAttribute('aria-label', paused ? 'Play visualization' : 'Pause visualization'); root.dataset.motion = paused ? 'paused' : 'playing'; };
  function draw() {
    if (!canvas || !context) return;
    context.clearRect(0,0,width,height);
    const styles=getComputedStyle(root);
    const accent=styles.getPropertyValue('--accent').trim();
    const line=styles.getPropertyValue('--line').trim();
    const bg=styles.getPropertyValue('--bg').trim();
    const ink=styles.getPropertyValue('--ink').trim();
    const positions=mode===1?[145,220,135,210]:mode===2?[210,135,205,135]:[205,125,205,125];
    const nodes=[65,188,315,435].map((x,index)=>({x:x/500*width,y:(positions[index]+Math.sin(time*.7+index)*5+pointer*index*3)/342*height}));
    const curve=(from:typeof nodes[0],to:typeof nodes[0],t:number)=>{
      const u=1-t,half=(to.x-from.x)*.5;
      return {x:u*u*u*from.x+3*u*u*t*(from.x+half)+3*u*t*t*(to.x-half)+t*t*t*to.x,y:u*u*u*from.y+3*u*u*t*from.y+3*u*t*t*to.y+t*t*t*to.y};
    };
    // A quiet coordinate field supports the route; it does not imply measured data.
    context.fillStyle=line;
    for(let x=20;x<width;x+=24)for(let y=105/342*height;y<height-55;y+=24){context.beginPath();context.arc(x,y,.7,0,Math.PI*2);context.fill();}
    nodes.slice(0,-1).forEach((from,index)=>{
      const to=nodes[index+1],half=(to.x-from.x)*.5;
      for(let offset=-2;offset<=2;offset++){
        context.strokeStyle=offset===0?accent:line;context.lineWidth=offset===0?1.3:.6;
        context.beginPath();context.moveTo(from.x,from.y+offset*4);context.bezierCurveTo(from.x+half,from.y+offset*4,to.x-half,to.y+offset*4,to.x,to.y+offset*4);context.stroke();
      }
      for(let packet=0;packet<3;packet++){
        const t=(time*.16+packet/3+index*.12)%1;
        for(let trail=0;trail<6;trail++){
          const p=curve(from,to,Math.max(0,t-trail*.009));
          context.globalAlpha=(1-trail/6)*.9;context.fillStyle=accent;context.beginPath();context.arc(p.x,p.y,2.2-trail*.2,0,Math.PI*2);context.fill();
        }
        context.globalAlpha=1;
      }
    });
    nodes.forEach((node,index)=>{
      context.fillStyle=bg;context.strokeStyle=line;context.lineWidth=1.2;context.beginPath();context.arc(node.x,node.y,15,0,Math.PI*2);context.fill();context.stroke();
      context.strokeStyle=index===3?accent:ink;context.lineWidth=1.5;context.beginPath();
      if(index===3){context.moveTo(node.x-5,node.y);context.lineTo(node.x-1,node.y+4);context.lineTo(node.x+6,node.y-4);}
      else{context.moveTo(node.x-4,node.y-4);context.lineTo(node.x+4,node.y-4);context.lineTo(node.x+4,node.y+4);context.lineTo(node.x-4,node.y+4);context.closePath();}
      context.stroke();
    });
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
    const stages=root.querySelector<HTMLOListElement>('[data-scene-stages]')!;
    stages.setAttribute('aria-label',modes[mode].name+' implementation flow');
    [...stages.children].forEach((stage,index)=>{stage.textContent=modes[mode].stages[index];});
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
