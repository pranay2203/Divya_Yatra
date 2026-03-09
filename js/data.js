(function () {
  const destinations = [
    { name: "Kashi Vishwanath", location: "Varanasi, Uttar Pradesh", price: 250, rating: 4.9, type: "Temple", image: "https://upload.wikimedia.org/wikipedia/commons/3/32/Kashi_Vishwanath_Temple%2C_Varanasi.jpg" },
    { name: "Tirupati Balaji", location: "Tirupati, Andhra Pradesh", price: 300, rating: 4.8, type: "Temple", image: "https://upload.wikimedia.org/wikipedia/commons/1/1e/Tirumala_090615.jpg" },
    { name: "Rameshwaram Temple", location: "Rameshwaram, Tamil Nadu", price: 300, rating: 4.7, type: "Temple", image: "https://upload.wikimedia.org/wikipedia/commons/e/ec/Ramanathaswamy_temple7.JPG" },
    { name: "Kedarnath", location: "Uttarakhand", price: 400, rating: 4.8, type: "Temple", image: "https://upload.wikimedia.org/wikipedia/commons/0/0c/Kedarnath_Temple_in_Rainy_season.jpg" },
    { name: "Badrinath", location: "Uttarakhand", price: 350, rating: 4.7, type: "Temple", image: "https://upload.wikimedia.org/wikipedia/commons/5/56/Badrinath_temple.jpg" },
    { name: "Jagannath Temple", location: "Puri, Odisha", price: 280, rating: 4.6, type: "Temple", image: "https://upload.wikimedia.org/wikipedia/commons/d/d4/Shree_Jagannath_Temple.jpg" },
    { name: "Taj Mahal", location: "Agra, Uttar Pradesh", price: 500, rating: 4.8, type: "Tourist", image: "https://upload.wikimedia.org/wikipedia/commons/d/da/Taj-Mahal.jpg" },
    { name: "Amber Fort", location: "Jaipur, Rajasthan", price: 350, rating: 4.6, type: "Tourist", image: "https://upload.wikimedia.org/wikipedia/commons/7/70/Amer_Fort%2C_Jaipur%2C_India.jpg" },
    { name: "Mysore Palace", location: "Mysuru, Karnataka", price: 280, rating: 4.4, type: "Tourist", image: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Mysore_Palace_Morning.jpg" },
    { name: "Golden Temple", location: "Amritsar, Punjab", price: 0, rating: 4.9, type: "Temple", image: "https://upload.wikimedia.org/wikipedia/commons/3/3f/Golden_Temple_night.jpg" },
    { name: "Meenakshi Temple", location: "Madurai, Tamil Nadu", price: 200, rating: 4.8, type: "Temple", image: "https://upload.wikimedia.org/wikipedia/commons/e/e2/Meenakshi_Amman_Temple_%2C_Madurai.jpg" },
    { name: "Konark Sun Temple", location: "Odisha", price: 300, rating: 4.6, type: "Temple", image: "https://upload.wikimedia.org/wikipedia/commons/4/47/Konark_Sun_Temple.jpg" },
    { name: "Somnath Temple", location: "Somnath, Gujarat", price: 240, rating: 4.7, type: "Temple", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Somnath%20Temple,%20Somnath.jpg" },
    { name: "Vaishno Devi", location: "Katra, Jammu & Kashmir", price: 260, rating: 4.9, type: "Temple", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Vaishno%20Devi%20Temple%20Complex%20on%20Trikuta%20Hills.jpg" },
    { name: "Sanchi Stupa", location: "Sanchi, Madhya Pradesh", price: 180, rating: 4.5, type: "Tourist", image: "https://upload.wikimedia.org/wikipedia/commons/a/a1/East_Gate_-_Sanchi_Stupa_1.jpg" },
    { name: "Gateway of India", location: "Mumbai, Maharashtra", price: 120, rating: 4.5, type: "Tourist", image: "https://upload.wikimedia.org/wikipedia/commons/6/66/Gateway_of_India%2C_Mumbai.jpg" },
    { name: "Qutub Minar", location: "Delhi", price: 250, rating: 4.4, type: "Tourist", image: "https://upload.wikimedia.org/wikipedia/commons/1/1f/Qutub_Minar_in_the_monsoons_201709.jpg" },
    { name: "Hawa Mahal", location: "Jaipur, Rajasthan", price: 220, rating: 4.5, type: "Tourist", image: "https://upload.wikimedia.org/wikipedia/commons/9/9f/Hawa_Mahal_2011.jpg" },
    { name: "Brihadeeswarar Temple", location: "Thanjavur, Tamil Nadu", price: 230, rating: 4.8, type: "Temple", image: "https://upload.wikimedia.org/wikipedia/commons/e/e2/Thanjavur_Brihadishwara_Temple.jpg" },
    { name: "Khajuraho Temples", location: "Madhya Pradesh", price: 320, rating: 4.6, type: "Temple", image: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Khajuraho_Group_of_Monuments.jpg" },
    { name: "Lotus Temple", location: "Delhi", price: 0, rating: 4.6, type: "Tourist", image: "https://upload.wikimedia.org/wikipedia/commons/f/fc/LotusDelhi.jpg" },
    { name: "Charminar", location: "Hyderabad, Telangana", price: 150, rating: 4.4, type: "Tourist", image: "https://upload.wikimedia.org/wikipedia/commons/1/16/Charminar_Hyderabad_1.jpg" },
    { name: "Mahabodhi Temple", location: "Bodh Gaya, Bihar", price: 210, rating: 4.8, type: "Temple", image: "https://upload.wikimedia.org/wikipedia/commons/3/3f/Mahabodhi_temple_Bodhgaya.jpg" },
    { name: "Victoria Memorial", location: "Kolkata, West Bengal", price: 200, rating: 4.5, type: "Tourist", image: "https://upload.wikimedia.org/wikipedia/commons/5/5d/Victoria_Memorial%2C_Kolkata.jpg" },
    { name: "Akshardham", location: "Delhi", price: 180, rating: 4.8, type: "Temple", image: "https://upload.wikimedia.org/wikipedia/commons/4/4f/Akshardham_Temple%2C_Delhi.jpg" }
  ];

  const defaultTempleSlots = ["06:00", "08:00", "10:00", "12:00", "17:00"];
  const defaultTouristSlots = ["09:00", "11:00", "13:00", "15:00", "17:00"];
  const localImageBackupByName = {
    "Kashi Vishwanath": "assets/images/kashi.svg",
    "Tirupati Balaji": "assets/images/tirupati.svg",
    "Rameshwaram Temple": "assets/images/rameshwaram.svg",
    "Taj Mahal": "assets/images/taj.svg",
    "Amber Fort": "assets/images/amber.svg",
    "Mysore Palace": "assets/images/mysore.svg"
  };

  function toId(name, index) {
    const compact = name.toUpperCase().replace(/[^A-Z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    return `${compact.slice(0, 12)}-${String(index + 1).padStart(2, "0")}`;
  }

  function pickTheme(type, rating) {
    if (type === "Tourist") return rating >= 4.7 ? "theme-night" : "theme-gold";
    return rating >= 4.8 ? "theme-night" : "theme-sunrise";
  }

  window.DIVYA_DESTINATIONS = destinations.map((d, index) => ({
    id: toId(d.name, index),
    name: d.name,
    category: d.type,
    type: d.type,
    location: d.location,
    price: d.price,
    rating: d.rating,
    image: d.image,
    imageRemote: d.image,
    imageBackup: localImageBackupByName[d.name] || (d.type === "Temple" ? "assets/images/temple-photo.svg" : "assets/images/monument-photo.svg"),
    description: `${d.name} is a popular ${d.type.toLowerCase()} destination in ${d.location}.`,
    theme: pickTheme(d.type, d.rating),
    slotCapacity: d.type === "Temple" ? 24 : 30,
    slots: d.type === "Temple" ? defaultTempleSlots : defaultTouristSlots
  }));
})();
