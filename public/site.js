const $=s=>document.querySelector(s);
const tabs=$('#tabs'),file=$('#file'),pick=$('#pick');
ARTISTS.forEach(a=>{
  const b=document.createElement('button');b.type='button';b.textContent=a.tab;b.dataset.id=a.id;b.onclick=()=>{show(a.id);history.replaceState(null,'','#'+a.id)};tabs.append(b);
  pick.add(new Option(a.name,a.id));
});
let current;
function show(id,load=true){
  const a=ARTISTS.find(x=>x.id===id);if(!a)return;
  if(current!==id){
    current=id;$('.artists').style.setProperty('--c',a.color);
    tabs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===id));
    const ig='https://www.instagram.com/'+a.ig+'/';
    const main=a.book?`<a class="btn" href="${a.book}" target="_blank" rel="noopener">Book ${a.tab}</a><a class="btn alt" href="${ig}" target="_blank" rel="noopener">See more on Instagram</a>`
      :`<a class="btn" href="https://ig.me/m/${a.ig}" target="_blank" rel="noopener">Message ${a.tab} to book</a><a class="btn alt" href="${ig}" target="_blank" rel="noopener">See more on Instagram</a>`;
    const ph=a.photos||[],empty=PLACEHOLDERS?Math.max(0,4-ph.length):0;
    file.innerHTML=`<div class="who">${a.face?`<img class="face" src="img/${a.face}" alt="${a.name} at work">`:PLACEHOLDERS?`<div class="face spot">${a.tab}'s portrait goes here</div>`:ph.length===1?`<img class="face solo" src="img/work/${a.photos[0][0]}" alt="${a.photos[0][1]}">`:''}${a.role?`<span class="role">${a.role}</span>`:''}<h3>${a.name}</h3><p>${a.bio}</p><div class="row">${main}</div><small>Latest work, straight from <a href="${ig}" target="_blank" rel="noopener">@${a.ig}</a></small></div><div class="feed"></div>${ph.length+empty>1?`<div class="shots">${ph.map(p=>`<button type="button" aria-label="Enlarge: ${p[1]}"><img src="img/work/${p[0]}" alt="${p[1]}" loading="lazy"></button>`).join('')}${`<div class="spot">${a.tab}'s tattoo goes here</div>`.repeat(empty)}</div>`:''}`;
  }
  const f=file.querySelector('.feed');
  if(load&&!f.firstChild){const i=document.createElement('iframe');i.src='https://www.instagram.com/'+a.ig+'/embed/';i.title=a.name+' on Instagram';i.setAttribute('scrolling','no');f.append(i)}
}
const big=$('#big');
file.addEventListener('click',e=>{const i=e.target.closest('.shots button')?.querySelector('img');if(i){const b=big.querySelector('img');b.src=i.src;b.alt=i.alt;big.showModal()}});
big.onclick=()=>big.close();
const fromHash=()=>{const id=location.hash.slice(1);if(ARTISTS.some(a=>a.id===id)){show(id);$('#artists').scrollIntoView();return true}};
addEventListener('hashchange',fromHash);
if(!fromHash()){show(ARTISTS[0].id,false);new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){show(current);o.disconnect()}},{rootMargin:'600px'}).observe($('#artists'))}

// Demo only: keeps the request in this browser tab so it shows in the sample dashboard. Nothing is sent.
$('#form').addEventListener('submit',e=>{
  e.preventDefault();const d=Object.fromEntries(new FormData(e.target));
  try{const l=JSON.parse(sessionStorage.getItem('hat')||'[]');l.unshift({...d,id:'r'+Date.now(),status:'New',when:'Just now'});sessionStorage.setItem('hat',JSON.stringify(l))}catch{}
  const box=document.createElement('div');box.className='done';box.tabIndex=-1;
  box.innerHTML='<h3>This is where the shop gets it</h3><p>This preview sends nothing. On the live site your request goes straight to the shop\'s dashboard.</p><a class="btn" href="dashboard.html">See it in the dashboard</a>';
  e.target.replaceWith(box);box.focus();
});

const day=new Intl.DateTimeFormat('en-US',{weekday:'long',timeZone:'America/New_York'}).format(new Date());
document.querySelectorAll('#hours tr').forEach(r=>{if(r.cells[0].textContent===day){r.classList.add('today');r.cells[0].textContent+=' (today)'}});

const v=$('#vid'),vb=$('#vbtn');let held=matchMedia('(prefers-reduced-motion:reduce)').matches;
v.onplay=()=>vb.textContent='Pause';v.onpause=()=>vb.textContent='Play';
vb.onclick=()=>{if(v.paused){held=false;v.play()}else{held=true;v.pause()}};
new IntersectionObserver(e=>{if(e[0].isIntersecting){if(!held)v.play().catch(()=>{})}else v.pause()},{threshold:.25}).observe(v);
