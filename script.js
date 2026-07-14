/* =========================================================
   MOBILE CAR SPA — interactions & content
   ========================================================= */
(function () {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const el = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstChild; };

  /* ---------------- REVEAL SYSTEM (defined early so render fns can use it) ---------------- */
  const supportsIO = "IntersectionObserver" in window;
  const io = supportsIO ? new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }) : null;
  function primeAboveFold() {
    $$(".reveal:not(.in)").forEach(r => {
      if (r.getBoundingClientRect().top < window.innerHeight * 0.95) r.classList.add("in");
    });
  }
  function revealScan() {
    primeAboveFold();
    if (io) $$(".reveal:not(.in)").forEach(r => io.observe(r));
    else $$(".reveal:not(.in)").forEach(r => r.classList.add("in"));
  }

  /* ---------------- DATA ---------------- */
  const IMG = "https://images.unsplash.com/";
  const services = [
    { t: "Doorstep Car Wash", ico: "✦", img: `${IMG}photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=700&q=80` },
    { t: "Car Interior Cleaning", ico: "❖", img: `${IMG}photo-1600661653561-629509216228?auto=format&fit=crop&w=700&q=80` },
    { t: "Car Wash & Wax Polish", ico: "✧", img: `${IMG}photo-1605164599901-db5f7dcce9cf?auto=format&fit=crop&w=700&q=80` },
    { t: "Car Scratch Removal", ico: "◆", img: `${IMG}photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=700&q=80` },
    { t: "Exterior Car Detailing", ico: "◈", img: `${IMG}photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=700&q=80` },
    { t: "Interior Car Detailing", ico: "❉", img: `${IMG}photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=700&q=80` },
  ];

  const pricing = {
    hatchback: [
      { name: "Basic Doorstep", price: 999, popular: false, list: ["Doorstep Foam Wash", "Interior Vacuuming", "Tyre Polish", "Floor Mat Cleaning", "Engine Bay Cleaning", "Fragrance & Paper Mat"] },
      { name: "Value Mobile", price: 1499, popular: false, list: ["Basic Package Included", "Seats Foam Cleaning", "Dashboard Polish", "Door Trims Polish", "AC Vents Cleaning"] },
      { name: "Premium Detailing", price: 2999, popular: true, list: ["Basic Package Included", "Value Package Included", "3M Rubbing Polish", "Scratch Removal", "Exterior Waxing"] },
    ],
    sedan: [
      { name: "Basic Doorstep", price: 1299, popular: false, list: ["Doorstep Foam Wash", "Interior Vacuuming", "Tyre Polish", "Floor Mat Cleaning", "Engine Bay Cleaning", "Fragrance & Paper Mat"] },
      { name: "Value Mobile", price: 1899, popular: false, list: ["Basic Package Included", "Seats Foam Cleaning", "Dashboard Polish", "Door Trims Polish", "AC Vents Cleaning"] },
      { name: "Premium Detailing", price: 3799, popular: true, list: ["Basic Package Included", "Value Package Included", "3M Rubbing Polish", "Scratch Removal", "Exterior Waxing"] },
    ],
    luxury: [
      { name: "Basic Doorstep", price: 1699, popular: false, list: ["Doorstep Foam Wash", "Interior Vacuuming", "Tyre Polish", "Floor Mat Cleaning", "Engine Bay Cleaning", "Fragrance & Paper Mat"] },
      { name: "Value Mobile", price: 2499, popular: false, list: ["Basic Package Included", "Seats Foam Cleaning", "Dashboard Polish", "Door Trims Polish", "AC Vents Cleaning"] },
      { name: "Premium Detailing", price: 4999, popular: true, list: ["Basic Package Included", "Value Package Included", "3M Rubbing Polish", "Scratch Removal", "Exterior Waxing"] },
    ],
  };

  const reviews = [
    { n: "Nithya G", av: "N", c: "#7c5cbf", t: "We have taken their service today for both interior and exterior cleaning. I really liked their service. They did their job wonderfully!" },
    { n: "Kannan Viswanathan", av: "K", c: "#12463A", t: "Vinoth done wonderful job. Car looks clean. Please bring membership plans — I'd sign up instantly." },
    { n: "S Ramesh Kumar", av: "R", c: "#B08749", t: "Punctual, professional and the finish is genuinely showroom-grade. No water wastage, no mess left behind." },
    { n: "Steve Suresh", av: "S", c: "#1E6B54", t: "Booked via WhatsApp in under a minute. The team arrived on time with all equipment. Highly recommend for busy folks." },
    { n: "Rajeswar RS", av: "R", c: "#8a6d3b", t: "My car hadn't been detailed in a year. They brought it back to life at my doorstep. Worth every rupee." },
  ];

  const why = [
    { e: "🏠", t: "Ultimate Convenience", d: "We come to your home or office. Skip the waiting lines and save valuable time." },
    { e: "🏆", t: "Unmatched Expertise", d: "Our trained professionals use industry-leading techniques for a flawless finish." },
    { e: "🌿", t: "Eco-Friendly Approach", d: "We use sustainable, water-saving methods and biodegradable products." },
    { e: "💰", t: "Transparent Pricing", d: "No hidden fees or surprise charges. You know exactly what you pay for." },
  ];

  const process = [
    { e: "📱", k: "Step 01", t: "Instant Booking", d: "Book via WhatsApp or our website in under 60 seconds." },
    { e: "🚐", k: "Step 02", t: "Mobile Unit Arrival", d: "Our fully equipped mobile detailing unit arrives at your location." },
    { e: "🧽", k: "Step 03", t: "Doorstep Detailing", d: "We perform a premium, water-efficient wash right at your home." },
    { e: "✨", k: "Step 04", t: "Enjoy Your Shine", d: "Inspect the flawless results and enjoy your showroom finish." },
  ];

  const locations = [
    { n: "OMR", d: "Reliable doorstep car wash near me in Thoraipakkam and Sholinganallur." },
    { n: "Velachery", d: "Premium car wash at home services available across Velachery." },
    { n: "Adyar", d: "Professional mobile car wash near me in Adyar and Besant Nagar." },
    { n: "ECR", d: "Best doorstep car wash experience in Neelankarai and Injambakkam." },
    { n: "Madipakkam", d: "Doorstep detailing and foam wash across Madipakkam and Nanganallur." },
    { n: "Medavakkam", d: "Trusted mobile car spa serving Medavakkam and Keelkattalai." },
    { n: "Alandur", d: "Convenient car wash at home near Alandur and St. Thomas Mount." },
    { n: "Mandaveli", d: "Premium interior detailing across Mandaveli and Mylapore." },
  ];

  const folio = [
    { l: "Foam Wash · BMW", img: `${IMG}photo-1605164599901-db5f7dcce9cf?auto=format&fit=crop&w=700&q=80` },
    { l: "Paint Correction · Benz", img: `${IMG}photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=700&q=80` },
    { l: "Interior Detail · Porsche", img: `${IMG}photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=700&q=80` },
    { l: "Gloss Restore · Jaguar", img: `${IMG}photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=700&q=80` },
    { l: "Doorstep Paint Protection", img: `${IMG}photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=700&q=80` },
    { l: "High-Pressure Rinse · Audi", img: `${IMG}photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=700&q=80` },
  ];

  const faqs = [
    { q: "Does Westen Car Wash require water and electricity from the customer?", a: "Yes. Westen Car Wash requests customers to provide basic water and electricity access at the service location. This allows us to deliver a thorough, high-quality doorstep car wash and detailing service using professional pressure washers, vacuums, and polishing equipment." },
    { q: "Is doorstep car wash by Westen Car Wash safe for car paint and interiors?", a: "Absolutely. We use pH-neutral, premium chemicals and microfiber tools that are gentle on paint, trims and upholstery — while still delivering a deep, professional clean." },
    { q: "How long does a mobile car wash or car detailing service take?", a: "A basic doorstep wash takes around 45–60 minutes. Full detailing packages with polishing and interior deep cleaning typically take 2–3 hours depending on your vehicle's size and condition." },
    { q: "What areas does Westen Car Wash serve in Chennai?", a: "We serve all major residential zones including Velachery, OMR, ECR, Adyar, Medavakkam, Madipakkam, Perungudi, Adambakkam and more. Don't see your area? Just ask — we're expanding fast." },
    { q: "What types of vehicles does Westen Car Wash service?", a: "We service hatchbacks, sedans, SUVs, 7-seaters and luxury/exotic cars. Each package is priced by vehicle category so you always pay a fair, transparent rate." },
  ];

  /* ---------------- RENDER ---------------- */
  // Services
  const sg = $("#servicesGrid");
  services.forEach(s => sg.appendChild(el(`
    <article class="scard reveal" style="--img:url('${s.img}')">
      <span class="scard__icon">${s.ico}</span>
      <h3 class="scard__title">${s.t}</h3>
      <span class="scard__link">View Details <i>→</i></span>
    </article>`)));

  // Pricing
  const pg = $("#pricingGrid");
  function renderPricing(key) {
    pg.innerHTML = "";
    pricing[key].forEach(p => {
      const feat = p.popular ? " plan--featured" : "";
      const badge = p.popular ? `<span class="plan__badge">★ Most Popular</span>` : "";
      const btn = p.popular ? "btn--emerald" : "btn--ghost ghost--dark";
      pg.appendChild(el(`
        <div class="plan${feat}">
          ${badge}
          <span class="plan__name">${p.name}</span>
          <div class="plan__price"><small>₹</small>${p.price.toLocaleString("en-IN")}</div>
          <ul class="plan__list">${p.list.map(i => `<li>${i}</li>`).join("")}</ul>
          <a href="#contact" class="btn ${btn}">Book Now ✆</a>
        </div>`));
    });
  }
  renderPricing("hatchback");
  $$("#priceTabs .tab").forEach(t => t.addEventListener("click", () => {
    $$("#priceTabs .tab").forEach(x => x.classList.remove("is-active"));
    t.classList.add("is-active");
    renderPricing(t.dataset.tab);
  }));

  // Reviews
  const rt = $("#reviewsTrack"), rd = $("#reviewsDots");
  reviews.forEach((r, i) => {
    rt.appendChild(el(`
      <article class="rcard">
        <div class="rcard__top">
          <span class="rcard__av" style="background:${r.c}">${r.av}</span>
          <div>
            <div class="rcard__name">${r.n}</div>
            <div class="rcard__stars">★★★★★</div>
          </div>
          <span class="rcard__verified">✔ Verified</span>
        </div>
        <p class="rcard__text">"${r.t}"</p>
        <p class="rcard__src">Westen Car Wash · Google Review</p>
      </article>`));
    rd.appendChild(el(`<span data-i="${i}" class="${i === 0 ? "on" : ""}"></span>`));
  });
  function scrollReview(i) {
    const card = rt.children[i];
    if (card) rt.scrollTo({ left: card.offsetLeft - (rt.clientWidth - card.clientWidth) / 2, behavior: "smooth" });
  }
  let curRev = 0;
  const setRev = i => { curRev = (i + reviews.length) % reviews.length; scrollReview(curRev);
    $$("#reviewsDots span").forEach((s, k) => s.classList.toggle("on", k === curRev)); };
  $("#revNext").addEventListener("click", () => setRev(curRev + 1));
  $("#revPrev").addEventListener("click", () => setRev(curRev - 1));
  $$("#reviewsDots span").forEach(s => s.addEventListener("click", () => setRev(+s.dataset.i)));

  // Why
  const wg = $("#whyGrid");
  why.forEach(w => wg.appendChild(el(`
    <div class="wcard reveal"><span class="wcard__emoji">${w.e}</span><h3>${w.t}</h3><p>${w.d}</p></div>`)));

  // Process
  const prg = $("#processGrid");
  process.forEach((p, i) => prg.appendChild(el(`
    <div class="pstep reveal">
      <span class="pstep__ghost">0${i + 1}</span>
      <span class="pstep__emoji">${p.e}</span>
      <span class="pstep__k">${p.k}</span>
      <h3>${p.t}</h3><p>${p.d}</p>
    </div>`)));

  // Locations
  const lg = $("#locGrid");
  function renderLoc(filter = "") {
    lg.innerHTML = "";
    const f = locations.filter(l => l.n.toLowerCase().includes(filter.toLowerCase()));
    if (!f.length) { lg.appendChild(el(`<p class="loc__empty">No areas match "${filter}". Request your area below!</p>`)); return; }
    f.forEach(l => lg.appendChild(el(`
      <div class="lcard reveal">
        <span class="lcard__pin">◉</span>
        <h3>${l.n}</h3><p>${l.d}</p>
        <a href="#contact">Book Service →</a>
      </div>`)));
    revealScan();
  }
  renderLoc();
  $("#locSearch").addEventListener("input", e => {
    renderLoc(e.target.value);
    // Search results are user-triggered — show them immediately (don't wait for scroll).
    $$("#locGrid .reveal").forEach(r => r.classList.add("in"));
  });

  // Folio
  const fg = $("#folioGrid");
  folio.forEach((f, i) => {
    const tall = i === 4 ? " fitem--tall" : "";
    fg.appendChild(el(`<figure class="fitem${tall} reveal" data-label="${f.l}" style="--img:url('${f.img}')"></figure>`));
  });

  // FAQ
  const fq = $("#faqList");
  faqs.forEach((f, i) => {
    const item = el(`
      <div class="qa${i === 0 ? " open" : ""}">
        <button class="qa__q">${f.q}<span class="qa__ico">+</span></button>
        <div class="qa__a"><p>${f.a}</p></div>
      </div>`);
    fq.appendChild(item);
  });
  $$("#faqList .qa").forEach(qa => {
    const a = $(".qa__a", qa);
    if (qa.classList.contains("open")) a.style.maxHeight = a.scrollHeight + "px";
    $(".qa__q", qa).addEventListener("click", () => {
      const open = qa.classList.contains("open");
      $$("#faqList .qa").forEach(o => { o.classList.remove("open"); $(".qa__a", o).style.maxHeight = 0; });
      if (!open) { qa.classList.add("open"); a.style.maxHeight = a.scrollHeight + "px"; }
    });
  });

  /* ---------------- BEFORE / AFTER ---------------- */
  const range = $("#baRange"), before = $("#baBefore"), handle = $("#baHandle");
  function setBA(v) { before.style.width = v + "%"; handle.style.left = v + "%"; }
  range.addEventListener("input", e => setBA(e.target.value));
  setBA(50);

  /* ---------------- NAV ---------------- */
  const nav = $("#nav"), links = $("#navLinks"), toggle = $("#navToggle");
  const onScroll = () => {
    nav.classList.toggle("scrolled", window.scrollY > 40);
    $("#toTop").classList.toggle("show", window.scrollY > 600);
  };
  window.addEventListener("scroll", onScroll); onScroll();
  const backdrop = $("#navBackdrop");
  function setMenu(open) {
    links.classList.toggle("open", open);
    nav.classList.toggle("menu-open", open);
    if (backdrop) backdrop.classList.toggle("show", open);
    document.body.classList.toggle("menu-lock", open);
  }
  toggle.addEventListener("click", () => setMenu(!links.classList.contains("open")));
  $$("#navLinks a").forEach(a => a.addEventListener("click", () => setMenu(false)));
  if (backdrop) backdrop.addEventListener("click", () => setMenu(false));
  document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
  $("#toTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* ---------------- REVEAL (kick-off, after all content is rendered) ---------------- */
  revealScan();
  window.addEventListener("load", primeAboveFold);
  // Safety net: never leave content hidden if the observer misfires.
  setTimeout(() => $$(".reveal:not(.in)").forEach(r => r.classList.add("in")), 700);
})();
