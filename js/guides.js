const f=()=>{const q=$("#q").value.toLowerCase(),l=$("#fl").value,s=$("#fs").value,p=+$("#fp").value,o=$("#so").value;
 $("#pv").textContent=peso(p);
 const r=G.filter(g=>(g.name+g.city).toLowerCase().includes(q)&&(!l||g.langs.includes(l))&&(!s||g.spec.includes(s))&&g.rate<=p);
 r.sort((a,b)=>o=="pa"?a.rate-b.rate:o=="pd"?b.rate-a.rate:a.name.localeCompare(b.name));
 $("#cnt").textContent=r.length+" guide"+(r.length==1?"":"s")+" found";
 $("#list").innerHTML=r.length?r.map(card).join(""):'<div class="col-12"><div class="alert alert-info">No guides match. Try widening your filters.</div></div>'};
$("#fl").innerHTML+=uniq("langs").map(l=>`<option>${l}</option>`).join("");
$("#fs").innerHTML+=uniq("spec").map(l=>`<option>${l}</option>`).join("");
["q","fl","fs","fp","so"].forEach(i=>$("#"+i).addEventListener("input",f));f();
