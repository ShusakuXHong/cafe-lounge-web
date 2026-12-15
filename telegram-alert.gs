// Google Apps Script: receives an order and sends it to the shop's Telegram group.
// Project Settings > Script properties: add BOT_TOKEN and CHAT_ID. Never put them in the website files.
function doPost(e) {
  try {
    const text = String(JSON.parse(e.postData.contents).text || "").slice(0, 2000);
    if (!text) return reply(false);
    const props = PropertiesService.getScriptProperties();
    const res = UrlFetchApp.fetch("https://api.telegram.org/bot" + props.getProperty("BOT_TOKEN") + "/sendMessage", {
      method: "post",
      payload: { chat_id: props.getProperty("CHAT_ID"), text: text },
      muteHttpExceptions: true
    });
    return reply(res.getResponseCode() === 200);
  } catch (err) {
    return reply(false);
  }
}
function reply(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON);
}
