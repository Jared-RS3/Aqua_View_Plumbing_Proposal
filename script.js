/* ============================================================
   DAYBREAK PROPOSAL · Aqua View Plumbing
   Reference: DB-AVP-002 · V2

   One data layer. No price, hour count or date is typed into
   the HTML — change a number here and the ledger, the total
   and the payment split all re-total together.
   ============================================================ */

const proposalData = {
  clientName:   "Daniel Klopper",
  clientBiz:    "Aqua View Plumbing",
  proposalDate: "24 August 2026",
  validUntil:   "7 September 2026",
  startDate:    "1 September 2026",
  deliveryDate: "19 September 2026",
  hourlyRate:   700,          // post-launch support rate
  companyName:  "Daybreak",
  email:        "contact@daybreaktechinnovations.com",
  website:      "daybreaktech.agency",
  location:     "Cape Town, South Africa",
  docRef:       "DB-AVP-002 · V2",
  clientPhone:  "082 594 7531",
  clientEmail:  "info@aquaviewplumbing.co.za",
  clientDomain: "aquaviewplumbing.co.za",
};

const buildRate = 800;        // build hours x this = the fee

/* ---- Scope. [name, hours, description] ------------------- */

const scope = [
  ["Website Design & Build", 9,
   "Home, services, service area and contact — built mobile-first, in the gold and navy you already trade under, with tap-to-call and WhatsApp on every screen."],
  ["Enquiry & Lead System", 3.5,
   "A form that captures name, number, suburb and the job, saved to a lead table you can sort, and emailed to you the moment it lands."],
  ["Launch & Handover", 2.5,
   "Domain pointed, SSL live, the site linked to your Google Business Profile, and a short walkthrough of how it all works."],
];

/* Third-party running costs. Not our fees — provider prices,
   in the client's own name. */

const runningCosts = [
  ["Domain registration", "ANNUAL",
   "A .co.za domain, renewed annually in your name.", 150],
  ["Website hosting", "MONTHLY",
   "A site of this size runs on a free tier, with automatic SSL.", 0],
  ["Lead table & notifications", "MONTHLY",
   "Free at the volumes a plumbing business generates.", 0],
];

/* ---- Derivation ------------------------------------------ */

const totalHours  = scope.reduce((t, [, h]) => t + h, 0);
const quotedTotal = totalHours * buildRate;
const deposit     = quotedTotal / 2;
const balance     = quotedTotal - deposit;

const runningAnnual = runningCosts.reduce(
  (t, [, period, , amount]) => t + (period === "MONTHLY" ? amount * 12 : amount), 0);

const money = n => "R" + Math.round(n).toLocaleString("en-US");
const hrs   = n => (n % 1 === 0 ? n : n.toFixed(1)) + (n === 1 ? " hr" : " hrs");

const fills = {
  "client-name":     proposalData.clientName,
  "client-biz":      proposalData.clientBiz,
  "client-phone":    proposalData.clientPhone,
  "client-email":    proposalData.clientEmail,
  "client-domain":   proposalData.clientDomain,
  "proposal-date":   proposalData.proposalDate,
  "valid-until":     proposalData.validUntil,
  "start-date":      proposalData.startDate,
  "delivery-date":   proposalData.deliveryDate,
  "doc-ref":         proposalData.docRef,
  "company-name":    proposalData.companyName,
  "company-email":   proposalData.email,
  "company-website": proposalData.website,
  "company-location":proposalData.location,

  "build-rate":      money(buildRate),
  "hourly-rate":     money(proposalData.hourlyRate),
  "total-hours":     hrs(totalHours),
  "quoted-total":    money(quotedTotal),
  "deposit":         money(deposit),
  "balance":         money(balance),
  "running-annual":  "±" + money(runningAnnual),
};

/* ============================================================
   RENDER
   ============================================================ */

function applyFills(){
  document.querySelectorAll("[data-fill]").forEach(el => {
    const key = el.getAttribute("data-fill");
    if (key in fills) el.textContent = fills[key];
  });
}

function row(name, desc, hours, fee, cls){
  return `<div class="cost-row${cls ? " " + cls : ""}">
      <div class="cr-main">
        <span class="cr-name">${name}</span>
        ${desc ? `<span class="cr-desc">${desc}</span>` : ""}
      </div>
      <span class="cr-hours figure">${hours}</span>
      <span class="cr-fee figure">${fee}</span>
    </div>`;
}

function renderScope(){
  const host = document.querySelector("[data-scope]");
  if (!host) return;

  let html = scope.map(([name, h, desc]) =>
    row(name, desc, hrs(h), money(h * buildRate))
  ).join("");

  html += row("Total", "", `${hrs(totalHours)} &times; ${money(buildRate)}`,
              money(quotedTotal), "total");

  host.innerHTML = html;
}

function renderRunning(){
  const host = document.querySelector("[data-running]");
  if (!host) return;

  let html = runningCosts.map(([name, period, desc, amount]) =>
    row(name, desc, period, amount === 0 ? "Free" : "±" + money(amount))
  ).join("");

  html += row("What it costs to stay online", "", "ANNUAL",
              "±" + money(runningAnnual), "total");
  host.innerHTML = html;
}

/* ============================================================
   NAVIGATION
   ============================================================ */

function initChrome(){
  const pages    = [...document.querySelectorAll(".proposal-page")];
  const total    = pages.length;
  const sidenav  = document.querySelector(".sidenav");
  const tbTitle  = document.querySelector(".tb-title");
  const tbCount  = document.querySelector(".tb-count");
  const progress = document.querySelector(".progress");
  const pad      = n => String(n).padStart(2, "0");

  /* Page numbers are written here, so adding or removing a
     page never means renumbering by hand. */
  pages.forEach((p, i) => {
    const num = p.querySelector(".page-num");
    if (num) num.textContent = `${pad(i + 1)} / ${pad(total)}`;
  });

  pages.forEach((p, i) => {
    const btn = document.createElement("button");
    btn.className = "sn-item";
    btn.type = "button";
    btn.setAttribute("aria-label", p.dataset.title || `Page ${i + 1}`);
    const n = p.dataset.num ? `<span class="sn-num">${p.dataset.num}</span>` : "";
    btn.innerHTML = `<i class="sn-tick"></i><span class="sn-label">${n}${p.dataset.title || ""}</span>`;
    btn.addEventListener("click", () => p.scrollIntoView({behavior:"smooth", block:"start"}));
    sidenav.appendChild(btn);
  });
  const items = [...sidenav.children];

  let current = 0;
  const setActive = i => {
    current = i;
    items.forEach((it, k) => it.classList.toggle("active", k === i));
    tbTitle.textContent = pages[i].dataset.title || "";
    tbCount.textContent = `${pad(i + 1)} / ${pad(total)}`;
  };
  setActive(0);

  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) setActive(pages.indexOf(e.target)); });
  }, {rootMargin:"-45% 0px -45% 0px"});
  pages.forEach(p => spy.observe(p));

  if (window.matchMedia("(prefers-reduced-motion: no-preference)").matches){
    const rev = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        [...e.target.children].forEach((c, k) => { c.style.transitionDelay = (k * 55) + "ms"; });
        e.target.classList.add("revealed");
        rev.unobserve(e.target);
      });
    }, {threshold:0.12});
    document.querySelectorAll(".page-inner,.split-dark,.split-light").forEach(el => rev.observe(el));
  } else {
    document.querySelectorAll(".page-inner,.split-dark,.split-light")
      .forEach(el => el.classList.add("revealed"));
  }

  const onScroll = () => {
    const max = document.body.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
  };
  window.addEventListener("scroll", onScroll, {passive:true});
  onScroll();

  const go = i => {
    const t = Math.max(0, Math.min(total - 1, i));
    pages[t].scrollIntoView({behavior:"smooth", block:"start"});
  };
  document.querySelector(".tb-prev").addEventListener("click", () => go(current - 1));
  document.querySelector(".tb-next").addEventListener("click", () => go(current + 1));
  document.querySelector(".tb-print").addEventListener("click", () => window.print());

  document.addEventListener("keydown", e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    switch (e.key){
      case "ArrowDown": case "ArrowRight": case "PageDown":
        e.preventDefault(); go(current + 1); break;
      case "ArrowUp": case "ArrowLeft": case "PageUp":
        e.preventDefault(); go(current - 1); break;
      case "Home": e.preventDefault(); go(0); break;
      case "End":  e.preventDefault(); go(total - 1); break;
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  applyFills();
  renderScope();
  renderRunning();
  initChrome();
});
