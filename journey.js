(() => {
  const exhibit=document.querySelector(".exhibit");
  const journey=document.querySelector(".journey");
  const pantry=document.querySelector("#pantry");
  const pastry=exhibit.querySelector(".pastry");
  const canvas=exhibit.querySelector("#bake");
  const dust=exhibit.querySelector("#dust");
  const ctx=dust.getContext("2d");
  const worktop=exhibit.querySelector(".worktop");
  const intro=exhibit.querySelector(".hero-copy");
  const story=exhibit.querySelector(".crumb-copy");
  const slice=exhibit.querySelector(".cross-section");
  const layers=exhibit.querySelector(".layer-copy");
  const base=exhibit.querySelector(".base");
  const progressBar=exhibit.querySelector(".progress");
  const short=matchMedia("(max-height:520px)");
  const clamp=t=>Math.min(1,Math.max(0,t));
  const ease=(n,a,b)=>{const t=clamp((n-a)/(b-a));return t*t*(3-2*t)};
  const {PI,sin,cos}=Math;

  let width,height,density,request=0,progress=0,reveal=0,lastDraw=0;
  let enabled=false,grab=null,angle=0,aim=0,tilt=0,tiltGoal=0;
  function schedule(){
    if(!request)request=requestAnimationFrame(draw);
  }
  let render=typeof makeCroissant==="function" && makeCroissant(canvas,schedule);

  let seed=4184;
  function random(){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return seed/4294967296;
  }

  // Cache translucent wisps. Warping several scales of noise gives each one
  // fine curling edges without running a noise calculation on every frame.
  function makeWisp(){
    const image=document.createElement("canvas");
    image.width=144;
    image.height=192;
    const brush=image.getContext("2d");
    const pixels=brush.createImageData(image.width,image.height);
    const field=Float32Array.from({length:4096},()=>random()-.5);
    const value=(x,y)=>field[(x&63)+64*(y&63)];
    const mix=(a,b,t)=>a+(b-a)*t;
    function noise(x,y){
      const i=Math.floor(x),j=Math.floor(y);
      const u=ease(x-i,0,1),v=ease(y-j,0,1);
      return mix(mix(value(i,j),value(i+1,j),u),mix(value(i,j+1),value(i+1,j+1),u),v);
    }
    for(let j=0;j<image.height;j++){
      for(let i=0;i<image.width;i++){
        const x=i/72-1,y=j/96-1;
        const u=x+.36*noise(x*3,y*3)+.12*noise(x*8,y*7);
        const v=y+.24*noise(x*4,y*4);
        const curl=noise(u*6,v*3)+.46*noise(u*13,v*7)+.2*noise(u*27,v*15);
        const shape=Math.max(0,1-x*x-y*y)**2;
        const alpha=shape*clamp(.38+curl*1.25)*Math.exp(-3*u*u);
        const offset=(j*image.width+i)*4;
        pixels.data[offset]=255;
        pixels.data[offset+1]=244;
        pixels.data[offset+2]=223;
        pixels.data[offset+3]=255*alpha;
      }
    }
    brush.putImageData(pixels,0,0);
    return image;
  }
  // Larger flakes turn edge-on as they drift past the two pieces.
  const crumbs=[
    [-.4,.11,.032],[-.35,.31,.021],[-.36,.47,.033],[-.34,.55,.012],
    [.105,-.306,.022],[.296,-.26,.038],[.39,-.08,.026],[.44,.1,.012],
    [.36,.38,.032],[.23,.5,.017]
  ];
  const sheet=new Image();
  sheet.onload=schedule;
  sheet.src="assets/croissant-flakes.webp";
  function driftCrumbs(cx,cy,size,t){
    if(!sheet.complete || !sheet.naturalWidth)return;
    const w=sheet.naturalWidth/2,h=sheet.naturalHeight/3;
    ctx.save();
    ctx.globalAlpha=ease(t,.12,.67);
    crumbs.forEach(([x,y,r],i)=>{
      const spin=i*7.3+t*(i%2?3:-2);
      const radius=r*size;
      ctx.save();
      ctx.translate(cx+size*x*(.55+.45*t),cy+size*(y-.12*(1-t)+.036*sin(spin)));
      ctx.rotate(spin);
      ctx.scale(radius,radius*(.46+.54*Math.abs(cos(spin*1.6))));
      ctx.drawImage(sheet,i%2*w,Math.floor(i%6/2)*h,w,h,-1.5,-1,3,2);
      ctx.restore();
    });
    ctx.restore();
  }
  let wisps,steamFrame;
  function atmosphere(view,now){
    const {cx,cy,size}=view;
    ctx.setTransform(density,0,0,density,0,0);
    ctx.clearRect(0,0,width,height);
    if(reveal>0)driftCrumbs(cx,cy,size,reveal);
    const heat=ease(reveal,.04,.32)*(1-ease(reveal,.35,.94));
    if(!heat)return;
    wisps??=Array.from({length:4},makeWisp);
    // Steam rises from the cut piece as it comes into view.
    for(let i=0;i<24;i++){
      const side=i%2?1:-1;
      const age=(now/(2550+310*sin(i))+i*.618)%1;
      const rise=age*.48;
      const dx=-.14+side*.06*cos(i*3);
      const dy=.23*reveal+.04*sin(i*7);
      const drift=rise*(.18*sin(i+age*5)+.15*side);
      const x=cx+size*(dx+drift);
      const y=cy+size*(dy-rise);
      const w=size*(.09+age*.30);
      const h=size*(.16+age*.27);
      const fade=ease(y,height*.04,height*.26)*(1-ease(age,.42,1));
      ctx.globalAlpha=.235*heat*ease(age,0,.21)*fade;
      ctx.drawImage(wisps[i%wisps.length],x-w/2,y-h/2,w,h);
    }
    // Only the transparent overlay needs to move while scrolling is idle.
    function animateSteam(time){
      if(time-now<32)steamFrame=requestAnimationFrame(animateSteam);
      else atmosphere(view,time);
    }
    steamFrame=requestAnimationFrame(animateSteam);
  }

  function draw(now){
    request=0;
    const distance=-journey.getBoundingClientRect().top;
    const travel=journey.offsetHeight-height;
    const p=enabled?clamp(distance/travel):0;
    header.classList.toggle("solid",distance> (enabled ? travel*.34 : 12));
    if(progress===1 && p===1)return;
    progress=p;
    // Close the soft edge before Ingredients reaches the header.
    pantry.style.setProperty("--pantry-edge",Math.max(0,travel-distance-header.offsetHeight)*.55+"px");
    const narrow=width/height<.98;
    const stacked=width/height<=1.1;
    const leave=ease(p,.01,.245);
    const approach=ease(p,0,.27);
    // Soften individual wheel steps without delaying navigation past the hero.
    const goal=ease(p,.255,.58);
    const dt=Math.min(80,now-lastDraw);
    lastDraw=now;
    if(p<.22 || p>=.65 || Math.abs(goal-reveal)<.001)reveal=goal;
    else{
      reveal+=(goal-reveal)*(1-Math.exp(-dt/72));
      schedule();
    }
    const initial=stacked ? Math.min(width*.88,height*.61) : Math.min(width*.47,height);
    const close=Math.min(width*(narrow ? .94 : .79),height*1.04);
    const pair=Math.min(width*.91,height*.72);
    const single=initial+(close-initial)*approach;
    const size=single+(pair-single)*reveal;
    const roll=-.346+.99*reveal;
    // Ease out pointer and keyboard rotation so the final pose stays fixed.
    const target=(paused?aim:aim+tiltGoal)*(1-reveal);
    angle+=(target-angle)*(paused?1:.14);
    const pitchTarget=tiltGoal*(1-reveal);
    tilt+=(pitchTarget-tilt)*.12;
    if(reveal===1)angle=tilt=0;
    // The whole pastry rolls to the right as a second piece rises behind it.
    const cx=width*(.5+(stacked ? 0 : .172)*(1-leave))+size*reveal*(.035+.06*angle);
    const cy=height*((narrow ? .51 : .535)-.044*approach-(stacked ? .036 : .008)*(1-leave))-size*.14*reveal;
    const yaw=angle+.18*sin(PI*approach)+.22*sin(PI*reveal);
    const pitch=tilt*.6+.14*sin(PI*approach)+.08*reveal;
    const view={width,height,size,cx,cy,yaw,pitch,roll,split:0,still:paused||p>.01};
    const x=cx-size*reveal*(.085+.13*angle);
    const y=cy+size*reveal*.404;
    const scale=size*(.29+.215*reveal)/width;
    slice.style.opacity=ease(reveal,.05,.42);
    slice.style.transform=`translate3d(${x}px,${y}px,0) perspective(1200px)
      rotateY(${.58*(1-reveal)-.35*angle}rad) rotate(${-.6+.72*reveal}rad)
      scale(${scale}) translate(-50%,-50%)`;
    if(render)render(view);
    cancelAnimationFrame(steamFrame);
    atmosphere(view,now);
    worktop.style.opacity=1-leave;
    worktop.style.scale=1+.08*leave;
    exhibit.style.setProperty("--lift",1-leave);
    exhibit.classList.toggle("tasting",p>.13 && width/height>.65);
    exhibit.inert=reveal===1;
    const opening=1-ease(p,.012,.115);
    intro.style.opacity=opening;
    intro.style.transform=stacked ? "" : "translateX("+(-leave*20)+"vw)";
    intro.inert=p>=.115;
    base.style.opacity=opening;
    base.inert=p>=.125;
    layers.style.opacity=ease(p,.135,.214)*(1-ease(p,.285,.35));
    const caption=ease(reveal,.68,.98);
    story.style.opacity=caption;
    story.style.transform="translateY("+((1-caption)*18)+"px)";
    progressBar.style.transform="scaleX("+p+")";
    if(Math.abs(angle-target)+Math.abs(tilt-pitchTarget)>.001)schedule();
  }

  function resize(){
    width=exhibit.clientWidth;
    height=exhibit.clientHeight;
    density=Math.min(devicePixelRatio,2,2440/Math.max(width,height));
    for(const image of [canvas,dust]){
      image.width=Math.round(width*density);
      image.height=Math.round(height*density);
    }
    schedule();
  }
  function updateMode(){
    const before=pantry.getBoundingClientRect().top;
    const wasReading=progress>.13;
    enabled=!!render && !paused && !short.matches;
    if(!render){
      journey.classList.add("fallback");
      pastry.inert=true;
      pastry.setAttribute("role","img");
      pastry.setAttribute("aria-label","Golden butter croissant");
    }
    journey.classList.toggle("interactive",enabled);
    if(!enabled)tiltGoal=tilt=0;
    const after=pantry.getBoundingClientRect().top;
    if(before<=innerHeight*.55){
      // Browser scroll anchoring may already have preserved the reading position.
      if(after!==before)scrollBy({top:after-before,behavior:"instant"});
    }else if(!enabled&&wasReading){
      pantry.scrollIntoView({behavior:"instant"});
    }
    schedule();
  }
  function turn(amount){
    aim=Math.max(-PI/4,Math.min(PI/4,amount));
    pastry.setAttribute("aria-valuenow",Math.round(aim*180/PI));
    schedule();
  }
  pastry.addEventListener("pointerdown",event=>{
    if(!event.isPrimary || event.button!==0)return;
    grab={x:event.clientX,angle:aim};
    pastry.setPointerCapture(event.pointerId);
  });
  pastry.addEventListener("pointermove",event=>{
    if(!event.isPrimary)return;
    if(grab)turn(grab.angle+(event.clientX-grab.x)/width*2.4);
    else if(!paused && event.pointerType==="mouse"){
      tiltGoal=.21*(2*event.clientX/width-1);
      schedule();
    }
  });
  pastry.addEventListener("pointerleave",()=>{tiltGoal=0;schedule()});
  pastry.addEventListener("lostpointercapture",()=>{grab=null});
  pastry.addEventListener("keydown",event=>{
    const step=PI/36;
    const keys={ArrowRight:aim+step,ArrowLeft:aim-step,ArrowUp:aim+step,ArrowDown:aim-step,Home:-PI/4,End:PI/4};
    if(!Object.hasOwn(keys,event.key))return;
    event.preventDefault();
    turn(keys[event.key]);
  });
  document.addEventListener("motionchange",updateMode);
  canvas.addEventListener("pastryfallback",()=>{render=null;updateMode()});
  short.addEventListener("change",updateMode);
  window.addEventListener("resize",resize);
  window.addEventListener("scroll",schedule,{passive:true});
  resize();
  updateMode();
})();

// On smaller screens the photo and list enter separately.
(() => {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) entry.target.classList.remove("in-view");
      else entry.target.classList.add("in-view");
    }
  });
  document.querySelectorAll("#pantry-title,.pantry-photo,.ingredients-list,#story,#delivery").forEach(node => observer.observe(node));
})();

// Pair each paragraph with the photograph at the reading position.
(() => {
  const steps = [...document.querySelectorAll(".steps li")];
  const photos = document.querySelector(".craft-photos");
  let current = 0;
  function updateStep() {
    const imagesAbove = getComputedStyle(photos.parentElement).display === "block";
    const line = innerHeight * (imagesAbove ? .69 : .49);
    const index = Math.max(0, steps.findLastIndex(step => step.getBoundingClientRect().top <= line));
    if (current === index) return;
    steps[current].classList.remove("current");
    photos.children[current].classList.remove("current");
    current = index;
    steps[current].classList.add("current");
    photos.children[current].classList.add("current");
  }
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      updateStep();
      window.addEventListener("scroll", updateStep, {passive:true});
      window.addEventListener("resize", updateStep);
    } else {
      window.removeEventListener("scroll", updateStep);
      window.removeEventListener("resize", updateStep);
    }
  }).observe(document.querySelector(".craft-layout"));
})();
