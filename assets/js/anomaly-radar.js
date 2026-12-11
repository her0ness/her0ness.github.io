/* Adversarial Stance — original procedural anomaly radar.
   Every plotted return is fictional generative artwork, not a sensor feed. */
(() => {
  'use strict';
  const canvas=document.getElementById('anomaly-radar'), pause=document.getElementById('pause'), mode=document.getElementById('renderMode');
  const ctx=canvas.getContext('2d');if(!ctx)return;
  const tau=Math.PI*2, reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w=0,h=0,dpr=1,R=0,cx=0,cy=0,paused=reduced,visible=true,time=0,last=0,raf=0,pointer=null;
  let seed=812;
  const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return(seed>>>0)/4294967296};
  const mod=(a,m)=>((a%m)+m)%m;
  const clutter=Array.from({length:112},()=>({a:rand()*tau,r:.04+.88*Math.sqrt(rand()),l:.25+rand()*.65,sz:.35+rand()*.7}));
  const contacts=[{r:.76,a:2.51,id:'02'},{r:.62,a:-1.84,id:'03'},{r:.61,a:.69,id:'04'},{r:.42,a:1.75,id:'05'}];
  const sparks=Array.from({length:126},()=>({a:rand()*tau,r:.20+rand()*.85,p:rand()*tau,s:.4+rand()*1.25,alpha:.12+rand()*.70}));
  const pulse=(p)=>.5+.5*Math.sin(p);
  function circle(x,y,r,stroke,width=1,glow=0){
    ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.shadowColor='#fb314e';ctx.shadowBlur=glow;ctx.stroke();ctx.shadowBlur=0;
  }
  function dot(x,y,r,fill,glow=0){
    ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fillStyle=fill;ctx.shadowColor='#fb344f';ctx.shadowBlur=glow;ctx.fill();ctx.shadowBlur=0;
  }
  function line(a,b,stroke,width=1,glow=0){
    ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.shadowColor='#fb344f';ctx.shadowBlur=glow;ctx.stroke();ctx.shadowBlur=0;
  }
  function arc(x,y,r,a,b,color,width=1,glow=0){
    ctx.beginPath();ctx.arc(x,y,r,a,b);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.shadowColor='#fb344f';ctx.shadowBlur=glow;ctx.stroke();ctx.shadowBlur=0;
  }
  function poly(ps,color,width=1,glow=0){
    if(ps.length<2)return;ctx.beginPath();ps.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.strokeStyle=color;ctx.lineWidth=width;ctx.shadowColor='#fb344f';ctx.shadowBlur=glow;ctx.stroke();ctx.shadowBlur=0;
  }
  const pos=(a,r)=>[cx+Math.cos(a)*r,cy+Math.sin(a)*r];
  function render(){
    if(!R)return;
    ctx.clearRect(0,0,w,h);
    const small=w<430, sweep=-.77+time*.73;
    const anomAngle=-.78+.035*Math.sin(time*.7),anomRange=R*(.40+.023*Math.sin(time*1.1)),
          A=pos(anomAngle,anomRange),ax=A[0],ay=A[1];
    const age=mod(sweep-anomAngle,tau), response=.28+.72*Math.exp(-age*1.85);
    const pointerBoost=pointer?Math.max(0,1-Math.hypot(pointer.x-ax,pointer.y-ay)/(R*.28))*.4:0;
    const intensity=Math.min(1.25,response+pointerBoost+.12*pulse(time*3.1));
    // A soft instrument halo and charcoal-glass disc.
    let ambient=ctx.createRadialGradient(cx,cy,R*.05,cx,cy,R*1.17);
    ambient.addColorStop(0,'rgba(82,8,24,.13)');ambient.addColorStop(.64,'rgba(37,13,22,.12)');ambient.addColorStop(.88,'rgba(91,16,30,.12)');ambient.addColorStop(1,'rgba(12,7,10,0)');
    ctx.fillStyle=ambient;ctx.fillRect(cx-R*1.18,cy-R*1.18,R*2.36,R*2.36);
    const plate=ctx.createRadialGradient(cx,cy,R*.03,cx,cy,R);
    plate.addColorStop(0,'rgba(17,11,14,.86)');plate.addColorStop(.78,'rgba(11,10,12,.82)');plate.addColorStop(1,'rgba(51,17,28,.32)');
    ctx.beginPath();ctx.arc(cx,cy,R,0,tau);ctx.fillStyle=plate;ctx.fill();
    // Layered rim and precision bearings, deliberately restrained rather than a dashboard.
    circle(cx,cy,R*1.02,'rgba(199,133,145,.13)',.8);
    circle(cx,cy,R,'rgba(214,157,166,.37)',1.15);
    circle(cx,cy,R*.974,'rgba(157,83,98,.19)',.8);
    for(let i=1;i<=5;i++)circle(cx,cy,R*.187*i,i===5?'rgba(181,106,119,.20)':'rgba(172,121,133,.16)',.75);
    for(let i=0;i<8;i++){const a=i*tau/8;line(pos(a,R*.04),pos(a,R*.94),'rgba(177,130,142,.105)',.7)}
    for(let i=0;i<144;i++){
      const a=i/144*tau,l=i%12===0?.049:i%3===0?.026:.012;
      line(pos(a,R*(1-l)),pos(a,R*.996),i%12===0?'rgba(229,161,170,.56)':'rgba(179,111,125,.22)',i%12===0?1.05:.65);
    }
    const labelR=R*1.084;
    ctx.font=(small?'8px':'10px')+' "SFMono-Regular",Consolas,monospace';ctx.textBaseline='middle';ctx.textAlign='center';ctx.fillStyle='rgba(193,159,165,.68)';
    for(let i=0;i<8;i++){const bearing=i*45,a=bearing*Math.PI/180-Math.PI/2,p=pos(a,labelR);ctx.fillText(String(bearing).padStart(3,'0'),p[0],p[1])}
    arc(cx,cy,R*1.045,-2.61,-2.16,'rgba(250,91,110,.37)',1.55,3);
    arc(cx,cy,R*1.045,.52,.97,'rgba(250,91,110,.37)',1.55,3);
    arc(cx,cy,R*.985,anomAngle-.16,anomAngle+.16,'rgba(255,87,107,.54)',1.7,4);

    // All echoes and the sweep are clipped to the circular instrument glass.
    ctx.save();ctx.beginPath();ctx.arc(cx,cy,R*.963,0,tau);ctx.clip();
    const beamWidth=1.35;
    for(let i=0;i<49;i++){
      const f=i/49,a=sweep-beamWidth*f,b=sweep-beamWidth*(i+1)/49;
      ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,R*.955,b,a);ctx.closePath();
      ctx.fillStyle='rgba(238,49,77,'+(.105*Math.pow(1-f,2.1))+')';ctx.fill();
    }
    line([cx,cy],pos(sweep,R*.952),'rgba(255,91,113,.65)',1.05,6);
    // Faint nominal returns acquire brightness momentarily when scanned.
    for(const c of clutter){
      const p=pos(c.a,c.r*R),a=mod(sweep-c.a,tau);
      const alpha=.06+.24*Math.exp(-a*3.7)*c.l;
      dot(p[0],p[1],c.sz,'rgba(189,117,131,'+alpha+')');
    }
    for(const c of contacts){
      const p=pos(c.a,c.r*R),a=mod(sweep-c.a,tau),f=.18+.5*Math.exp(-a*2.6);
      circle(p[0],p[1],R*.015,'rgba(190,159,162,'+f+')',.8);dot(p[0],p[1],1.2,'rgba(224,195,198,'+f+')');
      if(!small){ctx.font='8px Consolas,monospace';ctx.fillStyle='rgba(186,142,150,.40)';ctx.textAlign='left';ctx.fillText(c.id,p[0]+5,p[1]-5)}
    }
    // A spatial disturbance warps the radar returns around the detected anomaly.
    const anomalyR=R*(.135+.015*pulse(time*2.0));
    const surrounding=ctx.createRadialGradient(ax,ay,anomalyR*.1,ax,ay,anomalyR*2.35);
    surrounding.addColorStop(0,'rgba(255,35,70,0.06)');surrounding.addColorStop(.28,'rgba(193,12,43,'+(.15+intensity*.11)+')');surrounding.addColorStop(.65,'rgba(164,19,46,.065)');surrounding.addColorStop(1,'rgba(110,6,25,0)');
    ctx.fillStyle=surrounding;ctx.fillRect(ax-anomalyR*2.35,ay-anomalyR*2.35,anomalyR*4.7,anomalyR*4.7);
    function disturbedRadius(a,r,k){
      return r*(1+.14*Math.sin(a*5+k*.37+time*1.9)+.09*Math.sin(a*9-k*.46-time*2.5)+.055*Math.cos(a*17+time*3.8+k));
    }
    const num=small?17:28,nPoints=small?105:158;
    for(let j=0;j<num;j++){
      const f=j/(num-1),r=anomalyR*(.38+f*1.03),ps=[];
      const gain=.12+.48*Math.exp(-Math.pow((f-.40)/.38,2));
      for(let i=0;i<=nPoints;i++){
        const a=i/nPoints*tau,rr=disturbedRadius(a+time*.21,r,j),theta=a+.16*Math.sin(a*2+f*3+time*.7);
        ps.push([ax+rr*Math.cos(theta),ay+rr*.90*Math.sin(theta)]);
      }
      poly(ps,'rgba(255,'+Math.round(40+44*f)+','+Math.round(65+40*f)+','+(gain*intensity)+')',j%6===0?1.15:.72,j%7===0?8:0);
    }
    // Broken trails and expanding wavefronts reveal a moving irregular signal,
    // instead of an ordinary static radar dot.
    for(let k=0;k<3;k++){
      const f=mod(time*.26+k/3,1),r=anomalyR*(1.0+f*1.12),ps=[];
      for(let i=0;i<=110;i++){
        const a=i/110*tau,rr=disturbedRadius(a,r,k+30);
        ps.push([ax+rr*Math.cos(a),ay+rr*Math.sin(a)]);
      }
      poly(ps,'rgba(250,54,86,'+((1-f)*.32*intensity)+')',.85,4);
    }
    for(let i=0;i<(small?70:sparks.length);i++){
      const sp=sparks[i],a=sp.a+time*(.17+.12*Math.sin(sp.p)),r=anomalyR*sp.r*(.82+.37*pulse(time*2.9+sp.p));
      const rr=disturbedRadius(a,r,i*.4),x=ax+rr*Math.cos(a),y=ay+rr*.9*Math.sin(a);
      dot(x,y,sp.s*(small?.78:1),'rgba(255,'+Math.round(62+120*sp.alpha)+','+Math.round(85+90*sp.alpha)+','+(sp.alpha*.72*intensity)+')',sp.alpha>.65?7:0);
    }
    // No solid void in the center: overlapping, writhing filaments form a
    // continuous luminous core with irregular hot spots and soft falloff.
    const innerR=anomalyR*.59,hotX=ax+innerR*.10*Math.sin(time*2.7),hotY=ay+innerR*.12*Math.cos(time*2.1);
    const core=ctx.createRadialGradient(hotX,hotY,0,ax,ay,innerR);
    core.addColorStop(0,'rgba(255,169,172,'+(.24+.20*intensity)+')');
    core.addColorStop(.24,'rgba(255,82,106,'+(.21+.21*intensity)+')');
    core.addColorStop(.59,'rgba(219,33,67,'+(.10+.11*intensity)+')');
    core.addColorStop(1,'rgba(216,26,65,0)');
    ctx.fillStyle=core;ctx.fillRect(ax-innerR,ay-innerR,innerR*2,innerR*2);
    for(let k=0;k<(small?9:15);k++){
      const phase=k*2.39996323,ps=[];
      for(let j=0;j<=56;j++){
        const f=j/56,a=phase+f*tau*.72+time*(.49+.12*Math.sin(phase));
        const r=innerR*(.04+f*.98)*(.75+.26*Math.sin(f*13+phase+time*2.2));
        ps.push([ax+r*Math.cos(a)+innerR*.07*Math.sin(f*19+phase),
                 ay+r*.88*Math.sin(a)+innerR*.08*Math.cos(f*17+time*1.7)]);
      }
      poly(ps,'rgba(255,'+Math.round(87+55*pulse(phase))+','+Math.round(111+60*pulse(phase))+','+(.19+.26*intensity)+')',k%4===0?.95:.65,k%5===0?5:0);
    }
    for(let j=0;j<(small?24:43);j++){
      const a=j*2.39996323+time*.53,phase=j*1.19;
      const r=innerR*.84*Math.sqrt((j+.5)/(small?24:43))*(.63+.37*pulse(time*3.1+phase));
      const x=ax+r*Math.cos(a)+innerR*.05*Math.sin(phase+time*2.6),y=ay+r*.86*Math.sin(a);
      const alpha=(.23+.46*pulse(time*4.2+phase))*intensity;
      dot(x,y,.55+.75*pulse(phase),'rgba(255,'+Math.round(122+100*pulse(phase))+','+Math.round(140+80*pulse(phase))+','+Math.min(.95,alpha)+')',j%7===0?7:1);
    }
    ctx.restore();

    // Fictional endpoint context: the only change to the original radar marker.
    // The label follows the moving return, with a clamped position on small screens.
    const labels=[['ENDPOINT','WS-01'],['OS','WINDOWS'],['EXECUTION','IN-MEMORY']];
    const font=small?8:10, row=small?14:16,pad=small?7:9;
    ctx.font=font+'px Consolas,monospace';ctx.textAlign='left';ctx.textBaseline='middle';
    const keyW=Math.max(...labels.map(x=>ctx.measureText(x[0]).width));
    const valueW=Math.max(...labels.map(x=>ctx.measureText(x[1]).width));
    const panelW=keyW+valueW+pad*3+9,panelH=row*3+pad*2;
    const px=Math.max(6,Math.min(w-panelW-7,ax+R*.22));
    const py=Math.max(6,Math.min(h-panelH-7,ay-R*.30-panelH*.32));
    const leaderY=py+panelH*.57;
    const anchor=[ax+anomalyR*.66,ay-anomalyR*.32],elbow=[px-9,leaderY];
    poly([anchor,elbow,[px,leaderY]],'rgba(255,120,139,.56)',.85);
    dot(px-9,leaderY,1.8,'#ffb8c2',5);
    ctx.fillStyle='rgba(12,8,11,.88)';ctx.fillRect(px,py,panelW,panelH);
    ctx.fillStyle='rgba(255,77,104,.78)';ctx.fillRect(px,py,1.2,panelH);
    line([px,py],[px+panelW,py],'rgba(186,102,119,.20)',.7);
    line([px,py+panelH],[px+panelW,py+panelH],'rgba(186,102,119,.20)',.7);
    for(let i=0;i<labels.length;i++){
      const y=py+pad+row*(i+.5);
      ctx.fillStyle='rgba(195,153,161,.78)';ctx.fillText(labels[i][0],px+pad,y);
      ctx.fillStyle=i===2?'#ff8b9b':'#e7d5d9';ctx.fillText(labels[i][1],px+pad+keyW+pad,y);
    }
    // Origin registration.
    circle(cx,cy,R*.022,'rgba(207,163,173,.34)',.8);
    line([cx-8,cy],[cx-3,cy],'rgba(207,163,173,.45)',.8);line([cx+3,cy],[cx+8,cy],'rgba(207,163,173,.45)',.8);
    line([cx,cy-8],[cx,cy-3],'rgba(207,163,173,.45)',.8);line([cx,cy+3],[cx,cy+8],'rgba(207,163,173,.45)',.8);
    if(pointer&&Math.hypot(pointer.x-cx,pointer.y-cy)<R*.94&&!paused){
      const {x,y}=pointer;circle(x,y,7,'rgba(251,127,146,.37)',.8);
      line([x-12,y],[x-8,y],'rgba(251,127,146,.38)',.8);line([x+8,y],[x+12,y],'rgba(251,127,146,.38)',.8);
      line([x,y-12],[x,y-8],'rgba(251,127,146,.38)',.8);line([x,y+8],[x,y+12],'rgba(251,127,146,.38)',.8);
    }
  }
  function resize(){
    const b=canvas.getBoundingClientRect();w=b.width;h=b.height;dpr=Math.min(devicePixelRatio||1,w<450?1.5:2);
    canvas.width=Math.max(1,Math.round(w*dpr));canvas.height=Math.max(1,Math.round(h*dpr));
    ctx.setTransform(dpr,0,0,dpr,0,0);cx=w*.50;cy=h*.50;R=Math.min(w*.405,h*.38);render();
  }
  function tick(now){
    if(paused||!visible||document.hidden){last=0;raf=0;return;}
    if(!last||now-last>=27){if(last)time+=Math.min(.055,(now-last)/1000);last=now;render()}
    raf=requestAnimationFrame(tick);
  }
  function sync(){
    cancelAnimationFrame(raf);raf=0;last=0;pause.textContent=paused?'PLAY ▷':'PAUSE II';pause.setAttribute('aria-label',paused?'Play animation':'Pause animation');
    mode.textContent=paused?'ADVERSARY/PAUSED':'ADVERSARY/REALTIME';
    if(!paused&&visible&&!document.hidden)raf=requestAnimationFrame(tick);else render();
  }
  pause.addEventListener('click',()=>{paused=!paused;sync()});
  canvas.addEventListener('pointermove',e=>{if(paused||e.pointerType==='touch')return;const b=canvas.getBoundingClientRect();pointer={x:e.clientX-b.left,y:e.clientY-b.top}});
  canvas.addEventListener('pointerleave',()=>pointer=null);
  document.addEventListener('visibilitychange',sync);new ResizeObserver(resize).observe(canvas);
  if('IntersectionObserver' in window)new IntersectionObserver(items=>{visible=items[0].isIntersecting;sync()},{threshold:.03}).observe(canvas);
  resize();sync();
})();
