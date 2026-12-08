document.querySelector('.burger')?.addEventListener('click',()=>document.querySelector('.menu').classList.toggle('open'));
document.querySelectorAll('.menu a').forEach(a=>a.addEventListener('click',()=>document.querySelector('.menu').classList.remove('open')));
document.querySelectorAll('[data-year]').forEach(e=>e.textContent=new Date().getFullYear());
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const url=v=>/^https:\/\//.test(v||'')?esc(v):'#';
// Inscriptions : lit assets/listings.json et les affiche dans #listings
(async()=>{const box=document.getElementById('listings');if(!box)return;const en=document.documentElement.lang==='en';
try{const r=await fetch((en?'../':'')+'assets/listings.json');const data=await r.json();
if(!data.length){box.innerHTML='<p class="muted">'+(en?'New listings coming soon. See all my listings on RE/MAX below.':'Nouvelles inscriptions à venir. Voyez toutes mes propriétés sur RE/MAX ci-dessous.')+'</p>';return}
box.innerHTML=data.map(p=>`<article class="card listing"><div class="ph" style="background-image:url('${url(p.photo)}')"></div><div class="body"><span class="tag">${esc(en?(p.type_en||p.type):p.type)}</span><h3 style="margin-top:10px">${esc(p.ville)}</h3><p class="muted" style="margin:0 0 8px">${esc(p.adresse)}</p><p class="price">${esc(p.prix)}</p><p class="muted">${esc(p.chambres??'–')} ${en?'bed':'ch.'} · ${esc(p.sdb??'–')} ${en?'bath':'sdb'}</p><a class="btn btn-blue" href="${url(p.lien)}" target="_blank" rel="noopener">${en?'View on RE/MAX':'Voir sur RE/MAX'}</a></div></article>`).join('')}
catch(e){box.innerHTML='<p class="muted">—</p>'}})();
