CAFÉ LOUNGE WEBSITE (demo)

OPEN IT
Unzip the folder, then open index.html in Chrome.

CHANGE PHOTOS
Put a new photo in the "images" folder with the SAME file name as the old one.
  garden-main.jpg    big photo at the top
  garden-seats.jpg   garden section
  season-1 to 4.jpg  seasonal photos (square)
  logo.jpg           logo

CHANGE PRICES, DRINKS, HOURS, PHONE OR TEXT
Open data.js with any text editor.

GET ORDERS ON TELEGRAM (now off: orders are NOT sent)
1. In Telegram, create a bot with @BotFather and copy its token.
2. Add the bot to the shop's staff group and find the group's chat ID.
3. At script.google.com, make a new project and paste telegram-alert.gs.
4. Project Settings > Script properties: add BOT_TOKEN and CHAT_ID.
5. Deploy > New deployment > Web app. Run as: Me. Who has access: Anyone.
6. Copy the web app link into orderUrl in data.js, then send a test order.

PUT IT ONLINE
Ask the café owner first: this uses their name, logo and photos.
After they agree, upload the whole folder to a host such as Netlify or GitHub Pages.
The QR code appears at the bottom of the page once it is online.
