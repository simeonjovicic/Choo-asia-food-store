export interface Product {
  id: number;
  name: string;
  brand: string;
  origin: string;
  flag: string;
  category: string;
  price: number;
  dietary: string[];
  sale: boolean;
  isNew: boolean;
  color: string;
  bg: string;
  emoji: string;
  pts: number;
}

export const PRODUCTS: Product[] = [
  { id:1,  name:"Shin Ramyun",            brand:"Nongshim",    origin:"Korea",  flag:"\u{1F1F0}\u{1F1F7}", category:"Instant Noodles",      price:2.99,  dietary:["Vegan"],                       sale:true,  isNew:false, color:"#D64A26", bg:"#FFF0EC", emoji:"\u{1F35C}",  pts:30 },
  { id:2,  name:"Tonkotsu Ramen",         brand:"Maruchan",    origin:"Japan",  flag:"\u{1F1EF}\u{1F1F5}", category:"Instant Noodles",      price:1.79,  dietary:[],                              sale:false, isNew:false, color:"#C8956C", bg:"#FFF7F2", emoji:"\u{1F35C}",  pts:18 },
  { id:3,  name:"Seafood Cup Noodles",    brand:"Nissin",      origin:"Japan",  flag:"\u{1F1EF}\u{1F1F5}", category:"Instant Noodles",      price:2.29,  dietary:[],                              sale:false, isNew:true,  color:"#0077B6", bg:"#E8F4FD", emoji:"\u{1F990}",  pts:23 },
  { id:4,  name:"Chili Crisp",            brand:"Laoganma",    origin:"China",  flag:"\u{1F1E8}\u{1F1F3}", category:"Sauces & Condiments",  price:8.99,  dietary:["Vegan","Gluten-Free"],          sale:true,  isNew:false, color:"#C1440E", bg:"#FAECEC", emoji:"\u{1F336}\u{FE0F}", pts:90 },
  { id:5,  name:"Gochujang Paste",        brand:"Haechandle",  origin:"Korea",  flag:"\u{1F1F0}\u{1F1F7}", category:"Sauces & Condiments",  price:5.99,  dietary:["Vegan","Gluten-Free"],          sale:false, isNew:false, color:"#9B2335", bg:"#F9EAED", emoji:"\u{1FAD9}",  pts:60 },
  { id:6,  name:"Matcha Pocky",           brand:"Glico",       origin:"Japan",  flag:"\u{1F1EF}\u{1F1F5}", category:"Snacks & Sweets",      price:3.49,  dietary:["Vegan"],                       sale:false, isNew:true,  color:"#2A9D5C", bg:"#E8F7EF", emoji:"\u{1F361}",  pts:35 },
  { id:7,  name:"Spicy Tteok Snack",      brand:"Ottogi",      origin:"Korea",  flag:"\u{1F1F0}\u{1F1F7}", category:"Snacks & Sweets",      price:4.99,  dietary:["Vegan"],                       sale:false, isNew:false, color:"#E8410C", bg:"#FFF0EC", emoji:"\u{1F362}",  pts:50 },
  { id:8,  name:"Hi-Chew Mango",          brand:"Morinaga",    origin:"Japan",  flag:"\u{1F1EF}\u{1F1F5}", category:"Snacks & Sweets",      price:2.49,  dietary:[],                              sale:true,  isNew:false, color:"#F4A261", bg:"#FFF7F0", emoji:"\u{1F96D}",  pts:25 },
  { id:9,  name:"Calpico Strawberry",     brand:"Calpico",     origin:"Japan",  flag:"\u{1F1EF}\u{1F1F5}", category:"Beverages",            price:2.99,  dietary:["Vegan"],                       sale:false, isNew:false, color:"#E85D8A", bg:"#FFF0F5", emoji:"\u{1F353}",  pts:30 },
  { id:10, name:"Yakult 5-Pack",          brand:"Yakult",      origin:"Japan",  flag:"\u{1F1EF}\u{1F1F5}", category:"Beverages",            price:4.99,  dietary:[],                              sale:false, isNew:false, color:"#D4940A", bg:"#FFFAEC", emoji:"\u{1F95B}",  pts:50 },
  { id:11, name:"Chrysanthemum Tea",      brand:"Wong Lo Kat", origin:"China",  flag:"\u{1F1E8}\u{1F1F3}", category:"Beverages",            price:1.99,  dietary:["Vegan","Gluten-Free","Halal"], sale:true,  isNew:false, color:"#C9962A", bg:"#FFFBEC", emoji:"\u{1F33C}",  pts:20 },
  { id:12, name:"High Mountain Oolong",   brand:"Ten Ren",     origin:"Taiwan", flag:"\u{1F1F9}\u{1F1FC}", category:"Beverages",            price:3.49,  dietary:["Vegan","Gluten-Free","Halal"], sale:false, isNew:true,  color:"#2A9D5C", bg:"#E8F7EF", emoji:"\u{1F375}",  pts:35 },
  { id:13, name:"Senbei Rice Crackers",   brand:"Want Want",   origin:"Taiwan", flag:"\u{1F1F9}\u{1F1FC}", category:"Snacks & Sweets",      price:3.99,  dietary:["Vegan"],                       sale:false, isNew:false, color:"#C9962A", bg:"#FFFAEC", emoji:"\u{1F358}",  pts:40 },
  { id:14, name:"Pork & Cabbage Mandu",   brand:"Bibigo",      origin:"Korea",  flag:"\u{1F1F0}\u{1F1F7}", category:"Snacks & Sweets",      price:7.99,  dietary:["Halal"],                       sale:false, isNew:true,  color:"#264653", bg:"#EAF2F5", emoji:"\u{1F95F}",  pts:80 },
  { id:15, name:"Kewpie Mayonnaise",      brand:"Kewpie",      origin:"Japan",  flag:"\u{1F1EF}\u{1F1F5}", category:"Sauces & Condiments",  price:6.49,  dietary:[],                              sale:false, isNew:false, color:"#B5860D", bg:"#FAFAF0", emoji:"\u{1FAD9}",  pts:65 },
  { id:16, name:"Buldak Carbonara",       brand:"Samyang",     origin:"Korea",  flag:"\u{1F1F0}\u{1F1F7}", category:"Instant Noodles",      price:3.29,  dietary:[],                              sale:false, isNew:true,  color:"#E8860C", bg:"#FFF8EC", emoji:"\u{1F35D}",  pts:33 },
];
