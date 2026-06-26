export const PRODUCTS = [
  { id:1, name:"Wireless Noise-Cancelling Headphones", cat:"Electronics", price:89.99, rating:4.8, reviews:2341, badge:"Best Seller", emoji:"🎧", desc:"Premium over-ear headphones with ANC, 30-hour battery, and studio-quality sound." },
  { id:2, name:"Running Shoes Pro X", cat:"Footwear", price:124.99, rating:4.7, reviews:1892, badge:"New", emoji:"👟", desc:"Lightweight performance shoes with responsive cushioning and breathable mesh." },
  { id:3, name:"Stainless Steel Water Bottle", cat:"Sports", price:28.99, rating:4.9, reviews:5672, badge:"Top Pick", emoji:"🥤", desc:"Double-wall vacuum insulated. Keeps cold 24h, hot 12h. BPA-free." },
  { id:4, name:"Smart Fitness Watch", cat:"Electronics", price:199.99, rating:4.6, reviews:987, badge:"", emoji:"⌚", desc:"Advanced tracker with heart rate, GPS, sleep tracking, and 7-day battery." },
  { id:5, name:"Organic Cotton T-Shirt", cat:"Clothing", price:24.99, rating:4.5, reviews:3210, badge:"", emoji:"👕", desc:"Ultra-soft 100% organic cotton tee. GOTS certified, available in 12 colors." },
  { id:6, name:"Non-Stick Cookware Set", cat:"Kitchen", price:79.99, rating:4.7, reviews:1456, badge:"", emoji:"🍳", desc:"10-piece ceramic non-stick set. Oven-safe 450°F, all cooktops including induction." },
  { id:7, name:"Portable Bluetooth Speaker", cat:"Electronics", price:49.99, rating:4.6, reviews:2109, badge:"", emoji:"🔊", desc:"360° surround sound, waterproof, 20-hour playtime, built-in mic." },
  { id:8, name:"Yoga Mat Premium", cat:"Sports", price:44.99, rating:4.8, reviews:3401, badge:"", emoji:"🧘", desc:"Extra-thick 6mm non-slip eco-friendly TPE foam mat with carry strap." },
  { id:9, name:"Mechanical Keyboard", cat:"Electronics", price:149.99, rating:4.7, reviews:876, badge:"", emoji:"⌨️", desc:"TKL layout, tactile brown switches, RGB lighting, aluminum frame." },
  { id:10, name:"Leather Wallet Slim", cat:"Accessories", price:34.99, rating:4.5, reviews:2234, badge:"", emoji:"👛", desc:"RFID-blocking full-grain leather wallet. Holds 8 cards. Gets better with age." },
  { id:11, name:"French Press Coffee Maker", cat:"Kitchen", price:32.99, rating:4.8, reviews:4521, badge:"", emoji:"☕", desc:"Classic 8-cup French press with borosilicate glass and stainless steel frame." },
  { id:12, name:"Sunglasses UV400", cat:"Accessories", price:39.99, rating:4.4, reviews:1673, badge:"Sale", emoji:"🕶️", desc:"Polarized UV400 lenses, lightweight titanium frame. Ideal for driving and sports." },
  { id:13, name:"Wireless Charging Pad", cat:"Electronics", price:19.99, rating:4.5, reviews:3892, badge:"", emoji:"🔋", desc:"10W fast Qi charger, slim non-slip surface with LED indicator." },
  { id:14, name:"Backpack 40L", cat:"Sports", price:69.99, rating:4.6, reviews:1234, badge:"", emoji:"🎒", desc:"Durable 40L hiking pack with padded straps, laptop compartment, rain cover." },
  { id:15, name:"Scented Candle Set", cat:"Home", price:22.99, rating:4.7, reviews:2891, badge:"", emoji:"🕯️", desc:"3 hand-poured soy wax candles: lavender, vanilla, eucalyptus. 45h burn each." },
  { id:16, name:"Bamboo Cutting Board", cat:"Kitchen", price:29.99, rating:4.9, reviews:6123, badge:"Top Pick", emoji:"🪵", desc:"Large end-grain bamboo board with juice groove. Anti-bacterial, knife-friendly." },
];

export const CATEGORIES = ['All', ...new Set(PRODUCTS.map(p => p.cat))];
export const PROMOS = {
  SAVE10: { pct: 10, label: '10% off' },
  WAVE20: { pct: 20, label: '20% off' },
  FIRST5: { flat: 5, label: '$5 off' },
};