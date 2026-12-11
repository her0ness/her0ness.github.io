'use strict';
(function(){
  const q=document.querySelector('#query');
  const searchButton=document.querySelector('#searchButton');
  function focusSearch(){if(!q)return;document.querySelector('#research').scrollIntoView();q.focus({preventScroll:true});}
  if(q){
    const entries=[...document.querySelectorAll('.entry')], filters=document.querySelector('.filters');
    const seen=new Set();let filter='all';
    for(const entry of entries){
      const id=entry.dataset.category;if(!id||seen.has(id))continue;seen.add(id);
      const b=document.createElement('button');b.type='button';b.className='chip';b.dataset.filter=id;b.setAttribute('aria-pressed','false');
      b.textContent=id==='endpoint-security'?'EDR':entry.dataset.label;filters.append(b);
    }
    const chips=[...filters.querySelectorAll('.chip')];
    function apply(){
      const term=q.value.trim().toLowerCase();let n=0;
      for(const entry of entries){const match=(filter==='all'||entry.dataset.category===filter)&&entry.textContent.toLowerCase().includes(term);entry.hidden=!match;if(match)n++;}
      document.querySelector('#count').textContent=String(n).padStart(2,'0')+' '+(n===1?'ENTRY':'ENTRIES')+' · NEWEST FIRST';
      document.querySelector('#empty').hidden=!!n;
    }
    q.addEventListener('input',apply);
    chips.forEach(btn=>btn.addEventListener('click',()=>{filter=btn.dataset.filter;chips.forEach(c=>{c.classList.toggle('active',c===btn);c.setAttribute('aria-pressed',String(c===btn));});apply();}));
    searchButton?.addEventListener('click',e=>{e.preventDefault();focusSearch();});
    document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)&&!document.activeElement.isContentEditable){e.preventDefault();focusSearch();}});
    apply();
    if(location.hash==='#query')requestAnimationFrame(focusSearch);
  }else{
    document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)&&!document.activeElement.isContentEditable){e.preventDefault();if(searchButton)location.href=searchButton.href;}});
  }
})();
(function(){
const canvas=document.querySelector('#field'),pause=document.querySelector('#pause');if(!canvas||!pause)return;const ctx=canvas.getContext('2d');if(!ctx)return;let w=0,h=0,t=0,raf,paused=matchMedia('(prefers-reduced-motion: reduce)').matches;let last=0;
function resize(){const a=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);w=a.width;h=a.height;canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);draw()}
function draw(){
 if(!w||!h)return;
 ctx.clearRect(0,0,w,h);
 const cx=w*.50,cy=h*.49,R=Math.min(w,h)*.365,TAU=Math.PI*2;
 ctx.save();ctx.translate(cx,cy);
 const line=(points,c,thickness=.7)=>{ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.strokeStyle=c;ctx.lineWidth=thickness;ctx.stroke()};
 // An aperture surface: a set of independently modulated signal contours.
 const atmosphere=ctx.createRadialGradient(0,0,R*.15,0,0,R*1.25);
 atmosphere.addColorStop(0,'rgba(9,8,8,0)');atmosphere.addColorStop(.38,'rgba(229,40,52,.055)');atmosphere.addColorStop(.72,'rgba(169,29,44,.08)');atmosphere.addColorStop(1,'rgba(9,8,8,0)');ctx.fillStyle=atmosphere;ctx.fillRect(-R*1.4,-R*1.4,R*2.8,R*2.8);
 const tilt=-.20;
 const point=(angle,r)=>{const a=angle+t*.044,phase=r*10;const d=1+.040*Math.sin(5*a+phase+t*.38)+.033*Math.cos(9*a-phase*.9)+.012*Math.sin(21*a+phase*2+t*.33);const x=Math.cos(a)*r*R*d,y=Math.sin(a)*r*R*d*.82;return [x*Math.cos(tilt)-y*Math.sin(tilt),x*Math.sin(tilt)+y*Math.cos(tilt)]};
 for(let level=0;level<53;level++){
   const r=.18+level/52*.85,pts=[];
   for(let j=0;j<=260;j++)pts.push(point(j/260*TAU,r));
   const band=Math.exp(-((r-.55)*(r-.55))/.035),alpha=.09+band*.48+(level%7===0?.12:0);
   const c=level%7===0?`rgba(255,132,137,${alpha})`:`rgba(228,55,68,${alpha})`;
   if(level===20||level===27||level===34){ctx.shadowColor='#ef3749';ctx.shadowBlur=8;line(pts,c,1.2);ctx.shadowBlur=0}
   line(pts,c,level%7===0?1.06:.68)
 }
 // Broken measurement rings and subtle radial calibration marks
 for(let k=0;k<3;k++){
   let radii=[1.11,1.19,1.31],r=radii[k]*R;
   for(let j=0;j<4;j++){let start=j*Math.PI/2+.065;ctx.beginPath();ctx.arc(0,0,r,start,start+Math.PI/2-(k===1?.40:.16));ctx.strokeStyle=k===1?'rgba(246,119,128,.25)':'rgba(181,154,151,.15)';ctx.lineWidth=.85;ctx.stroke()}
 }
 for(let i=0;i<96;i++){
   let a=i/96*TAU,len=i%8===0?8:3,r=R*1.27;
   line([[Math.cos(a)*r,Math.sin(a)*r],[Math.cos(a)*(r+len),Math.sin(a)*(r+len)]],i%8===0?'rgba(232,125,133,.48)':'rgba(180,151,146,.18)',.8)
 }
 for(let i=0;i<6;i++){
   let a=i/6*TAU+t*.10,r=.35+i%3*.25,pt=point(a,r);
   ctx.beginPath();ctx.arc(pt[0],pt[1],1.9,0,TAU);ctx.fillStyle='#ffb6ba';ctx.shadowColor='#fa4e5e';ctx.shadowBlur=11;ctx.fill();ctx.shadowBlur=0;
   let end=[Math.cos(a)*R*1.08,Math.sin(a)*R*1.08];
   line([pt,end],'rgba(237,114,124,.12)',.7)
 }
 // Small registration mark at the aperture's centre.
 ctx.strokeStyle='rgba(233,196,192,.35)';ctx.lineWidth=.7;ctx.strokeRect(-4,-4,8,8);line([[-12,0],[-7,0]],'rgba(233,196,192,.35)');line([[7,0],[12,0]],'rgba(233,196,192,.35)');line([[0,-12],[0,-7]],'rgba(233,196,192,.35)');line([[0,7],[0,12]],'rgba(233,196,192,.35)');
 ctx.restore()
}
function loop(now){if(paused)return;if(last)t+=Math.min((now-last)/1000,.04);last=now;draw();raf=requestAnimationFrame(loop)}function sync(){pause.textContent=paused?'PLAY ▷':'PAUSE II';pause.setAttribute('aria-label',paused?'Play animation':'Pause animation');cancelAnimationFrame(raf);last=0;if(!paused)raf=requestAnimationFrame(loop);else draw()}pause.addEventListener('click',()=>{paused=!paused;sync()});new ResizeObserver(resize).observe(canvas);sync();
})();

(function(){
  const article=document.querySelector('#article-body');
  if(!article)return;
  const reading=document.querySelector('#reading-time');
  const words=(article.innerText.trim().match(/\S+/g)||[]).length;
  reading.textContent=Math.max(1,Math.ceil(words/220))+' min read';
  const toc=document.querySelector('.toc'),list=document.querySelector('#toc-list');
  const headings=[...article.querySelectorAll('h1,h2,h3,h4')];
  const ids=new Set([...document.querySelectorAll('[id]')].map(e=>e.id));
  const links=[];
  for(const heading of headings){
    if(!heading.id){
      const base=heading.textContent.trim().toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'section';
      let id=base,n=2;while(ids.has(id))id=base+'-'+n++;
      heading.id=id;ids.add(id);
    }
    const li=document.createElement('li');li.dataset.level=heading.tagName.slice(1);
    const link=document.createElement('a');link.href='#'+encodeURIComponent(heading.id);link.textContent=heading.textContent.trim();
    li.append(link);list.append(li);links.push(link);
  }
  toc.hidden=headings.length===0;
  const progress=document.querySelector('#progress-bar');
  let scheduled=false;
  function update(){
    scheduled=false;
    const top=article.getBoundingClientRect().top+scrollY;
    const distance=Math.max(1,article.scrollHeight-innerHeight*.65);
    const percent=Math.max(0,Math.min(1,(scrollY-top+120)/distance))*100;
    if(progress)progress.style.width=percent+'%';
    let index=-1;
    for(let i=0;i<headings.length;i++)if(headings[i].getBoundingClientRect().top<=145)index=i;
    links.forEach((link,i)=>{if(i===index)link.setAttribute('aria-current','true');else link.removeAttribute('aria-current');});
  }
  function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(update);}}
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);update();
  for(const pre of article.querySelectorAll('pre')){
    const frame=document.createElement('div');frame.className='code-frame';pre.before(frame);frame.append(pre);
    const button=document.createElement('button');button.type='button';button.className='copy-code';button.textContent='Copy';button.setAttribute('aria-label','Copy code');frame.append(button);
    let timer;
    button.addEventListener('click',async()=>{
      const code=pre.querySelector('code')||pre;
      try{await navigator.clipboard.writeText(code.textContent);button.textContent='Copied';}
      catch{const selection=getSelection(),range=document.createRange();range.selectNodeContents(code);selection.removeAllRanges();selection.addRange(range);button.textContent='Selected';}
      clearTimeout(timer);timer=setTimeout(()=>{button.textContent='Copy';},1800);
    });
  }
})();
