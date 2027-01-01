(() => {
const { $, esc, fmt, PRICES, toForm } = window.mx;
window.mubexoForm = (text, biz) => { if (biz) $("f-biz").value = biz; toForm(text); };

const soon = f => "requestIdleCallback" in window ? requestIdleCallback(f, { timeout: 2500 }) : setTimeout(f, 300);

/* ===== see your business online, order demo, old or new ===== */
const IMG = (n, s) => "assets/real/" + n + (s ? "-s" : "") + ".webp";
const TYPES = [
 {l:"Restaurant", n:"Karachi Grill", tag:"Fresh desi food, hot at your door", h:"biryani", v:"Order on WhatsApp", i:[["Chicken biryani",450,"biryani"],["Chicken karahi",1400,"karahi"],["Samosa, 4 pieces",200,"samosa"]]},
 {l:"Clothing", n:"Noor Fabrics", tag:"New season pieces, delivered to you", h:"dresses", v:"Order on WhatsApp", i:[["Silk saree",6500,"saree"],["Linen shirt",2800,"rack"],["Summer dress",3200,"dresses"]]},
 {l:"Clinic", n:"Shifa Clinic", tag:"Book your visit in a minute", h:"doctor", v:"Book on WhatsApp", b:1, i:[["General check-up",1500,"doctor"],["Dental visit",2000,"dentist"],["Scan review",1800,"scan"]]},
 {l:"Salon", n:"Zara Salon", tag:"Your chair is ready when you are", h:"hair", v:"Book on WhatsApp", b:1, i:[["Hair styling",1200,"hair"],["Hair colour",4500,"chairs"],["Beard trim",600,"barber"]]},
 {l:"Property", n:"Skyline Estates", tag:"Homes you can visit this week", h:"villa", v:"Request a viewing", b:1, i:[["Modern villa with pool",0,"villa"],["Family house",0,"house"],["Garden home",0,"home"]]},
 {l:"Grocery", n:"Madina Mart", tag:"Fresh today, at your door today", h:"produce", v:"Order on WhatsApp", i:[["Vegetable box",900,"produce"],["Fresh bread",250,"bread"],["Weekly grocery pack",4500,"aisle"]]}
];
soon(() => {
 let t = 0, q = [1,0,0], photo = "";
 const nm = () => $("y-name").value.trim() || TYPES[t].n, city = () => $("y-city").value.trim() || "Lahore";
 const rs = n => "Rs " + n.toLocaleString("en-US"), clock = () => new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
 const names = () => { document.querySelectorAll("#try [data-nm]").forEach(e => e.textContent = nm()); document.querySelectorAll("#try [data-city]").forEach(e => e.textContent = city()); };
 const hero = () => document.querySelectorAll("#try [data-hero]").forEach(e => { e.src = photo || IMG(TYPES[t].h); });
 const total = () => TYPES[t].i.reduce((a, x, i) => a + x[1] * q[i], 0);
 const bar = () => { const n = q.reduce((a, b) => a + b, 0), s = total(); $("y-ord").disabled = !n; $("y-ord").textContent = n ? TYPES[t].v + (s ? " · " + rs(s) : "") : "Tap an item to start"; };
 const items = () => {
  $("y-its").innerHTML = TYPES[t].i.map((x, i) => `<div class="itm"><img src="${IMG(x[2],1)}" alt="" width="56" height="48" loading="lazy" decoding="async"><div><b>${esc(x[0])}</b><span>${x[1] ? rs(x[1]) : "Free viewing"}</span></div><button type="button" data-i="${i}" aria-label="${TYPES[t].b ? "Choose" : "Add"} ${esc(x[0])}"></button></div>`).join("");
  marks();
 };
 const marks = () => { $("y-its").querySelectorAll("button").forEach((b, i) => { b.className = q[i] ? "on" : ""; b.textContent = q[i] ? (TYPES[t].b ? "✓" : q[i]) : "+"; }); bar(); };
 const say = (txt, me) => { const p = document.createElement("p"), s = document.createElement("small"); if (me) p.className = "me2"; p.textContent = txt; s.textContent = clock(); p.append(s); $("y-chat").append(p); while ($("y-chat").children.length > 4) $("y-chat").firstChild.remove(); $("y-chat").scrollTop = 1e5; };
 let wait;
 const send = () => {
  const T = TYPES[t], s = total(), L = T.i.map((x, i) => q[i] ? (T.b ? "" : q[i] + " × ") + x[0] : "").filter(Boolean);
  say((T.b ? "New booking from your website" : "New order from your website") + "\n" + L.join("\n") + (T.b ? "\nTomorrow, 5:00 PM" : "") + (s ? "\nTotal: " + rs(s) : "") + "\nAyesha, " + city());
  clearTimeout(wait); wait = setTimeout(() => say("Thank you Ayesha! " + (T.b ? "Your booking is confirmed." : "Your order is confirmed.") + "\n" + nm(), 1), 700);
 };
 const type = i => { t = i; q = [1,0,0]; clearTimeout(wait); $("y-chat").replaceChildren(); document.querySelectorAll("#try [data-tag]").forEach(e => e.textContent = TYPES[t].tag); $("y-types").querySelectorAll("button").forEach((b, k) => b.setAttribute("aria-pressed", k === t)); $("y-name").placeholder = "e.g. " + TYPES[t].n; names(); hero(); items(); send(); };
 $("y-types").innerHTML = TYPES.map((x, i) => `<button type="button" data-i="${i}">${x.l}</button>`).join("");
 $("y-types").addEventListener("click", e => { const b = e.target.closest("button"); if (b) type(+b.dataset.i); });
 ["y-name","y-city"].forEach(i => $(i).addEventListener("input", names));
 $("y-its").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; const i = +b.dataset.i; if (TYPES[t].b) q = q.map((_, k) => +(k === i)); else q[i] = (q[i] + 1) % 6; marks(); });
 $("y-ord").addEventListener("click", () => { send(); const c = $("y-wa").parentNode, r = c.parentNode; if (r.scrollWidth > r.clientWidth + 4) r.scrollTo({ left: c.offsetLeft, behavior: "smooth" }); });
 $("y-photo").addEventListener("change", e => { const f = e.target.files[0]; if (!f || !/^image\//.test(f.type)) return; if (photo) URL.revokeObjectURL(photo); photo = URL.createObjectURL(f); hero(); $("y-pt").textContent = "Change photo"; });
 $("y-go").addEventListener("click", () => mubexoForm(`I tried the preview on your website. I'd like a website like this.\nBusiness type: ${TYPES[t].l}\nCity: ${$("y-city").value.trim() || "-"}`, $("y-name").value.trim()));
 const r = $("ba-r"), box = $("ba"); r.addEventListener("input", () => box.style.setProperty("--x", r.value + "%"));
 /* photos are fetched only when the section is near */
 const go = () => type(0);
 if ("IntersectionObserver" in window) { const o = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { o.disconnect(); go(); } }, { rootMargin: "500px 0px" }); o.observe($("try")); } else go();
});

/* ===== who I build for ===== */
const BIZ = [
 ["Restaurants & food","dining","People in a busy restaurant",1,"website",[["Menu website","Your dishes, photos and prices on one link"],["WhatsApp ordering","Orders arrive ready to cook, with the total"],["Table booking","Date, time and guests in one short form"]]],
 ["Clothing & fashion","dresses","Clothes on rails in a boutique",2,"store",[["Online store","Sizes, cart and checkout"],["Lookbook","Your new pieces, shown big"],["WhatsApp catalog","Share one link instead of fifty photos"]]],
 ["Real estate","house","Family house with a garden and pool",3,"estate",[["Satellite property map","Buyers zoom from the city to the plot"],["3D city model","Fly the camera to any tower"],["Listing site","Filters and viewing requests"]]],
 ["Clinics & salons","hair","Hairdresser working with a client",3,"booking",[["Booking system","Service, date and time, day or night"],["Reminders","A WhatsApp message before every visit"],["Client records","History and notes in one place"]]],
 ["Shops & wholesale","counter","Shop owner serving a customer at the counter",3,"inventory",[["Inventory","Live stock and low-stock alerts"],["Orders","Every order tracked from new to delivered"],["Sales dashboard","Today, this week and this month"]]],
 ["Creators & sellers","desk","Laptop on a work desk",7,"planner",[["Digital products","Ready to upload and sell"],["Planners","Printable or interactive, in your brand"],["Notion systems","Your work and sales in one place"]]]
];
soon(() => {
 let b = 0;
 const draw = () => { const x = BIZ[b]; $("b-tabs").querySelectorAll("button").forEach((e, k) => e.setAttribute("aria-pressed", k === b));
  $("b-img").src = IMG(x[1]); $("b-img").alt = x[2]; $("b-t").textContent = x[0]; $("b-l").innerHTML = x[5].map(s => `<li><b>${esc(s[0])}</b><span>${esc(s[1])}</span></li>`).join(""); price(); };
 const price = () => { const p = PRICES[BIZ[b][3]]; $("b-p").innerHTML = `${esc(p[0])} from <b>${fmt(p)}</b>`; };
 $("b-tabs").innerHTML = BIZ.map((x, i) => `<button type="button" data-i="${i}">${esc(x[0])}</button>`).join("");
 $("b-tabs").addEventListener("click", e => { const q = e.target.closest("button"); if (q) { b = +q.dataset.i; draw(); } });
 $("b-go").addEventListener("click", () => mubexoForm("My business: " + BIZ[b][0] + "\nI'm interested in: " + BIZ[b][5].map(s => s[0]).join(", ")));
 $("b-see").addEventListener("click", () => { const w = document.querySelector(`.wk video[src$="/${BIZ[b][4]}.mp4"]`).closest(".wk"); w.scrollIntoView({ block: "center", inline: "center", behavior: "smooth" }); });
 draw(); ["pkr","usd"].forEach(c => $("cur-" + c).addEventListener("click", price));
});

/* ===== what do I need ===== */
soon(() => {
 const NEED = [["Get more customers","pay",1],["Sell products online","rack",2],["Take bookings","phone",3],["Show my properties","villa",3],["Save time on daily work","desk",4],["Give a special gift","gift",8]];
 const WHEN = ["This week","This month","No rush"], box = $("q-box"); let need = -1, when = -1;
 const draw = () => {
  $("q-n").textContent = need < 0 ? "Question 1 of 2" : when < 0 ? "Question 2 of 2" : "Your match";
  if (need < 0) { $("q-h").textContent = "Not sure what you need?"; box.innerHTML = `<div class="qo">${NEED.map((x, i) => `<button type="button" data-n="${i}"><img src="${IMG(x[1],1)}" alt="" width="320" height="240" loading="lazy" decoding="async"><span>${x[0]}</span></button>`).join("")}</div>`; return; }
  if (when < 0) { $("q-h").textContent = "When do you need it?"; box.innerHTML = `<div class="tb">${WHEN.map((x, i) => `<button type="button" data-w="${i}">${x}</button>`).join("")}</div>`; return; }
  const big = NEED[need][2], quick = when === 0 && big > 0 && big < 4, p = PRICES[quick ? 0 : big];
  $("q-h").textContent = "Start with this";
  box.innerHTML = `<div class="qz"><img src="${IMG(NEED[need][1],1)}" alt="" width="320" height="240"><div><b>${esc(p[0])}</b><div class="pz">from ${fmt(p)}</div><p>${esc(p[1])}</p>${quick ? `<p>It can be ready this week. Add the ${esc(PRICES[big][0].toLowerCase())} after that.</p>` : ""}</div><div class="ac"><button type="button" class="btn g" data-go>Request this quote</button><button type="button" class="lk" data-again>Start again</button></div></div>`;
 };
 box.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.n) need = +b.dataset.n; else if (b.dataset.w) when = +b.dataset.w; else if ("again" in b.dataset) need = when = -1;
  else { mubexoForm(`I need to: ${NEED[need][0].toLowerCase()}\nWhen: ${WHEN[when].toLowerCase()}\nSuggested: ${box.querySelector(".qz b").textContent} (${box.querySelector(".pz").textContent})`); return; }
  draw(); const f = box.querySelector("button"); if (f) f.focus({ preventScroll: true }); });
 draw(); ["pkr","usd"].forEach(c => $("cur-" + c).addEventListener("click", () => { if (when >= 0) draw(); }));
});
})();
