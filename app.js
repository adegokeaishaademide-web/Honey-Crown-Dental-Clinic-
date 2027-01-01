(function () {
  const $ = s => document.querySelector(s), { services, money, whatsapp } = window.HC;
  const wa = text => `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`;
  const price = s => s.price == null ? "Price on Request" : money(s.price);
  const select = $("#service"), form = $("#form"), status = $("#status");

  services.forEach(s => {
    select.add(new Option(s.name, s.id));
    const cost = s.price == null ? "Price: To be confirmed." : `Advertised price: ${money(s.price)}${s.note ? ` (${s.note})` : ""}.`;
    const msg = `Hello Honey Crown Dental Clinic.\n\nI visited your website and I am interested in booking an appointment for ${s.name}.\n\n${cost}\n\nKindly let me know your available appointment dates and the next steps.\n\nThank you.`;
    $("#cards").insertAdjacentHTML("beforeend", `<article class="card rv">
      <div class="ph"><i class="fa-solid fa-${s.icon}" aria-hidden="true"></i><span>${s.name}</span><img src="images/service-${s.id}.jpg" alt="${s.name}" loading="lazy" onerror="this.remove()"></div>
      <div class="body"><h3>${s.name}</h3><p>${s.desc}</p>
      <p class="price${s.price == null ? " ask" : ""}">${price(s)}${s.note ? `<small>${s.note}</small>` : ""}</p>
      <a class="btn gold" href="${wa(msg)}" target="_blank" rel="noopener noreferrer">Book This Service</a>
      <a class="alt" href="#book" data-service="${s.id}">Request by form instead</a></div></article>`);
    $("#prices").insertAdjacentHTML("beforeend", `<li><span>${s.name}${s.note ? `<small>${s.note}</small>` : ""}</span><b>${price(s)}</b></li>`);
  });
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-service]");
    if (a) { select.value = a.dataset.service; form.hidden = false; $("#done").hidden = true; }
  });

  // Mobile menu
  const burger = $("#burger"), menu = $("#menu");
  const toggle = open => { menu.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); burger.setAttribute("aria-label", open ? "Close menu" : "Open menu"); };
  burger.onclick = () => toggle(!menu.classList.contains("open"));
  menu.addEventListener("click", e => e.target.closest("a") && toggle(false));
  document.addEventListener("keydown", e => e.key === "Escape" && toggle(false));

  // Keep the floating button off the keyboard and form fields
  form.addEventListener("focusin", () => document.body.classList.add("typing"));
  form.addEventListener("focusout", () => document.body.classList.remove("typing"));

  form.elements.date.min = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Lagos" }).format(new Date());

  let sending = false, requestId = null;
  form.addEventListener("input", () => { requestId = null; });
  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (sending) return;
    form.classList.add("tried");
    status.textContent = "";
    if (!form.checkValidity()) { status.textContent = "Please complete the highlighted fields correctly."; form.querySelector(":invalid").focus(); return; }
    const data = Object.fromEntries(new FormData(form));
    data.requestId = requestId = requestId || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const button = form.querySelector("button[type=submit]");
    sending = true; button.disabled = true; button.textContent = "Sending…";
    try {
      const r = await fetch("/api/appointment", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data), signal: AbortSignal.timeout(15000) });
      const out = await r.json();
      if (!r.ok || !out.ok) throw new Error(out.error);
      const s = services.find(x => x.id === data.service);
      // Deliberately excludes the free-text message, phone and email from the link
      $("#continue").href = wa(`Hello Honey Crown Dental Clinic.\n\nI have sent an appointment request.\nName: ${data.name}\nService: ${s.name}\nPreferred date: ${data.date}\nPreferred time: ${data.time}\n\nThank you.`);
      form.reset(); form.classList.remove("tried"); requestId = null;
      form.hidden = true; $("#done").hidden = false; $("#done").focus();
    } catch (err) {
      status.innerHTML = `Sorry, your request was not sent. Please try again, call <a href="tel:+2349155119960">09155119960</a> or <a href="${wa("Hello Honey Crown Dental Clinic. I would like to book an appointment.")}" target="_blank" rel="noopener noreferrer">message us on WhatsApp</a>.`;
    } finally { sending = false; button.disabled = false; button.textContent = "Send Appointment Request"; }
  });

  // Gallery lightbox
  const box = $("#box");
  document.querySelectorAll(".tile").forEach(t => t.onclick = () => {
    box.querySelector("div").replaceChildren(t.querySelector(".ph").cloneNode(true));
    box.querySelector("p").textContent = t.dataset.caption;
    box.showModal();
  });
  box.onclick = e => { if (e.target === box || e.target.closest("dialog>button")) box.close(); };

  // Scroll reveal (only hides things below the screen)
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(list => list.forEach(x => { if (x.isIntersecting) { x.target.classList.remove("wait"); io.unobserve(x.target); } }));
    document.querySelectorAll(".rv").forEach(el => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add("wait"); io.observe(el); } });
  }
})();
