/*
 * Robbit Burger menyusi — sayt ham, server ham shu fayldan o'qiydi.
 * Narxni shu yerda o'zgartirsangiz, saytda ham, botga keladigan hisobda ham o'zgaradi.
 */
(function (root) {
  const MENU = {
    deliveryFee: 0, // yetkazib berish narxi (so'm). 0 bo'lsa ko'rsatilmaydi

    categories: [
      { id: "burgerlar",   name: "Burgerlar" },
      { id: "hotdog",      name: "Hot-dog" },
      { id: "lavash",      name: "Lavash" },
      { id: "nonkabob",    name: "Non kabob" },
      { id: "fri",         name: "Fri" },
      { id: "setlar",      name: "Setlar" },
      { id: "ichimliklar", name: "Ichimliklar" }
    ],

    products: [
      { id: "burger",    cat: "burgerlar",   name: "Burger",          price: 28000,  icon: "burger",   desc: "Mol go‘shti kotleti, pomidor, bodring, salat, sous" },
      { id: "chiz",      cat: "burgerlar",   name: "Chizburger",      price: 32000,  icon: "cheese",   desc: "Burger va eritilgan cheddar pishlog‘i" },
      { id: "big",       cat: "burgerlar",   name: "Big burger",      price: 45000,  icon: "big",      desc: "Ikki qavat kotlet, ikki qavat pishloq" },
      { id: "hotdog",    cat: "hotdog",      name: "Hot-dog",         price: 18000,  icon: "hotdog",   desc: "Sosiska, bulochka, ketchup, xantal, bodring" },
      { id: "lav-tov",   cat: "lavash",      name: "Lavash tovuqli",  price: 30000,  icon: "lavash",   desc: "Tovuq go‘shti, fri, pomidor, bodring, sous" },
      { id: "lav-gosh",  cat: "lavash",      name: "Lavash go‘shtli", price: 35000,  icon: "lavash",   desc: "Mol go‘shti, fri, pomidor, bodring, sous" },
      { id: "nonkabob",  cat: "nonkabob",    name: "Non kabob",       price: 30000,  icon: "nonkabob", desc: "Issiq non, go‘sht, piyoz, pomidor, sous" },
      { id: "fri",       cat: "fri",         name: "Fri",             price: 15000,  icon: "fries",    desc: "Qarsildoq kartoshka fri" },
      { id: "set-1",     cat: "setlar",      name: "Robbit set",      price: 45000,  icon: "set",      desc: "Burger, fri, ichimlik 0,5 l" },
      { id: "set-2",     cat: "setlar",      name: "Big set",         price: 60000,  icon: "set",      desc: "Big burger, fri, ichimlik 0,5 l" },
      { id: "set-3",     cat: "setlar",      name: "Do‘stlar seti",   price: 115000, icon: "set",      desc: "2 chizburger, 2 hot-dog, 2 fri, ichimlik 1 l" },
      { id: "cola-05",   cat: "ichimliklar", name: "Coca-Cola 0,5 l", price: 8000,   icon: "cup",   color: "#D62718", desc: "Muzdek" },
      { id: "fanta-05",  cat: "ichimliklar", name: "Fanta 0,5 l",     price: 8000,   icon: "cup",   color: "#F28C1B", desc: "Muzdek" },
      { id: "sprite-05", cat: "ichimliklar", name: "Sprite 0,5 l",    price: 8000,   icon: "cup",   color: "#3DAE49", desc: "Muzdek" },
      { id: "cola-1",    cat: "ichimliklar", name: "Coca-Cola 1 l",   price: 13000,  icon: "cup",   color: "#D62718", desc: "Do‘stlar bilan bo‘lishish uchun" },
      { id: "suv",       cat: "ichimliklar", name: "Suv 0,5 l",       price: 4000,   icon: "water", desc: "Gazsiz" },
      { id: "choy",      cat: "ichimliklar", name: "Ko‘k choy",       price: 5000,   icon: "tea",   desc: "Bir choynak" }
    ]
  };

  if (typeof module !== "undefined" && module.exports) module.exports = MENU;
  else root.MENU = MENU;
})(this);
