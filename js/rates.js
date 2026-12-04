const pre=+new URLSearchParams(location.search).get("guide")||1;
$("#eg").innerHTML=G.map(g=>`<option value="${g.id}" ${g.id==pre?"selected":""}>${g.name} (${peso(g.rate)}/hr)</option>`).join("");
const f=()=>{const g=G.find(x=>x.id==$("#eg").value),h=+$("#eh").value,n=+$("#ep").value,
 base=g.rate*h,extra=Math.max(0,n-4)*0.1*base,t=base+extra;
 $("#hv").textContent=h+" h";$("#pv2").textContent=n;
 $("#res").innerHTML=`<h2 class="h5">Estimated total</h2><p class="display-5 fw-bold">${peso(t)}</p><p class="mb-1">Base (${peso(g.rate)} × ${h} h): ${peso(base)}</p><p class="mb-1">Group surcharge: ${peso(extra)}</p><p class="mb-0">Per person: <strong>${peso(t/n)}</strong></p>`};
["eg","eh","ep"].forEach(i=>$("#"+i).addEventListener("input",f));f();
