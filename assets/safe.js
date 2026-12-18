// A short, local SVG demonstration. Nothing here reads or encrypts user data.
{
  const story = document.querySelector('#safe');
  const modes = story.querySelector('.safe-modes');
  const tabs = [...modes.querySelectorAll('button')];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  const scene = story.querySelector('.safe-scene');
  const art = scene.querySelector('svg');
  const controls = scene.querySelector('.safe-controls');
  const play = controls.querySelector('button');
  const track = controls.querySelector('i');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const nodes = Object.fromEntries([...art.querySelectorAll('[class]')].map(node =>
    [node.getAttribute('class').slice(5), node]));
  const pose = (part, value) => nodes[part].setAttribute('transform', value);
  const alpha = (part, value) => nodes[part].setAttribute('opacity', value);
  const timings = [[0, 3, 6, 10], [0, 3, 6, 10, 15]];
  const stills = [[0, 5.8, 10], [2.7, 5.8, 9.85, 12]];
  let mode = 0, time = 0, frame = 0, last = 0, active = -1;
  const duration = () => timings[mode].at(-1);
  function ramp(from, to) {
    const x = Math.min(1, Math.max(0, (time - from) / (to - from)));
    return x*x*(3 - 2*x);
  }
  function door(open, locked) {
    // Project a rigid panel turning about its right hinge.
    const angle = open * 1.89;
    pose('door', `matrix(${Math.cos(angle)} ${-Math.sin(angle)*.22} 0 1 0 0)`);
    pose('dial', `rotate(${locked*155})`);
    nodes.led.setAttribute('fill', locked > .9 ? '#72ffd2' : '#ffca6c');
  }
  function backup() {
    const entering = ramp(.85, 2.85);
    const moving = ramp(6.15, 8.1);
    const rise = Math.sin(Math.PI * moving);
    pose('body', `translate(${343-143*moving} ${203+42*moving-35*rise}) scale(${1-.21*moving})`);
    pose('book', `translate(${-237*(1-entering)} ${2-26*Math.sin(entering*Math.PI)}) rotate(${-11*(1-entering)}) scale(${1-.08*entering})`);
    door(1-ramp(3.2,4.55),ramp(4.65,5.7));
    alpha('cloud',ramp(6.4,8.15));
  }
  function access() {
    pose('body','translate(223 201)');
    const store = ramp(4.6,5.85);
    pose('wrapped', `translate(0 ${-60*store}) scale(${1-.27*store})`);
    alpha('pattern',ramp(.9,2.1));
    alpha('bio',ramp(3.2,4.4));
    // The saved copy stays sealed while a temporary copy is opened.
    const working = ramp(6.15,7.25);
    const clear = ramp(13.7,14.5);
    pose('working-key', `translate(0 ${-60+114*working}) scale(${.73+.15*working})`);
    alpha('working-key',working*(1-clear));
    alpha('peel-bio',1-ramp(7.35,8.35));
    alpha('peel-pattern',1-ramp(8.6,9.75));
    const reading = ramp(10,11.45)-ramp(12.7,13.7);
    pose('book', `translate(${-145*reading} 0) rotate(${-9*reading}) scale(.92)`);
    door(ramp(9.9,10.95)-ramp(13.65,14.45),1-ramp(9.4,10.1)+ramp(14.4,15));
  }
  function render() {
    if (mode===0) backup();
    else access();
    const step = timings[mode].slice(1,-1).filter(t => t<=time).length;
    if (step!==active) {
      active=step;
      buttons[mode].forEach((button,i)=>button.setAttribute('aria-pressed',String(i===active)));
    }
    track.style.transform = `scaleX(${time/duration()})`;
  }
  function label() {
    const current = frame ? 1 : time >= duration() ? 2 : 0;
    [...play.children].forEach((span,i)=>span.hidden = current!==i);
  }
  function stop() {
    cancelAnimationFrame(frame);
    frame=0;
    label();
  }
  function tick(now) {
    time = Math.min(duration(), time+(now-last)/1000);
    last=now;
    render();
    if (time>=duration()) stop();
    else frame=requestAnimationFrame(tick);
  }
  function start() {
    if (frame || reduce.matches) return;
    if (time>=duration()) time=0;
    last=performance.now();
    frame=requestAnimationFrame(tick);
    label();
  }
  function choose(i) {
    stop();
    mode=i;
    active=-1;
    tabs.forEach((tab,n)=>{
      tab.setAttribute('aria-pressed',String(i===n));
      panels[n].hidden=n!==i;
    });
    alpha('cloud',0);
    alpha('phone',i);
    alpha('hand',1-i);
    time=reduce.matches ? stills[mode][0] : 0;
    controls.hidden=reduce.matches;
    render();
    label();
  }
  const buttons=panels.map((panel,i)=>{
    panel.querySelector('h3').hidden=true;
    return [...panel.querySelectorAll('li')].map((item,j)=>{
      const button=document.createElement('button');
      button.type='button';
      // Keep every explanation readable even when motion is disabled.
      for (const child of [...item.children]) {
        const span=document.createElement('span');
        span.textContent=child.textContent;
        button.append(span);
      }
      item.replaceChildren(button);
      button.addEventListener('click',()=>{
        observer?.disconnect();
        stop();
        time=stills[i][j];
        render();
        label();
      });
      return button;
    });
  });
  choose(0);
  modes.hidden=false;
  // Play once on first view. User controls always take priority.
  const observer='IntersectionObserver' in window ? new IntersectionObserver(entries=>{
    if (entries[0].isIntersecting) {
      observer.disconnect();
      start();
    }
  },{threshold:.6}) : null;
  observer?.observe(scene);
  tabs.forEach((tab,i)=>tab.addEventListener('click',()=>{
    observer?.disconnect();
    choose(i);
    start();
  }));
  play.addEventListener('click',()=>{
    observer?.disconnect();
    if (frame) stop();
    else start();
  });
  document.addEventListener('visibilitychange',()=>{ if (document.hidden) stop(); });
  reduce.addEventListener('change',()=>choose(mode));
}
