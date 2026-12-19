(() => {
  const C = window.CAFE, $ = (s, r = document) => r.querySelector(s), $$ = s => document.querySelectorAll(s);
  const store = {
    get(k, box = localStorage) { try { return box.getItem(k); } catch { return null; } },
    set(k, v, box = localStorage) { try { box.setItem(k, v); } catch {} }
  };
  const asked = new URLSearchParams(location.search).get("lang");
  let lang = (asked || store.get("lang")) === "km" ? "km" : "en";
  let cart = [];
  try { cart = JSON.parse(store.get("cart", sessionStorage)) || []; } catch {}

  const MORE = {
    en: {
      wait: "Please wait {s} seconds before you send another order.",
      tooMany: "Too many orders from this phone number. Please wait a few minutes, or call {p}.",
      paused: "Online ordering is paused right now. Please call {p}.",
      invalid: "We could not check this order. Please look at it again, or call {p}."
    },
    km: {
      wait: "សូមរង់ចាំ {s} វិនាទី មុនផ្ញើការកុម្ម៉ង់ម្ដងទៀត។",
      tooMany: "មានការកុម្ម៉ង់ច្រើនពេកពីលេខទូរស័ព្ទនេះ។ សូមរង់ចាំបន្តិច ឬហៅ {p}។",
      paused: "ការកុម្ម៉ង់តាមអ៊ីនធឺណិតឈប់បណ្ដោះអាសន្ន។ សូមហៅ {p}។",
      invalid: "មិនអាចពិនិត្យការកុម្ម៉ង់នេះបានទេ។ សូមមើលម្ដងទៀត ឬហៅ {p}។"
    }
  };
  for (const l of ["en", "km"]) C.text[l] = Object.assign({}, MORE[l], C.text[l]);
  const COOLDOWN = 60000; // one order per minute from the same browser
  const t = (k, s = "") => C.text[lang][k].replace("{p}", C.phone).replace("{n}", C.reviewCount).replace("{s}", s);
  const money = n => n.toLocaleString("en-US") + "៛";
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const dlg = $("#dlg");

  function render() {
    document.documentElement.lang = lang;
    $$("[data-t]").forEach(e => e.textContent = t(e.dataset.t));
    $$("[data-v]").forEach(e => e.textContent = C[e.dataset.v]);
    $(".demo").hidden = !C.demo;
    $$('a[href^="index.html"], a[href^="menu.html"]').forEach(a => a.href = a.getAttribute("href").split("?")[0] + "?lang=" + lang);
    if ($("#season")) $("#season").hidden = !C.showSeason;
    if ($("#menu")) renderMenu();
    $("header") && document.documentElement.style.setProperty("--head", $("header").offsetHeight + "px");
  }

  function links() {
    const q = encodeURIComponent(C.mapPlace);
    const url = {
      directions: "https://www.google.com/maps/dir/?api=1&destination=" + q,
      reviews: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Café Lounge " + C.mapPlace),
      map: "https://maps.google.com/maps?q=" + q + "&z=17&output=embed",
      call: "tel:" + C.phone.replace(/\s/g, ""),
      delivery: C.deliveryUrl
    };
    $$("[data-link]").forEach(e => {
      const u = url[e.dataset.link];
      if (!u) return void (e.hidden = true);
      e[e.tagName === "IFRAME" ? "src" : "href"] = u;
    });
  }

  function morse() {
    const box = $("#morse"); if (!box) return;
    let n = 0;
    box.className = "morse";
    box.innerHTML = [".....", "-....", "....-"].map(row => '<div class="row">' +
      [...row].map(c => `<i class="${c === "-" ? "dash" : ""}" style="--n:${n++}"></i>`).join("") + "</div>").join("");
  }

  function qr() {
    if (!location.protocol.startsWith("http")) return;
    const code = qrcode(0, "M");
    code.addData(new URL("menu.html", location.href.split("?")[0]).href);
    code.make();
    $("#qr").innerHTML = code.createSvgTag({ scalable: true, margin: 0 });
    $("#qr").hidden = false; $("#qrWait").remove();
  }

  /* ---------- menu and order ---------- */
  function renderMenu() {
    $("#chips").innerHTML = C.menu.map(s => `<a href="#${s.id}">${esc(s[lang])}</a>`).join("");
    $("#menu").innerHTML = C.menu.map((s, i) => `<section class="series" id="${s.id}" style="padding:0"><h2>${esc(s[lang])}</h2><ul>` +
      s.items.map((d, j) => `<li class="item"><span class="name">${esc(d[0])}${d[2] ? `<small>${t("hotIced")}</small>` : ""}</span>
        <span class="lead"></span><span class="price">${money(d[1])}</span>
        <button type="button" class="add" data-s="${i}" data-d="${j}" aria-label="${esc(t("add") + ": " + d[0])}">+</button></li>`).join("") +
      "</ul></section>").join("");
    $("#extras").innerHTML = `<h3>${t("addons")}</h3><p>${Object.values(C.addons).map(a => esc(a.name) + " " + money(a.price)).join(", ")}</p>
      <h3 style="margin-top:16px">${t("sugar")}</h3><p>${C.sugar.join(", ")}</p>`;
    renderBar();
  }

  const lineTotal = l => l.unit * l.qty;
  const total = () => cart.reduce((sum, l) => sum + lineTotal(l), 0);

  function renderBar() {
    const n = cart.reduce((sum, l) => sum + l.qty, 0);
    $("#cartbar").hidden = !n;
    document.body.classList.toggle("has-cart", !!n);
    $("#cartbar").innerHTML = `<span>${t("view")} (${n} ${t(n === 1 ? "cup" : "cups")})</span><span>${money(total())}</span>`;
    store.set("cart", JSON.stringify(cart), sessionStorage);
  }

  const head = title => `<button type="button" class="close" value="close">${t("close")}</button><h2>${title}</h2>`;
  const choice = (type, name, value, label, on) =>
    `<label><input type="${type}" name="${name}" value="${value}" ${on ? "checked" : ""}><span>${label}</span></label>`;
  const group = (title, body) => `<fieldset><legend>${title}</legend><div class="opts">${body}</div></fieldset>`;

  function openDrink(series, d) {
    const [name, price, both] = d;
    dlg.innerHTML = head(esc(name)) + "<form>" +
      (both ? group(t("hotIced"), choice("radio", "temp", "Hot", t("hot")) + choice("radio", "temp", "Iced", t("iced"), true)) : "") +
      group(t("sugar"), C.sugar.map(s => choice("radio", "sugar", s, s, s === "100%")).join("")) +
      (series.addons.length ? group(t("addons"), series.addons.map(k => choice("checkbox", "addon", k, esc(C.addons[k].name) + " +" + money(C.addons[k].price))).join("")) : "") +
      `<label class="field">${t("qty")}<input name="qty" type="number" inputmode="numeric" min="1" max="20" value="1" required></label>
       <label class="field">${t("note")}<input name="note" maxlength="80"></label>
       <button class="solid wide"></button></form>`;
    const form = $("form", dlg), btn = $(".wide", dlg);
    const read = () => {
      const f = new FormData(form), add = f.getAll("addon");
      return { name, temp: f.get("temp") || "", sugar: f.get("sugar"), extras: add.map(k => C.addons[k].name),
        qty: Math.min(20, Math.max(1, parseInt(f.get("qty")) || 1)), note: f.get("note").trim(),
        unit: price + add.reduce((s, k) => s + C.addons[k].price, 0) };
    };
    const update = () => btn.textContent = `${t("add")} (${money(lineTotal(read()))})`;
    form.oninput = update; update();
    form.onsubmit = e => { e.preventDefault(); cart.push(read()); dlg.close(); renderBar(); };
    dlg.showModal();
  }

  const details = l => [l.temp, "sugar " + l.sugar, ...l.extras.map(x => "+ " + x), l.note].filter(Boolean).join(", ");

  function openCart() {
    if (!cart.length) { dlg.innerHTML = head(t("yourOrder")) + `<p>${t("empty")}</p>`; return; }
    const keep = $("#orderForm") ? Object.fromEntries(new FormData($("#orderForm"))) : {};
    dlg.innerHTML = head(t("yourOrder")) + `<ul class="lines">` + cart.map((l, i) =>
      `<li><div>${l.qty} × ${esc(l.name)}<small>${esc(details(l))}</small><button type="button" data-remove="${i}">${t("remove")}</button></div><span>${money(lineTotal(l))}</span></li>`).join("") +
      `</ul><p class="total"><span>${t("total")}</span><span>${money(total())}</span></p>
      <form id="orderForm">
        <label class="field">${t("name")}<input name="customer" maxlength="40" autocomplete="name" required></label>
        <label class="field">${t("phone")}<input name="phone" type="tel" maxlength="20" autocomplete="tel" pattern="[0-9+ ]{8,20}" required></label>
        ${group(t("where"), choice("radio", "where", "pickup", t("pickup"), keep.where !== "table") + choice("radio", "where", "table", t("atTable"), keep.where === "table"))}
        <label class="field" id="tableField">${t("table")}<input name="table" maxlength="6"></label>
        <div aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden"><label>Leave this empty<input name="trap" tabindex="-1" autocomplete="off"></label></div>
        <p style="margin-top:14px">${t("pay")}</p>
        <button class="solid wide">${t("send")}</button>
      </form>`;
    const form = $("#orderForm");
    ["customer", "phone", "table"].forEach(k => form.elements[k].value = keep[k] || "");
    const sync = () => {
      const at = new FormData(form).get("where") === "table";
      $("#tableField").hidden = !at; form.elements.table.required = at;
    };
    form.onchange = sync; sync();
    form.onsubmit = send;
  }

  async function send(e) {
    e.preventDefault();
    const f = new FormData(e.target), btn = $(".wide", dlg);
    const text = ["New order, Café Lounge", "Name: " + f.get("customer"), "Phone: " + f.get("phone"),
      f.get("where") === "table" ? "Table: " + f.get("table") : "Pick up", "",
      ...cart.map(l => `${l.qty} × ${l.name} (${details(l)}) = ${money(lineTotal(l))}`), "", "Total: " + money(total())].join("\n");
    const order = {
      customer: f.get("customer"), phone: f.get("phone"), where: f.get("where"), table: f.get("table") || "", trap: f.get("trap") || "",
      lines: cart.map(l => ({ name: l.name, temp: l.temp, sugar: l.sugar, extras: l.extras, note: l.note, qty: l.qty, unit: l.unit }))
    };
    let result = "demoSent", secs = "";
    if (C.orderUrl) {
      const left = Math.ceil((+store.get("lastOrder") + COOLDOWN - Date.now()) / 1000);
      if (left > 0) { result = "wait"; secs = left; }
      else {
        btn.disabled = true; btn.textContent = t("sending");
        try {
          const res = await fetch(C.orderUrl, { method: "POST", body: JSON.stringify(order) });
          const out = await res.json();
          result = out.ok ? "sent" : ({ rate: "tooMany", paused: "paused", invalid: "invalid" }[out.error] || "failed");
        } catch { result = "failed"; }
        if (result === "sent") store.set("lastOrder", String(Date.now()));
      }
    }
    dlg.innerHTML = head(t("yourOrder")) + `<p role="status">${t(result, secs)}</p><pre>${esc(text)}</pre>` +
      (result === "sent" ? "" : `<button type="button" class="wide" id="copy">${t("copy")}</button>`);
    if (result === "sent") { cart = []; renderBar(); }
    else $("#copy").onclick = async ev => {
      try { await navigator.clipboard.writeText(text); ev.target.textContent = t("copied"); } catch {}
    };
  }

  $(".lang").onclick = () => {
    lang = lang === "en" ? "km" : "en";
    store.set("lang", lang);
    if (asked) history.replaceState(null, "", "?lang=" + lang);
    render();
  };
  if (dlg) {
    $("#menu").onclick = e => {
      const b = e.target.closest(".add");
      if (b) openDrink(C.menu[b.dataset.s], C.menu[b.dataset.s].items[b.dataset.d]);
    };
    $("#cartbar").onclick = () => { dlg.innerHTML = ""; openCart(); dlg.showModal(); };
    dlg.onclick = e => {
      if (e.target.value === "close") return dlg.close();
      if (e.target.dataset.remove !== undefined) { cart.splice(+e.target.dataset.remove, 1); renderBar(); openCart(); }
    };
  }
  if (asked) store.set("lang", lang);
  links(); morse(); render(); qr();
})();
