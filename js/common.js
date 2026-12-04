const $=s=>document.querySelector(s);
const peso=n=>"₱"+Math.round(n).toLocaleString("en-PH");
const uniq=k=>[...new Set(G.flatMap(g=>g[k]))].sort();
const tel=p=>p.replace(/ /g,"");
const avatar=g=>`<div class="avatar" style="background:${g.col}22;border:2px solid ${g.col}" role="img" aria-label="Portrait icon for ${g.name}">${g.emoji}</div>`;
const card=g=>`<div class="col-md-6 col-lg-4"><div class="card h-100 card-hover"><div class="card-body d-flex flex-column">
 <div class="d-flex gap-3 mb-2">${avatar(g)}<div><h3 class="h5 mb-0">${g.name}</h3><div class="text-body-secondary">${g.city} · <strong>${peso(g.rate)}</strong>/hr</div></div></div>
 <p class="small mb-2">${g.bio.slice(0,100)}…</p>
 <div class="mb-3">${g.langs.map(l=>`<span class="badge text-bg-primary me-1">${l}</span>`).join("")}${g.spec.map(l=>`<span class="badge text-bg-secondary me-1">${l}</span>`).join("")}</div>
 <a class="btn btn-outline-primary mt-auto stretched-link" href="guide.html?id=${g.id}" aria-label="View profile of ${g.name}">View profile</a>
</div></div></div>`;
// follow the visitor's light/dark preference
const dm=matchMedia("(prefers-color-scheme: dark)"),th=()=>document.documentElement.dataset.bsTheme=dm.matches?"dark":"light";
th();dm.addEventListener("change",th);
