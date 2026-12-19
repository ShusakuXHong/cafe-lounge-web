/* Everything you may want to change is in this file. */
window.CAFE = {
  demo: true,        // false = remove the "demo website" strip (only with the owner's permission)
  orderUrl: "",      // https://script.google.com/macros/s/AKfycbyxXgqY53XpY2jJlV1-XeBJDWcSdfShJk0xbTGEErcx77Rc9SqW9VdZgHIwwCt3k7f9IA/exec
  deliveryUrl: "",   // paste a delivery link to show a "Delivery" button
  phone: "085 855 688",
  hours: "07:00 – 19:00",
  mapPlace: "HWH3+32V Phnom Penh",
  rating: "4.4",
  reviewCount: 89,
  showSeason: true,  // false = hide the seasonal photo section

  sugar: ["0%", "25%", "50%", "100%"],
  addons: {
    shot:   { name: "Extra Shot",     price: 2000 },
    matcha: { name: "Premium Matcha", price: 2000 },
    oat:    { name: "Oat Milk",       price: 2000 }
  },
  // drink = [name, price in riel, true if it can be hot or iced]
  menu: [
    { id: "coffee", en: "Coffee series", km: "ស៊េរីកាហ្វេ", addons: ["shot", "oat"], items: [
      ["Café Lounge", 10000, true], ["Latte Lounge", 10000, true], ["Cappuccino Lounge", 10000, true],
      ["Chocolate Lounge", 10000, true], ["Americano Lounge", 8000, true], ["Mocha Lounge", 10000, true],
      ["Vanilla Latte Lounge", 12000, true], ["Caramel Macchiato Lounge", 12000, true], ["Caramel Latte Lounge", 12000, true] ] },
    { id: "matcha", en: "Matcha series", km: "ស៊េរីម៉ាចា", addons: ["matcha", "oat"], items: [
      ["Iced Pure Matcha", 8000], ["Iced Cold-Whisked Matcha", 10000], ["Matcha Latte", 10000, true],
      ["Iced Chocolate Matcha Latte", 12000], ["Iced Matcha Espresso Fusion", 12000], ["Iced Matcha Coco", 10000] ] },
    { id: "tea", en: "Tea series", km: "ស៊េរីតែ", addons: [], items: [
      ["Lemonade Lounge", 10000], ["Green Tea Lounge", 10000], ["Peachy Lounge", 12000],
      ["Honey Yuzu Lounge", 12000], ["Red Lounge", 12000] ] },
    { id: "juice", en: "Juice series", km: "ស៊េរីទឹកផ្លែឈើ", addons: [], items: [
      ["Passion Lounge", 10000], ["Apple Lounge", 12000], ["Orange Lounge", 12000] ] },
    { id: "soda", en: "Soda series", km: "ស៊េរីសូដា", addons: [], items: [
      ["Strawberry Blue Soda", 11000], ["Blueberry Soda", 11000], ["Passion Soda", 11000],
      ["Blue Curacao Soda", 11000], ["Raspberry Soda", 11000], ["Honey Yuzu Soda", 11000] ] }
  ],

  text: {
    en: {
      demo: "Demo website. This is not the official Café Lounge website.",
      home: "Home", menuNav: "Menu & order", other: "ខ្មែរ",
      tagline: "A garden café in Toul Kork", open: "Open", order: "Order a drink", directions: "Get directions",
      morse: "The dots in our logo spell 564 in Morse code. That is our street number.",
      gardenTitle: "Sit in the garden", gardenText: "Low wooden tables on the gravel, white umbrellas, tall trees and string lights. Bring a friend, or a book.",
      seasonTitle: "Seasonal photo corners", seasonText: "Christmas trees, lanterns and autumn scenes.",
      ratingText: "from {n} reviews on Google Maps", readReviews: "Read the reviews",
      visit: "Visit us", addressLabel: "Address", address: "Street 564, Toul Kork, Phnom Penh", hoursLabel: "Opening hours", phoneLabel: "Phone", call: "Call the café", delivery: "Delivery",
      qrTitle: "Scan to open the menu", qrWait: "The QR code appears when this website is online.",
      menuTitle: "Menu", menuHint: "Tap + to add a drink to your order.", hotIced: "Hot or iced", hot: "Hot", iced: "Iced",
      sugar: "Sugar level", addons: "Add-ons", qty: "Quantity", note: "Note, for example: less ice", add: "Add to order", close: "Close",
      view: "View order", cup: "drink", cups: "drinks", yourOrder: "Your order", empty: "Your order is empty. Tap + on a drink to add it.", remove: "Remove",
      name: "Your name", phone: "Your phone number", where: "Where will you drink?", pickup: "Pick up", atTable: "At a table", table: "Table number",
      total: "Total", pay: "Pay at the counter.", send: "Send order", sending: "Sending…",
      sent: "Order sent to the café.", demoSent: "Demo mode: this order was not sent. To order now, call {p}.",
      failed: "The order was not sent. Please call {p}.", copy: "Copy order", copied: "Copied"
    },
    km: {
      demo: "គេហទំព័រសាកល្បង មិនមែនគេហទំព័រផ្លូវការរបស់ Café Lounge ទេ។",
      home: "ទំព័រដើម", menuNav: "ម៉ឺនុយ និងកុម្ម៉ង់", other: "English",
      tagline: "ហាងកាហ្វេក្នុងសួន នៅទួលគោក", open: "បើកម៉ោង", order: "កុម្ម៉ង់ភេសជ្ជៈ", directions: "ផ្លូវទៅហាង",
      morse: "ចំណុចក្នុងឡូហ្គោរបស់យើង គឺលេខ 564 ជាកូដ Morse ដែលជាលេខផ្លូវរបស់ហាង។",
      gardenTitle: "អង្គុយលេងក្នុងសួន", gardenText: "តុឈើទាបៗលើក្រួស ឆ័ត្រពណ៌ស ដើមឈើខ្ពស់ៗ និងអំពូលភ្លើងព្យួរ។ មកជាមួយមិត្តភក្តិ ឬយកសៀវភៅមួយក្បាលមកអាន។",
      seasonTitle: "ជ្រុងថតរូបតាមរដូវ", seasonText: "ដើមណូអែល គោមភ្លើង និងការតុបតែងបែបស្លឹកឈើជ្រុះ។",
      ratingText: "ពីការវាយតម្លៃ {n} លើ Google Maps", readReviews: "អានការវាយតម្លៃ",
      visit: "មកលេងហាង", addressLabel: "អាសយដ្ឋាន", address: "ផ្លូវ 564 ទួលគោក ភ្នំពេញ", hoursLabel: "ម៉ោងបើក", phoneLabel: "ទូរស័ព្ទ", call: "ហៅទៅហាង", delivery: "ដឹកជញ្ជូន",
      qrTitle: "ស្កេនដើម្បីមើលម៉ឺនុយ", qrWait: "QR កូដនឹងបង្ហាញ ពេលគេហទំព័រនេះនៅលើអ៊ីនធឺណិត។",
      menuTitle: "ម៉ឺនុយ", menuHint: "ចុច + ដើម្បីដាក់ភេសជ្ជៈចូលការកុម្ម៉ង់។", hotIced: "ក្ដៅ ឬ ទឹកកក", hot: "ក្ដៅ", iced: "ទឹកកក",
      sugar: "កម្រិតស្ករ", addons: "បន្ថែម", qty: "ចំនួន", note: "ចំណាំ ឧទាហរណ៍៖ ទឹកកកតិច", add: "ដាក់ចូលការកុម្ម៉ង់", close: "បិទ",
      view: "មើលការកុម្ម៉ង់", cup: "កែវ", cups: "កែវ", yourOrder: "ការកុម្ម៉ង់របស់អ្នក", empty: "មិនទាន់មានភេសជ្ជៈទេ។ ចុច + ដើម្បីបន្ថែម។", remove: "លុប",
      name: "ឈ្មោះ", phone: "លេខទូរស័ព្ទ", where: "ពិសានៅទីណា?", pickup: "មកយក", atTable: "អង្គុយនៅហាង", table: "លេខតុ",
      total: "សរុប", pay: "បង់ប្រាក់នៅបញ្ជរ។", send: "ផ្ញើការកុម្ម៉ង់", sending: "កំពុងផ្ញើ…",
      sent: "បានផ្ញើការកុម្ម៉ង់ទៅហាងហើយ។", demoSent: "របៀបសាកល្បង៖ ការកុម្ម៉ង់នេះមិនបានផ្ញើទេ។ ដើម្បីកុម្ម៉ង់ឥឡូវ សូមហៅ {p}។",
      failed: "ផ្ញើមិនបានទេ។ សូមហៅ {p}។", copy: "ចម្លងការកុម្ម៉ង់", copied: "បានចម្លង"
    }
  }
};
