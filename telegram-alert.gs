// Café Lounge order alerts: Google Apps Script
// Setup: Project Settings > Script properties: add BOT_TOKEN and CHAT_ID. Never put them in the website files.
// Pause ordering by hand: add a script property ORDERS_PAUSED with the value yes. Delete it to start again.
// After you change this code: Deploy > Manage deployments > pencil icon > Version: New version > Deploy.

const LIMITS = {
  phoneMax: 3,         // orders from one phone number ...
  phoneWindowMin: 30,  // ... within this many minutes
  globalMax: 30,       // orders from everybody together ...
  globalWindowMin: 10, // ... within this many minutes. Above that, ordering pauses by itself
  pauseMin: 15,        // how long the automatic pause lasts
  dupWindowMin: 2,     // the same order again within this time is ignored (double tap)
  maxLines: 12,        // different drinks in one order
  maxQty: 20,          // cups of one drink
  maxCups: 40          // cups in one order
};
const LINK = /https?:|www\.|t\.me|tg:/i;

function doPost(e) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return reply(false, "busy");
  try {
    return handle(e);
  } catch (err) {
    return reply(false, "error");
  } finally {
    lock.releaseLock();
  }
}

function handle(e) {
  const props = PropertiesService.getScriptProperties();
  const cache = CacheService.getScriptCache();
  if (String(props.getProperty("ORDERS_PAUSED") || "").trim().toLowerCase() === "yes" || cache.get("paused")) {
    return reply(false, "paused");
  }
  let data;
  try { data = JSON.parse(e.postData.contents); } catch (x) { return reply(false, "invalid"); }
  if (!data || typeof data !== "object") return reply(false, "invalid");
  if (data.trap) return reply(true); // a bot filled the hidden field: pretend it worked, send nothing

  const order = check(data);
  if (!order) return reply(false, "invalid");

  const now = Date.now(), minute = 60000;
  const recent = (key, ms) => JSON.parse(cache.get(key) || "[]").filter(t => now - t < ms);
  const ttl = min => Math.min(21600, min * 60 + 60);
  const phoneKey = "p:" + order.phoneKey, dupKey = "d:" + order.phoneKey;

  if (cache.get(dupKey) === order.sig) return reply(true, null, true); // same order just sent

  const byPhone = recent(phoneKey, LIMITS.phoneWindowMin * minute);
  if (byPhone.length >= LIMITS.phoneMax) return reply(false, "rate");

  const all = recent("g", LIMITS.globalWindowMin * minute);
  if (all.length >= LIMITS.globalMax) {
    cache.put("paused", "1", LIMITS.pauseMin * 60);
    send("Warning: " + all.length + " orders in " + LIMITS.globalWindowMin + " minutes. Online ordering is paused for " +
      LIMITS.pauseMin + " minutes. If this is spam, add the script property ORDERS_PAUSED = yes.");
    return reply(false, "paused");
  }

  if (!send(order.message)) return reply(false, "telegram");
  byPhone.push(now); all.push(now);
  cache.put(phoneKey, JSON.stringify(byPhone), ttl(LIMITS.phoneWindowMin));
  cache.put("g", JSON.stringify(all), ttl(LIMITS.globalWindowMin));
  cache.put(dupKey, order.sig, LIMITS.dupWindowMin * 60);
  return reply(true);
}

// Accept only a well-formed order. The message is built here, so nobody can send free text or links.
function check(d) {
  const seen = [];
  const clean = (v, max) => String(v == null ? "" : v).replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
  const text = (v, max) => { const x = clean(v, max); seen.push(x); return x; };

  const customer = text(d.customer, 40);
  const phone = clean(d.phone, 20);
  const digits = phone.replace(/\D/g, "");
  if (!customer || !/^[0-9+ ]+$/.test(phone) || digits.length < 8 || digits.length > 15) return null;
  const where = d.where === "table" ? "table" : "pickup";
  const table = clean(d.table, 6);
  if (where === "table" && !/^[A-Za-z0-9-]{1,6}$/.test(table)) return null;
  if (!Array.isArray(d.lines) || d.lines.length < 1 || d.lines.length > LIMITS.maxLines) return null;

  let cups = 0, total = 0;
  const lines = [];
  for (const l of d.lines) {
    if (!l || typeof l !== "object") return null;
    const qty = Number(l.qty), unit = Number(l.unit);
    if (!Number.isInteger(qty) || qty < 1 || qty > LIMITS.maxQty) return null;
    if (!Number.isInteger(unit) || unit < 0 || unit > 100000) return null;
    const name = text(l.name, 60);
    if (!name) return null;
    const extras = (Array.isArray(l.extras) ? l.extras : []).slice(0, 4).map(x => text(x, 30));
    const temp = l.temp === "Hot" || l.temp === "Iced" ? l.temp : "";
    const sugar = /^\d{1,3}%$/.test(String(l.sugar)) ? String(l.sugar) : "";
    const note = text(l.note, 80);
    cups += qty; total += qty * unit;
    lines.push({ qty: qty, unit: unit, name: name, extras: extras, temp: temp, sugar: sugar, note: note });
  }
  if (cups > LIMITS.maxCups) return null;
  if (seen.some(x => LINK.test(x))) return null;

  const money = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",") + "៛";
  const details = l => [l.temp, l.sugar && "sugar " + l.sugar].concat(l.extras.map(x => "+ " + x), [l.note]).filter(Boolean).join(", ");
  const message = ["New order, Café Lounge", "Name: " + customer, "Phone: " + phone, where === "table" ? "Table: " + table : "Pick up", ""]
    .concat(lines.map(l => l.qty + " × " + l.name + (details(l) ? " (" + details(l) + ")" : "") + " = " + money(l.qty * l.unit)))
    .concat(["", "Total: " + money(total)]).join("\n");

  let phoneKey = digits;
  if (phoneKey.indexOf("855") === 0) phoneKey = "0" + phoneKey.slice(3); // +855 85 855 688 and 085 855 688 are the same phone
  return { message: message, phoneKey: phoneKey, sig: JSON.stringify([where, table, lines]) };
}

function send(text) {
  const p = PropertiesService.getScriptProperties();
  const res = UrlFetchApp.fetch("https://api.telegram.org/bot" + p.getProperty("BOT_TOKEN") + "/sendMessage", {
    method: "post",
    payload: { chat_id: p.getProperty("CHAT_ID"), text: text },
    muteHttpExceptions: true
  });
  return res.getResponseCode() === 200;
}

function reply(ok, error, duplicate) {
  const out = { ok: ok };
  if (error) out.error = error;
  if (duplicate) out.duplicate = true;
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}
