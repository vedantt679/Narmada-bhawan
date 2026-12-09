// ---- EDIT THESE ----
const CFG = { phone: "919999999999", display: "+91 99999 99999", unitRate: 7, unitsPerKw: 120 };
// --------------------
const $ = s => document.querySelector(s);
const wa = t => `https://wa.me/${CFG.phone}?text=${encodeURIComponent(t)}`;
const NEXT = "We reply on WhatsApp, confirm a visit time and give you a quote before any work begins.";
const S = {
  ac: { n: "AC & HVAC", o: ["Service or cleaning", "Repair or gas refill", "New installation", "Commercial or VRF"] },
  solar: { n: "Solar", o: ["Home rooftop", "Shop or factory", "Solar water heater", "Inverter and battery"] },
  cctv: { n: "CCTV", o: ["Home cameras", "Shop or office", "Hostel or building", "Repair existing setup"] },
  water: { n: "Water purifier", o: ["New RO/UV purifier", "Service or filter change", "Repair", "Commercial plant"] },
  property: { n: "Property", o: ["Buy", "Rent", "Sell or list", "Home services"] }
};
let svc = null, opt = null;

function chips(el, items, cur, on) {
  el.replaceChildren();
  items.forEach(([k, l]) => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = l; b.setAttribute("aria-pressed", String(k === cur));
    b.onclick = () => on(k); el.append(b);
  });
}
function render() {
  chips($("#svc"), Object.entries(S).map(([k, v]) => [k, v.n]), svc, k => { svc = k; opt = null; render(); });
  if (svc) chips($("#opt"), S[svc].o.map(x => [x, x]), opt, k => { opt = k; render(); });
  $("#est").textContent = svc && opt ? NEXT : "Pick a service and what you need. It takes under a minute.";
  $("#send").disabled = !(svc && opt);
}
$("#quote").addEventListener("submit", e => {
  e.preventDefault();
  const area = $("#area").value.trim(), name = $("#name").value.trim();
  const t = `Hello Sai Kripa Enterprise, I need ${S[svc].n}: ${opt}.` + (area ? ` Area: ${area}, Bhopal.` : "") + (name ? ` Name: ${name}.` : "");
  window.open(wa(t), "_blank", "noopener");
});
document.querySelectorAll("[data-svc]").forEach(a => a.addEventListener("click", () => { svc = a.dataset.svc; opt = null; render(); }));

// Solar calculator
function solar() {
  const bill = +$("#bill").value;
  const units = bill / CFG.unitRate;
  const kw = Math.max(1, Math.round(units / CFG.unitsPerKw));
  const save = Math.min(bill, Math.round(kw * CFG.unitsPerKw * CFG.unitRate / 100) * 100);
  $("#billv").textContent = bill.toLocaleString("en-IN");
  $("#kw").textContent = kw + " kW";
  $("#roof").textContent = kw * 100;
  $("#save").textContent = save.toLocaleString("en-IN");
  $("#solarwa").href = wa(`Hello Sai Kripa Enterprise, my monthly bill is about ₹${bill}. The solar calculator suggests ${kw} kW. Please arrange a site survey. Area in Bhopal: `);
}
$("#bill").addEventListener("input", solar);

// Links
document.querySelectorAll("[data-tel]").forEach(a => a.href = "tel:+" + CFG.phone);
document.querySelectorAll("[data-wa]").forEach(a => a.href = wa("Hello Sai Kripa Enterprise, I need some help."));
document.querySelectorAll("[data-plan]").forEach(a => a.href = wa(`Hello Sai Kripa Enterprise, please send a quote for the "${a.dataset.plan}" yearly plan. Number of AC units: `));
document.querySelectorAll("[data-phone]").forEach(s => s.textContent = CFG.display);
$("#yr").textContent = new Date().getFullYear();
render(); solar();
