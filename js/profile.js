const g=G.find(x=>x.id==new URLSearchParams(location.search).get("id")),box=$("#profile");
if(!g){box.innerHTML='<div class="alert alert-warning">Guide not found. <a href="guides.html">Back to the directory</a>.</div>'}
else{document.title=g.name+" – Pinoy Trails";
box.innerHTML=`<nav aria-label="breadcrumb"><ol class="breadcrumb"><li class="breadcrumb-item"><a href="guides.html">Guides</a></li><li class="breadcrumb-item active">${g.name}</li></ol></nav>
<div class="row g-4"><div class="col-lg-8">
<div class="d-flex gap-3 align-items-center mb-3">${avatar(g)}<div><h1 class="h2 mb-0">${g.name}</h1><div class="text-body-secondary">${g.city} · License ${g.lic} <span class="badge text-bg-success">Accredited</span></div></div></div>
<p>${g.bio}</p>
<h2 class="h5">Tours offered</h2><ul class="list-group mb-3">${g.tours.map(t=>`<li class="list-group-item">${t}</li>`).join("")}</ul>
<h2 class="h5">Testimonials</h2>${g.tests.map(t=>`<blockquote class="blockquote border-start border-4 border-primary ps-3 fs-6">${t}</blockquote>`).join("")}
</div><div class="col-lg-4"><div class="card"><div class="card-body">
<h2 class="h5">Details</h2><p class="mb-1"><strong>Rate:</strong> ${peso(g.rate)}/hr</p><p class="mb-1"><strong>Languages:</strong> ${g.langs.join(", ")}</p><p><strong>Specialties:</strong> ${g.spec.join(", ")}</p>
<h2 class="h5">Contact</h2><p class="mb-1">✉️ <a href="mailto:${g.email}">${g.email}</a></p><p>📞 <a href="tel:${tel(g.phone)}">${g.phone}</a></p>
<a class="btn btn-primary w-100" href="rates.html?guide=${g.id}">Estimate my cost</a>
</div></div></div></div>`}
