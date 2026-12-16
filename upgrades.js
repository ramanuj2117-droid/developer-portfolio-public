(() => {
 const root=document.getElementById('root');
 const make=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e};
 const button=(label,fn)=>{const b=make('button','rb-upgrade-button',label);b.type='button';b.addEventListener('click',fn);return b};
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let loaderShown=false;
 const glyphs={'Python':'Py','Java':'Jv','C':'C','C++':'C++','HTML':'</>','CSS':'#','JavaScript':'JS','SQL':'DB','MySQL':'SQL','Verilog HDL':'HDL','Git':'Git','GitHub':'GH'};
 function enhanceSkills(){
 const section=root.querySelector('#skills');if(!section)return;
 for(const card of section.querySelectorAll('.skill-card')){
  if(card.dataset.enhanced)continue;
  card.dataset.enhanced='yes';const tags=card.querySelector('.skill-tags');if(!tags)continue;
  const detail=make('div','rb-skill-detail','Select a technology to explore.');detail.setAttribute('aria-live','polite');
  for(const tag of tags.querySelectorAll('span')){const name=tag.textContent.trim();const b=button(name,()=>{tags.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));detail.textContent=name+' • Listed in '+(card.querySelector('h3')?.textContent||'technical skills')+'.'});b.className='rb-skill-pill';b.setAttribute('aria-pressed','false');b.prepend(make('i','rb-skill-glyph',glyphs[name]||name.slice(0,2)));tag.hidden=true;tags.append(b)}
  card.append(detail);
 }
 }
 function showcase(){
 const grid=root.querySelector('#projects .project-grid');if(!grid)return;
 for(const card of grid.querySelectorAll('.project-card')){
 if(card.dataset.showcase)continue;card.dataset.showcase='yes';
 const title=card.querySelector('h3')?.textContent||'Project';const art=card.querySelector('.project-image');
 if(art&&!art.querySelector('img')){
 const mock=make('div','rb-device');mock.setAttribute('aria-hidden','true');
 const display=make('div','rb-device-screen');display.append(make('small','',title.includes('Collection')?'RAMANUJ COLLECTION':title.includes('Resume')?'RESUME MANAGER':'DIGITAL LOGIC'));
 display.append(make('strong','',title.includes('Collection')?'Timeless style.':title.includes('Resume')?'Build your resume.':'Detect → Authorize → Open'));
 const bars=make('div','rb-device-bars');for(let j=0;j<4;j++)bars.append(make('i'));display.append(bars);mock.append(display);art.append(mock);
 const label=make('span','rb-mock-label','Illustrative project preview');art.append(label);
 }
 const body=card.querySelector('.project-body');if(!body)continue;
 const details=make('details','rb-project-details');const summary=make('summary','','Project details');details.append(summary);
 const tech=[...card.querySelectorAll('.tech-tags span')].map(x=>x.textContent).join(', ');
 details.append(make('p','',title+' uses '+(tech||'the technologies listed in the portfolio')+'.'));
 details.append(make('p','',card.querySelector('.project-links a')?'Follow the available project link to explore it.':'No public demo or source repository has been provided.'));
 body.append(details);
 }
 }
 function timeline(){
 const edu=root.querySelector('#education');if(!edu||edu.querySelector('.rb-career-timeline'))return;
 const list=make('div','rb-career-timeline');
 const milestones=[['2024','Engineering journey begins','Electronics & Telecommunication Engineering.'],['2026','Building practical projects','Resume Builder, Verilog barrier controller and Ramanuj Collection.'],['2028','Expected graduation','Continuing to build software skills and pursue internship opportunities.']];
 for(const [date,title,desc] of milestones){const d=make('details','rb-milestone');const s=make('summary');s.append(make('span','rb-milestone-date',date),make('strong','',title));d.append(s,make('p','',desc));list.append(d)}
 edu.append(list);
 }
 function terminal(){
 const contact=root.querySelector('#contact');if(!contact||root.querySelector('#rb-terminal'))return;
 const section=make('section','section rb-terminal');section.id='rb-terminal';
 section.append(make('p','rb-term-kicker','05 / INTERACTIVE TERMINAL'),make('h2','','Explore through code.'));
 const panel=make('div','rb-terminal-panel');const header=make('div','rb-terminal-head');header.append(make('span','rb-terminal-dots','● ● ●'),make('span','','ramanuj@portfolio:~'));panel.append(header);
 const output=make('div','rb-terminal-output');output.setAttribute('aria-live','polite');output.append(make('p','','Welcome! Type help to see the available commands.'));panel.append(output);
 const form=make('form','rb-terminal-form'),prompt=make('label','','visitor $');prompt.htmlFor='rb-terminal-input';const input=make('input');input.id='rb-terminal-input';input.placeholder='help';input.autocomplete='off';const run=make('button','rb-upgrade-button','Run');run.type='submit';form.append(prompt,input,run);panel.append(form);
 const execute=(raw)=>{const cmd=raw.trim().toLowerCase();if(!cmd)return;if(cmd==='clear'){output.replaceChildren();return}const replies={help:'Commands: about, skills, projects, education, contact, clear',about:root.querySelector('#about .about-copy')?.textContent||'Electronics and Telecommunication Engineering student.',skills:[...root.querySelectorAll('#skills .rb-skill-pill')].map(b=>b.lastChild?.textContent||b.textContent).join(' · '),projects:[...root.querySelectorAll('#projects h3')].map(x=>x.textContent).join(' · ')||'Use All in projects to see every project.',education:root.querySelector('#education .education-card')?.textContent||'Engineering · Expected graduation 2028.',contact:'Use the contact form or request resume button. Open to paid internships and remote opportunities.'};output.append(make('p','rb-command','visitor $ '+cmd),make('p','',Object.hasOwn(replies,cmd)?replies[cmd]:'Unknown command. Type help.'));while(output.children.length>24)output.firstChild.remove();output.scrollTop=output.scrollHeight};
 form.addEventListener('submit',e=>{e.preventDefault();execute(input.value);input.value='';input.focus()});const quick=make('div','rb-terminal-quick');for(const cmd of ['help','about','skills','projects','education','contact','clear'])quick.append(button(cmd,()=>execute(cmd)));panel.append(quick);section.append(panel);contact.before(section);
 }
 function loader(){if(loaderShown||reduced||!root.querySelector('#home'))return;loaderShown=true;const el=make('div','rb-loader');el.setAttribute('aria-hidden','true');el.append(make('div','rb-loader-logo','RB.'),make('div','rb-loader-line'));document.body.append(el);const dismiss=()=>el.remove();el.addEventListener('animationend',dismiss,{once:true});setTimeout(dismiss,1000)}
 function sync(){enhanceSkills();showcase();timeline();terminal();loader()}
 new MutationObserver(sync).observe(root,{childList:true,subtree:true});sync();
})();
