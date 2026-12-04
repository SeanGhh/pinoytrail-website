const m=new bootstrap.Modal("#lb"),src=i=>`images/gallery-${i+1}.svg`;
$("#grid").innerHTML=GAL.map((x,i)=>`<div class="col-6 col-md-3"><button class="tile" data-i="${i}" aria-label="Enlarge photo: ${x[0]}"><img src="${src(i)}" alt="${x[0]}. ${x[1]}" loading="lazy"></button><div class="small mt-1">${x[0]}</div></div>`).join("");
document.querySelectorAll(".tile").forEach(b=>b.onclick=()=>{const i=+b.dataset.i,x=GAL[i];
 $("#lbT").textContent=x[0];$("#lbB").innerHTML=`<img class="img-fluid rounded" src="${src(i)}" alt="${x[0]}. ${x[1]}"><p class="mt-2 mb-0">${x[1]}</p>`;m.show()});
