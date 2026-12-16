(() => {
 const root=document.getElementById('root');
 const install=()=>{
 const hero=root.querySelector('#home.hero');
 if(!hero || hero.querySelector('.rb-studio')) return;
 document.body.classList.add('rb-public');
 const scene=document.createElement('div');
 scene.className='rb-studio';
 scene.setAttribute('aria-label','Developer workspace with original portrait of Ramanuj Bihani');
 scene.innerHTML='<div class="rb-reference-art" role="img" aria-label="Ramanuj at a cinematic developer workspace with purple lighting"></div>';
 hero.append(scene);
 };
 const observer=new MutationObserver(()=>{if(!root.querySelector('#home.hero'))document.body.classList.remove('rb-public');install()});
 observer.observe(root,{childList:true,subtree:true});install();
})();
(() => {
 const root=document.getElementById('root');
 const setup=()=>{
 const grid=root.querySelector('#projects .project-grid');
 if(grid && !root.querySelector('.rb-carousel-controls')){
 const controls=document.createElement('div');controls.className='rb-carousel-controls';
 for(const [label,dir] of [['Previous project',-1],['Next project',1]]){const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',label);b.textContent=dir<0?'←':'→';b.onclick=()=>grid.scrollBy({left:dir*(grid.querySelector('.project-card')?.offsetWidth||300),behavior:'smooth'});controls.append(b)}
 grid.before(controls);
 }
 };
 new MutationObserver(setup).observe(root,{childList:true,subtree:true});setup();
})();
(() => {
 const root=document.getElementById('root');
 function setup(){
 const main=root.querySelector('main');if(!main||!main.querySelector('#home')||main.querySelector('.rb-ambient'))return;
 const el=document.createElement('div');el.className='rb-ambient';el.setAttribute('aria-hidden','true');
 let paths='',nodes='';
 for(let band=0;band<5;band++){
  const y=400+band*700;
  for(let i=0;i<19;i++){const k=i*7,base=y+k;paths+='<path d="M-80 '+(base+80)+' C180 '+(base-220)+', 325 '+(base+260)+', 520 '+(base+20)+' S850 '+(base-160)+', 1080 '+(base+65)+'" class="rb-wave" style="animation-delay:-'+(band*.7+i*.13)+'s" stroke="url(#rb-wave-gradient)" stroke-width="1.2" opacity="'+(.14+i*.012)+'" fill="none"/>'}
 }
 let seed=177;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 for(let i=0;i<100;i++){let x=rand()*1000,y=rand()*3600;nodes+='<circle class="rb-node" style="animation-delay:-'+(rand()*4).toFixed(1)+'s" cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+(1+rand()*2).toFixed(1)+'" fill="'+(i%2?'#a98aff':'#22d3ee')+'" opacity=".50"/>'}
 el.innerHTML='<svg viewBox="0 0 1000 3600" preserveAspectRatio="none"><defs><linearGradient id="rb-wave-gradient"><stop stop-color="#22d3ee"/><stop offset=".48" stop-color="#8b5cf6"/><stop offset="1" stop-color="#346fe3"/></linearGradient></defs>'+paths+nodes+'</svg>';
 const toggle=document.createElement('button');toggle.type='button';toggle.className='rb-motion-toggle';toggle.textContent='Pause graphics';toggle.onclick=()=>{const stop=main.classList.toggle('rb-motion-off');toggle.textContent=stop?'Play graphics':'Pause graphics';};main.append(toggle);
 main.prepend(el);
 }
 new MutationObserver(setup).observe(root,{childList:true,subtree:true});setup();
})();
