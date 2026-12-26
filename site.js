// Writes the WhatsApp message from the form, and paints the load on the truck.
{const CARGO={"frozen-chicken": ["Frozen chicken or meat", "Frozen chicken", "−18°C"], "frozen-fish": ["Frozen fish or seafood", "Frozen fish", "−18°C"], "fresh-fish": ["Fresh fish on ice", "Fresh fish", "0 to 2°C"], "fresh-meat": ["Fresh meat", "Fresh meat", "0 to 5°C"], "ice-cream": ["Ice cream", "Ice cream", "−18°C"], "dairy": ["Yoghurt, milk or cheese", "Yoghurt, milk", "2 to 4°C"], "produce": ["Fruit and vegetables", "Fruit and veg", "0 to 13°C"], "catering": ["Food and drinks for an event", "Event food", "0 to 4°C"], "other": ["Something else", "Your goods", "Tell us"]},WA="233244785678",$=i=>document.getElementById(i),f=$("request");
const upd=()=>{const c=CARGO[$("f-cargo").value],v=i=>$(i).value.trim(),d=v("f-date");
const day=d?new Date(d+"T12:00").toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"}):"";
const m=["Hello, I need a cold truck.","Load: "+c[0],["How much",v("f-load")],["Pick-up",v("f-from")],["Drop-off",v("f-to")],["Date",day],["Name",v("f-name")],"Ref: "+f.dataset.ref].filter(x=>typeof x=="string"||x[1]).map(x=>typeof x=="string"?x:x.join(": ")).join("\n");
$("f-send").href="https://wa.me/"+WA+"?text="+encodeURIComponent(m);
document.querySelectorAll(".t-c").forEach(t=>t.textContent=c[1]);document.querySelectorAll(".t-t").forEach(t=>t.textContent=c[2])};
if(f){f.addEventListener("input",upd);f.addEventListener("change",upd);f.addEventListener("submit",e=>{e.preventDefault();$("f-send").focus()});addEventListener("pageshow",upd);upd()}
window.updateRequest=upd}
