// AGCC V44 — Book to Trophy to Curtain cinematic opening.
const ASSET = new URL('./assets/agcc-trophy-v44.png', import.meta.url).href;
export function playWelcomeOpening44(active, onComplete){
  const root=active.root, canvas=document.createElement('canvas'), ctx=canvas.getContext('2d');
  canvas.width=1920; canvas.height=1080;
  canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;z-index:20;background:#050611';
  root.append(canvas);
  const W=1920,H=1080, start=performance.now();
  const trophy=new Image(); trophy.src=ASSET;
  let raf=0,done=false;
  const particles=Array.from({length:420},(_,i)=>({x:Math.random()*W,y:Math.random()*H,r:1+Math.random()*3,v:.25+Math.random()*1.2,p:Math.random()*6.28}));
  const ease=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
  function glow(x,y,r,color,alpha=1){let g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color.replace(')',`,${alpha})`).replace('rgb','rgba'));g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()}
  function text(txt,y,size,alpha=1){ctx.save();ctx.globalAlpha=alpha;ctx.textAlign='center';ctx.font=`900 ${size}px Georgia,serif`;ctx.shadowColor='#ffc95b';ctx.shadowBlur=28;ctx.fillStyle='#ffe6a0';ctx.fillText(txt,W/2,y);ctx.restore()}
  function book(t){
    const open=ease((t-1.15)/2.0), rise=ease((t-1.0)/1.6);
    ctx.save();ctx.translate(W/2,690+80*(1-rise));ctx.scale(1,0.78);
    // floating gold page aura
    glow(0,-30,430,'rgb(255,190,65)',.42*open);
    // book covers, spine and perspective pages
    ctx.shadowColor='#f6b83c';ctx.shadowBlur=45;
    ctx.fillStyle='#31120c';ctx.strokeStyle='#e5ad43';ctx.lineWidth=13;
    ctx.beginPath();ctx.moveTo(-390,0);ctx.lineTo(-28,-110);ctx.lineTo(-28,150);ctx.lineTo(-390,245);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.moveTo(28,-110);ctx.lineTo(390,0);ctx.lineTo(390,245);ctx.lineTo(28,150);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.shadowBlur=0;ctx.fillStyle='#f8e4b0';ctx.strokeStyle='#b77a2a';ctx.lineWidth=5;
    ctx.beginPath();ctx.moveTo(-350,-8);ctx.lineTo(-24,-98);ctx.lineTo(-24,118);ctx.lineTo(-350,205);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.moveTo(24,-98);ctx.lineTo(350,-8);ctx.lineTo(350,205);ctx.lineTo(24,118);ctx.closePath();ctx.fill();ctx.stroke();
    // page lines
    ctx.strokeStyle='rgba(143,83,29,.28)';ctx.lineWidth=2;
    for(let i=0;i<7;i++){let y=-45+i*22;ctx.beginPath();ctx.moveTo(-315,y);ctx.lineTo(-55,y-76);ctx.moveTo(55,y-76);ctx.lineTo(315,y);ctx.stroke()}
    ctx.restore();
    if(open>.7)text('AGCC 2027',540,82,ease((open-.7)/.3));
    return open;
  }
  function frame(now){if(active.dead||done)return;let t=(now-start)/1000;ctx.clearRect(0,0,W,H);
    let bg=ctx.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#08091d');bg.addColorStop(.5,'#17102b');bg.addColorStop(1,'#03040b');ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
    // stadium horizon and soft spotlights
    for(let i=0;i<9;i++){let x=110+i*212;glow(x,180,230,'rgb(70,104,255)',.14);ctx.fillStyle='rgba(185,205,255,.7)';ctx.fillRect(x-3,80,6,20)}
    ctx.fillStyle='rgba(255,255,255,.08)';ctx.fillRect(0,855,W,3);
    particles.forEach((p,i)=>{p.y-=p.v;if(p.y<0)p.y=H;ctx.globalAlpha=.2+.5*(.5+.5*Math.sin(t*2+p.p));ctx.fillStyle=i%4?'#f5c96b':'#b99aff';ctx.beginPath();ctx.arc(p.x+Math.sin(t+p.p)*12,p.y,p.r,0,Math.PI*2);ctx.fill()});ctx.globalAlpha=1;
    if(t<5.6){book(t);}
    // trophy rises from the open book: exact photo silhouette, gold-lit, no substitute model.
    if(t>=3.25){let q=ease((t-3.25)/2.65), scale=.08+.66*q, y=900-500*q;
      glow(W/2,y+160,420,'rgb(255,177,44)',.55*q);
      if(trophy.complete){ctx.save();ctx.globalAlpha=Math.min(1,q*1.6);ctx.translate(W/2,y);ctx.scale(scale,scale);ctx.shadowColor='#ffd25d';ctx.shadowBlur=38;ctx.drawImage(trophy,-trophy.width/2,-trophy.height/2);ctx.restore();}
      if(t>4.2){for(let i=0;i<95;i++){let a=i*2.399+t*1.2,r=100+((i*37+t*70)%350);let x=W/2+Math.cos(a)*r,y2=y+Math.sin(a)*r*.6;ctx.fillStyle=`rgba(255,205,92,${.25+.55*Math.random()})`;ctx.fillRect(x,y2,3,3)}}
    }
    // Grand velvet curtains sweep away after trophy reveal.
    if(t>7.0){let p=ease((t-7)/2.25),left=-W*.02-p*W*.49,right=W*1.02+p*W*.49;
      const curtain=(x,flip)=>{ctx.save();ctx.translate(x,0);ctx.scale(flip,1);let g=ctx.createLinearGradient(-260,0,260,0);g.addColorStop(0,'#26040d');g.addColorStop(.45,'#8c1022');g.addColorStop(.7,'#3a0611');g.addColorStop(1,'#15030a');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(160,120,220,300,130,540);ctx.bezierCurveTo(210,760,160,930,0,1080);ctx.lineTo(-320,1080);ctx.lineTo(-320,0);ctx.closePath();ctx.fill();ctx.strokeStyle='#e9b94d';ctx.lineWidth=12;ctx.stroke();ctx.restore()};
      curtain(left,1);curtain(right,-1);
    }
    if(t>9.5){text('WELCOME TO AGCC 2027',170,48,ease((t-9.5)/.8));}
    if(t>=11.4&&!done){done=true;cancelAnimationFrame(raf);canvas.remove();onComplete?.();return;}
    raf=requestAnimationFrame(frame);
  }
  active.dispose=()=>{done=true;cancelAnimationFrame(raf);canvas.remove()};
  raf=requestAnimationFrame(frame);
}
