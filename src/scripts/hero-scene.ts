import { sceneModes as modes } from '../data/scene';

export function initializeScene(root: HTMLElement, signal: AbortSignal) {
  const canvas=root.querySelector<HTMLCanvasElement>('[data-scene-canvas]');
  const ctx=canvas?.getContext('2d');
  if(!canvas||!ctx) return ()=>{};
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const pause=root.querySelector<HTMLButtonElement>('[data-scene-pause]')!;
  const run=root.querySelector<HTMLButtonElement>('[data-scene-run]')!;
  const modeButtons=[...root.querySelectorAll<HTMLButtonElement>('[data-scene-mode]')];
  const stageButtons=[...root.querySelectorAll<HTMLButtonElement>('[data-scene-stage]')];
  const stages=root.querySelector<HTMLOListElement>('[data-scene-stages]')!;
  const status=root.querySelector<HTMLElement>('[data-trace-status]')!;
  type Point={x:number;y:number};
  let width=0,height=0,mode=0,selected=0,frame=0,time=0,previous=0;
  let paused=motion.matches,visible=true,tracing=false,progress=0,ready=false;
  let nodes:Point[]=[],paths:Path2D[]=[],samples:Point[][]=[],field=new Path2D();
  let pointer:Point|null=null;
  let palette={accent:'',line:'',bg:'',ink:''};
  const refreshPalette=()=>{const css=getComputedStyle(root);palette={accent:css.getPropertyValue('--accent').trim(),line:css.getPropertyValue('--line').trim(),bg:css.getPropertyValue('--bg').trim(),ink:css.getPropertyValue('--ink').trim()};};
  const curve=(from:Point,to:Point,t:number):Point=>{
    const u=1-t,half=(to.x-from.x)*.5;
    return {x:u*u*u*from.x+3*u*u*t*(from.x+half)+3*u*t*t*(to.x-half)+t*t*t*to.x,y:u*u*u*from.y+3*u*u*t*from.y+3*u*t*t*to.y+t*t*t*to.y};
  };
  function geometry(){
    nodes=[65,188,315,435].map((x,i)=>({x:x/500*width,y:modes[mode].positions[i]/342*height}));
    paths=nodes.slice(0,-1).map((from,i)=>{const to=nodes[i+1],half=(to.x-from.x)*.5;const path=new Path2D();path.moveTo(from.x,from.y);path.bezierCurveTo(from.x+half,from.y,to.x-half,to.y,to.x,to.y);return path;});
    samples=nodes.slice(0,-1).map((from,i)=>Array.from({length:41},(_,step)=>curve(from,nodes[i+1],step/40)));
    field=new Path2D();for(let x=20;x<width;x+=24)for(let y=90;y<height-30;y+=24){field.moveTo(x+.65,y);field.arc(x,y,.65,0,Math.PI*2);}
    [...stages.children].forEach((element,i)=>{const item=element as HTMLElement;item.style.setProperty('--node-x',nodes[i].x/width*100+'%');item.style.setProperty('--node-y',nodes[i].y/height*100+'%');});
  }
  function syncPause(){pause.setAttribute('aria-pressed',String(paused));pause.textContent=paused?'Play motion':'Pause motion';pause.setAttribute('aria-label',paused?'Play visualization':'Pause visualization');root.dataset.motion=paused?'paused':'playing';}
  function selectStage(index:number,announce=false){
    selected=index;root.dataset.stage=String(index);
    stageButtons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
    root.querySelector('[data-stage-title]')!.textContent=modes[mode].stages[index].name;
    root.querySelector('[data-stage-detail]')!.textContent=modes[mode].stages[index].detail;
    if(announce)status.textContent=modes[mode].stages[index].name+'. '+modes[mode].stages[index].detail;
  }
  function cancelTrace(){tracing=false;progress=0;run.disabled=false;run.querySelector('span')!.textContent='Run a trace';root.dataset.traceState='idle';}
  function finishTrace(){tracing=false;run.disabled=false;run.querySelector('span')!.textContent='Replay trace';root.dataset.traceState='complete';selectStage(3);status.textContent='Trace complete. '+modes[mode].name+': '+modes[mode].stages.map(stage=>stage.name).join(', ')+'.';}
  function packet(from:Point,to:Point,t:number,large=false){
    if(!ctx)return;
    for(let tail=7;tail>=0;tail--){const point=curve(from,to,Math.max(0,t-tail*.012));ctx.globalAlpha=(1-tail/8)*(large?1:.65);ctx.fillStyle=palette.accent;ctx.beginPath();ctx.arc(point.x,point.y,(large?4:2.5)-tail*.22,0,Math.PI*2);ctx.fill();}
    ctx.globalAlpha=1;
    if(large){const point=curve(from,to,t);ctx.fillStyle=palette.ink;ctx.beginPath();ctx.arc(point.x,point.y,1.5,0,Math.PI*2);ctx.fill();}
  }
  function draw(){
    if(!ctx||!canvas||!width)return;
    ctx.clearRect(0,0,width,height);ctx.fillStyle=palette.line;ctx.fill(field);
    paths.forEach((path,index)=>{
      ctx.strokeStyle=palette.line;ctx.lineWidth=7;ctx.globalAlpha=.35;ctx.stroke(path);ctx.globalAlpha=1;
      ctx.strokeStyle=index<selected||tracing?palette.accent:palette.line;ctx.lineWidth=1.3;ctx.stroke(path);
      // Fixed sample ticks make the visual a trace route, rather than a generic wave.
      ctx.fillStyle=palette.line;for(let point=4;point<40;point+=4){const p=samples[index][point];ctx.fillRect(p.x-.7,p.y-3,.8,6);}
      if(!tracing)for(let p=0;p<2;p++)packet(nodes[index],nodes[index+1],(time*.12+p/2+index*.14)%1);
    });
    if(tracing){const segment=Math.min(2,Math.floor(progress*3));packet(nodes[segment],nodes[segment+1],Math.min(1,progress*3-segment),true);}
    if(pointer){let closest:Point|null=null,distance=35*35;for(const path of samples)for(const p of path){const d=(p.x-pointer.x)**2+(p.y-pointer.y)**2;if(d<distance){distance=d;closest=p;}}if(closest){ctx.strokeStyle=palette.accent;ctx.lineWidth=1;ctx.beginPath();ctx.arc(closest.x,closest.y,7,0,Math.PI*2);ctx.stroke();}}
    nodes.forEach((node,i)=>{ctx.strokeStyle=i===selected?palette.accent:palette.line;ctx.lineWidth=1;ctx.beginPath();ctx.arc(node.x,node.y,i===selected?28:24,0,Math.PI*2);ctx.stroke();});
    if(!ready){ready=true;root.dataset.rendered='true';pause.hidden=false;run.hidden=false;root.querySelector<HTMLElement>('.scene-tabs')!.hidden=false;stageButtons.forEach(button=>button.hidden=false);root.querySelectorAll<HTMLElement>('[data-static-stage]').forEach(label=>label.hidden=true);}
  }
  function tick(stamp:number){
    frame=0;if(signal.aborted||paused||!visible||document.hidden)return;
    if(stamp-previous>=1000/30){const delta=Math.min((stamp-previous)/1000,.08);previous=stamp;time+=delta;if(tracing){progress+=delta/2.6;const step=Math.min(3,Math.floor(progress*3));if(step!==selected)selectStage(step);if(progress>=1)finishTrace();}draw();}
    frame=requestAnimationFrame(tick);
  }
  const start=()=>{if(!frame&&!paused&&visible&&!document.hidden&&!signal.aborted){previous=performance.now();frame=requestAnimationFrame(tick);}};
  const stop=()=>{cancelAnimationFrame(frame);frame=0;};
  const resize=new ResizeObserver(entries=>{const box=entries[0].contentRect;width=box.width;height=box.height;const ratio=Math.min(devicePixelRatio,1.5);canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);ctx.setTransform(ratio,0,0,ratio,0,0);geometry();draw();});
  modeButtons.forEach(button=>button.addEventListener('click',()=>{
    cancelTrace();mode=Number(button.dataset.sceneMode);root.dataset.mode=String(mode);
    modeButtons.forEach(control=>control.setAttribute('aria-pressed',String(control===button)));
    root.querySelector('[data-scene-name]')!.textContent=modes[mode].name;root.querySelector('[data-scene-caption]')!.textContent=modes[mode].caption;
    stages.setAttribute('aria-label',modes[mode].name+' implementation flow');stageButtons.forEach((control,index)=>{control.querySelector('[data-stage-name]')!.textContent=modes[mode].stages[index].name;control.setAttribute('aria-label','Inspect '+modes[mode].stages[index].name);});
    const link=root.querySelector<HTMLAnchorElement>('[data-scene-link]')!;link.href='/projects/'+modes[mode].slug;link.setAttribute('aria-label','Explore '+modes[mode].name);
    selectStage(0);status.textContent='';geometry();draw();
  },{signal}));
  stageButtons.forEach((button,index)=>{
    button.addEventListener('click',()=>{cancelTrace();selectStage(index,true);draw();},{signal});
    button.addEventListener('keydown',event=>{let next=index;if(event.key==='ArrowRight')next=(index+1)%4;else if(event.key==='ArrowLeft')next=(index+3)%4;else if(event.key==='Home')next=0;else if(event.key==='End')next=3;else return;event.preventDefault();cancelTrace();selectStage(next,true);stageButtons[next].focus();draw();},{signal});
  });
  run.addEventListener('click',()=>{cancelTrace();selectStage(0);if(motion.matches){finishTrace();draw();return;}tracing=true;run.disabled=true;run.querySelector('span')!.textContent='Tracing…';root.dataset.traceState='running';status.textContent='Following an illustrative '+modes[mode].name+' trace.';paused=false;syncPause();start();},{signal});
  pause.addEventListener('click',()=>{paused=!paused;syncPause();if(paused)stop();else start();},{signal});
  canvas.addEventListener('pointermove',event=>{const box=canvas.getBoundingClientRect();pointer={x:event.clientX-box.left,y:event.clientY-box.top};if(paused)draw();},{signal});
  canvas.addEventListener('pointerleave',()=>{pointer=null;if(paused)draw();},{signal});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else start();},{signal});
  const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)start();else stop();});
  const theme=new MutationObserver(()=>{refreshPalette();draw();});theme.observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  motion.addEventListener('change',event=>{paused=event.matches;if(paused){stop();if(tracing)finishTrace();draw();}else start();syncPause();},{signal});
  refreshPalette();syncPause();selectStage(0);root.dataset.traceState='idle';resize.observe(canvas);observer.observe(canvas);start();
  return ()=>{stop();resize.disconnect();observer.disconnect();theme.disconnect();};
}
