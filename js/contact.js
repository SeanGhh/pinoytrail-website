$("#guide-contacts").innerHTML=G.map(g=>`<li class="mb-2"><a href="guide.html?id=${g.id}"><strong>${g.name}</strong></a><br><a href="mailto:${g.email}">${g.email}</a> · <a href="tel:${tel(g.phone)}">${g.phone}</a></li>`).join("");
const f=$("#cf");f.addEventListener("submit",e=>{e.preventDefault();let ok=true;
 f.querySelectorAll("input,textarea").forEach(i=>{const v=i.checkValidity();i.classList.toggle("is-invalid",!v);ok=ok&&v});
 $("#ok").classList.toggle("d-none",!ok);if(ok)f.reset()});
