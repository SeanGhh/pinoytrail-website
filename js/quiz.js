const Q=[["What should you check first?",["The guide’s DOT license ID","Their social media followers","Nothing, just book"],0],["Best time to agree on the price?",["After the tour","Before the tour starts","Halfway through"],1]];
let i=0,s=0;const q=$("#quiz");
function show(){if(i>=Q.length){q.innerHTML=`<div class="alert alert-success">You scored ${s}/${Q.length}. <button class="btn btn-sm btn-outline-success ms-2" id="rs">Retry</button></div>`;$("#rs").onclick=()=>{i=0;s=0;show()};return}
 q.innerHTML=`<p class="fw-semibold">${Q[i][0]}</p>`+Q[i][1].map((o,k)=>`<button class="btn btn-outline-primary d-block mb-2" data-k="${k}">${o}</button>`).join("");
 q.querySelectorAll("button").forEach(b=>b.onclick=()=>{s+=(+b.dataset.k===Q[i][2]);i++;show()})}
show();
