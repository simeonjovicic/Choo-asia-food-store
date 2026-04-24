export interface Translations {
  storeName: string; tagline: string;
  search: string;
  cart: string; wishlist: string; points: string;
  loyalty: string; redeemCta: string;
  h1t: string; h1s: string; h1c: string;
  h2t: string; h2s: string; h2c: string;
  h3t: string; h3s: string; h3c: string;
  addToCart: string; added: string;
  filters: string; clearAll: string;
  origin: string; category: string; dietary: string; priceSort: string;
  lowHigh: string; highLow: string;
  allProducts: string; results: string;
  cartTitle: string; cartEmpty: string;
  total: string; checkout: string;
  gridView: string; listView: string; filterBtn: string;
  earn: string; ptsLabel: string;
  saleTag: string; newTag: string;
  vegan: string; glutenFree: string; halal: string;
  japan: string; korea: string; china: string; taiwan: string;
  noodles: string; snacks: string; sauces: string; beverages: string;
  variation: string; varA: string; varB: string;
  density: string; comfortable: string; compact: string;
}

export const TRANSLATIONS: Record<string, Translations> = {
  en: {
    storeName:"CHOO Foodstore", tagline:"Your East Asian Neighbourhood Market",
    search:"Search ramen, snacks, sauces\u2026",
    cart:"Cart", wishlist:"Wishlist", points:"Points",
    loyalty:"You have", redeemCta:"Redeem",
    h1t:"Earn & Feast \u{1F3EE}", h1s:"Join CHOO Rewards \u2014 earn points on every order", h1c:"Join Now",
    h2t:"New Arrivals \u2728", h2s:"Fresh imports from Japan, Korea & Taiwan", h2c:"Shop New",
    h3t:"Weekend Sale \u{1F525}", h3s:"Up to 30% off noodles, snacks & more", h3c:"Shop Sale",
    addToCart:"Add to Cart", added:"Added! \u2713",
    filters:"Filters", clearAll:"Clear all",
    origin:"Origin", category:"Category", dietary:"Dietary", priceSort:"Sort by Price",
    lowHigh:"Price: Low \u2192 High", highLow:"Price: High \u2192 Low",
    allProducts:"All products", results:"results",
    cartTitle:"Your Cart", cartEmpty:"Your cart is empty \u{1F6D2}",
    total:"Total", checkout:"Checkout",
    gridView:"Grid", listView:"List", filterBtn:"Filters",
    earn:"Earn", ptsLabel:"pts",
    saleTag:"SALE", newTag:"NEW",
    vegan:"Vegan", glutenFree:"Gluten-Free", halal:"Halal",
    japan:"Japan", korea:"Korea", china:"China", taiwan:"Taiwan",
    noodles:"Instant Noodles", snacks:"Snacks & Sweets", sauces:"Sauces & Condiments", beverages:"Beverages",
    variation:"Design Variation", varA:"Vermilion Feast", varB:"Jade Garden",
    density:"Card Density", comfortable:"Comfortable", compact:"Compact",
  },
  zh: {
    storeName:"\u53A8\u98DF\u54C1\u5E97", tagline:"\u60A8\u7684\u4E1C\u4E9A\u90BB\u91CC\u8D85\u5E02",
    search:"\u641C\u7D22\u62C9\u9762\u3001\u96F6\u98DF\u3001\u9171\u6599\u2026",
    cart:"\u8D2D\u7269\u8F66", wishlist:"\u6536\u85CF", points:"\u79EF\u5206",
    loyalty:"\u60A8\u6709", redeemCta:"\u5151\u6362",
    h1t:"\u8D5A\u79EF\u5206\u4EAB\u7F8E\u98DF \u{1F3EE}", h1s:"\u52A0\u5165CHOO\u5956\u52B1\u8BA1\u5212\uFF0C\u6BCF\u6B21\u8D2D\u7269\u83B7\u5F97\u79EF\u5206", h1c:"\u7ACB\u5373\u52A0\u5165",
    h2t:"\u65B0\u54C1\u5230\u8D27 \u2728", h2s:"\u6765\u81EA\u65E5\u672C\u3001\u97E9\u56FD\u548C\u53F0\u6E7E\u7684\u65B0\u9C9C\u8FDB\u53E3\u5546\u54C1", h2c:"\u67E5\u770B\u65B0\u54C1",
    h3t:"\u5468\u672B\u7279\u5356 \u{1F525}", h3s:"\u7CBE\u9009\u9762\u6761\u3001\u96F6\u98DF\u6700\u9AD8\u4E03\u6298\u4F18\u60E0", h3c:"\u67E5\u770B\u7279\u5356",
    addToCart:"\u52A0\u5165\u8D2D\u7269\u8F66", added:"\u5DF2\u6DFB\u52A0 \u2713",
    filters:"\u7B5B\u9009", clearAll:"\u6E05\u9664\u5168\u90E8",
    origin:"\u4EA7\u5730", category:"\u5206\u7C7B", dietary:"\u996E\u98DF\u9700\u6C42", priceSort:"\u4EF7\u683C\u6392\u5E8F",
    lowHigh:"\u4EF7\u683C\uFF1A\u4F4E\u2192\u9AD8", highLow:"\u4EF7\u683C\uFF1A\u9AD8\u2192\u4F4E",
    allProducts:"\u6240\u6709\u5546\u54C1", results:"\u4EF6\u5546\u54C1",
    cartTitle:"\u8D2D\u7269\u8F66", cartEmpty:"\u8D2D\u7269\u8F66\u4E3A\u7A7A \u{1F6D2}",
    total:"\u5408\u8BA1", checkout:"\u7ED3\u8D26",
    gridView:"\u7F51\u683C", listView:"\u5217\u8868", filterBtn:"\u7B5B\u9009",
    earn:"\u8D5A\u53D6", ptsLabel:"\u79EF\u5206",
    saleTag:"\u7279\u5356", newTag:"\u65B0\u54C1",
    vegan:"\u7D20\u98DF", glutenFree:"\u65E0\u9EA9\u8D28", halal:"\u6E05\u771F",
    japan:"\u65E5\u672C", korea:"\u97E9\u56FD", china:"\u4E2D\u56FD", taiwan:"\u53F0\u6E7E",
    noodles:"\u65B9\u4FBF\u9762", snacks:"\u96F6\u98DF\u7CD6\u679C", sauces:"\u9171\u6599\u8C03\u5473", beverages:"\u996E\u54C1",
    variation:"\u8BBE\u8BA1\u98CE\u683C", varA:"\u6731\u7EA2\u76DB\u5BB4", varB:"\u7389\u77F3\u82B1\u56ED",
    density:"\u5361\u7247\u5BC6\u5EA6", comfortable:"\u8212\u9002", compact:"\u7D27\u51D1",
  },
  ko: {
    storeName:"\uCD94 \uD478\uB4DC\uC2A4\uD1A0\uC5B4", tagline:"\uB3D9\uB124 \uB3D9\uC544\uC2DC\uC544 \uC2DD\uD488 \uB9C8\uD2B8",
    search:"\uB77C\uBA74, \uAC04\uC2DD, \uC18C\uC2A4 \uAC80\uC0C9\u2026",
    cart:"\uC7A5\uBC14\uAD6C\uB2C8", wishlist:"\uCC1C", points:"\uD3EC\uC778\uD2B8",
    loyalty:"\uBCF4\uC720 \uD3EC\uC778\uD2B8:", redeemCta:"\uC0AC\uC6A9\uD558\uAE30",
    h1t:"\uD3EC\uC778\uD2B8 \uC801\uB9BD \u{1F3EE}", h1s:"CHOO \uB9AC\uC6CC\uC988 \uAC00\uC785 \u2014 \uBAA8\uB4E0 \uC8FC\uBB38\uC5D0\uC11C \uD3EC\uC778\uD2B8 \uC801\uB9BD", h1c:"\uC9C0\uAE08 \uAC00\uC785",
    h2t:"\uC2E0\uC0C1\uD488 \uC785\uACE0 \u2728", h2s:"\uC77C\uBCF8, \uD55C\uAD6D, \uB300\uB9CC\uC5D0\uC11C \uC0C8\uB85C \uB4E4\uC5B4\uC628 \uC0C1\uD488", h2c:"\uC2E0\uC0C1\uD488 \uBCF4\uAE30",
    h3t:"\uC8FC\uB9D0 \uC138\uC77C \u{1F525}", h3s:"\uBA74\uB958 & \uAC04\uC2DD \uCD5C\uB300 30% \uD560\uC778", h3c:"\uC138\uC77C \uBCF4\uAE30",
    addToCart:"\uC7A5\uBC14\uAD6C\uB2C8 \uB2F4\uAE30", added:"\uB2F4\uACBC\uC5B4\uC694 \u2713",
    filters:"\uD544\uD130", clearAll:"\uC804\uCCB4 \uD574\uC81C",
    origin:"\uC6D0\uC0B0\uC9C0", category:"\uCE74\uD14C\uACE0\uB9AC", dietary:"\uC2DD\uC774\uC694\uAC74", priceSort:"\uAC00\uACA9\uC21C",
    lowHigh:"\uAC00\uACA9: \uB0AE\uC740\uC21C", highLow:"\uAC00\uACA9: \uB192\uC740\uC21C",
    allProducts:"\uC804\uCCB4 \uC0C1\uD488", results:"\uAC1C \uC0C1\uD488",
    cartTitle:"\uC7A5\uBC14\uAD6C\uB2C8", cartEmpty:"\uC7A5\uBC14\uAD6C\uB2C8\uAC00 \uBE44\uC5B4\uC788\uC5B4\uC694 \u{1F6D2}",
    total:"\uD569\uACC4", checkout:"\uACB0\uC81C\uD558\uAE30",
    gridView:"\uADF8\uB9AC\uB4DC", listView:"\uB9AC\uC2A4\uD2B8", filterBtn:"\uD544\uD130",
    earn:"\uC801\uB9BD", ptsLabel:"\uD3EC\uC778\uD2B8",
    saleTag:"\uC138\uC77C", newTag:"\uC2E0\uC0C1",
    vegan:"\uBE44\uAC74", glutenFree:"\uAE00\uB8E8\uD150\uD504\uB9AC", halal:"\uD560\uB784",
    japan:"\uC77C\uBCF8", korea:"\uD55C\uAD6D", china:"\uC911\uAD6D", taiwan:"\uB300\uB9CC",
    noodles:"\uB77C\uBA74\u00B7\uAD6D\uC218", snacks:"\uACFC\uC790\u00B7\uC2A4\uB099", sauces:"\uC18C\uC2A4\u00B7\uC870\uBBF8\uB8CC", beverages:"\uC74C\uB8CC",
    variation:"\uB514\uC790\uC778 \uBCC0\uD615", varA:"\uBC84\uBC00\uB9AC\uC5B8 \uD53C\uC2A4\uD2B8", varB:"\uC81C\uC774\uB4DC \uAC00\uB4E0",
    density:"\uCE74\uB4DC \uBC00\uB3C4", comfortable:"\uC5EC\uC720\uB86D\uAC8C", compact:"\uCD98\uCD98\uD558\uAC8C",
  },
  ja: {
    storeName:"\u30C1\u30E5\u30FC \u30D5\u30FC\u30C9\u30B9\u30C8\u30A2", tagline:"\u3042\u306A\u305F\u306E\u8857\u306E\u6771\u30A2\u30B8\u30A2\u30DE\u30FC\u30B1\u30C3\u30C8",
    search:"\u30E9\u30FC\u30E1\u30F3\u3001\u30B9\u30CA\u30C3\u30AF\u3001\u30BD\u30FC\u30B9\u2026",
    cart:"\u30AB\u30FC\u30C8", wishlist:"\u304A\u6C17\u306B\u5165\u308A", points:"\u30DD\u30A4\u30F3\u30C8",
    loyalty:"\u4FDD\u6709\u30DD\u30A4\u30F3\u30C8:", redeemCta:"\u4F7F\u7528\u3059\u308B",
    h1t:"\u30DD\u30A4\u30F3\u30C8\u3067\u697D\u3057\u3082\u3046 \u{1F3EE}", h1s:"CHOO\u30EA\u30EF\u30FC\u30BA\u53C2\u52A0\u3067\u8CFC\u5165\u3054\u3068\u306B\u30DD\u30A4\u30F3\u30C8\u7372\u5F97", h1c:"\u4ECA\u3059\u3050\u53C2\u52A0",
    h2t:"\u65B0\u7740\u5546\u54C1 \u2728", h2s:"\u65E5\u672C\u30FB\u97E9\u56FD\u30FB\u53F0\u6E7E\u304B\u3089\u306E\u65B0\u9BAE\u306A\u8F38\u5165\u54C1", h2c:"\u65B0\u7740\u3092\u898B\u308B",
    h3t:"\u9031\u672B\u30BB\u30FC\u30EB \u{1F525}", h3s:"\u9078\u629E\u3055\u308C\u305F\u9EBA\u985E\uFF06\u30B9\u30CA\u30C3\u30AF\u6700\u592730%\u30AA\u30D5", h3c:"\u30BB\u30FC\u30EB\u3092\u898B\u308B",
    addToCart:"\u30AB\u30FC\u30C8\u306B\u8FFD\u52A0", added:"\u8FFD\u52A0\u3057\u307E\u3057\u305F \u2713",
    filters:"\u7D5E\u308A\u8FBC\u307F", clearAll:"\u3059\u3079\u3066\u89E3\u9664",
    origin:"\u539F\u7523\u5730", category:"\u30AB\u30C6\u30B4\u30EA\u30FC", dietary:"\u98DF\u4E8B\u5236\u9650", priceSort:"\u4FA1\u683C\u9806",
    lowHigh:"\u4FA1\u683C\uFF1A\u5B89\u3044\u9806", highLow:"\u4FA1\u683C\uFF1A\u9AD8\u3044\u9806",
    allProducts:"\u5168\u5546\u54C1", results:"\u4EF6",
    cartTitle:"\u30AB\u30FC\u30C8", cartEmpty:"\u30AB\u30FC\u30C8\u306F\u7A7A\u3067\u3059 \u{1F6D2}",
    total:"\u5408\u8A08", checkout:"\u8CFC\u5165\u624B\u7D9A\u304D\u3078",
    gridView:"\u30B0\u30EA\u30C3\u30C9", listView:"\u30EA\u30B9\u30C8", filterBtn:"\u7D5E\u308A\u8FBC\u307F",
    earn:"\u7372\u5F97", ptsLabel:"\u30DD\u30A4\u30F3\u30C8",
    saleTag:"\u30BB\u30FC\u30EB", newTag:"\u65B0\u7740",
    vegan:"\u30F4\u30A3\u30FC\u30AC\u30F3", glutenFree:"\u30B0\u30EB\u30C6\u30F3\u30D5\u30EA\u30FC", halal:"\u30CF\u30E9\u30FC\u30EB",
    japan:"\u65E5\u672C", korea:"\u97E9\u56FD", china:"\u4E2D\u56FD", taiwan:"\u53F0\u6E7E",
    noodles:"\u30A4\u30F3\u30B9\u30BF\u30F3\u30C8\u9EBA", snacks:"\u30B9\u30CA\u30C3\u30AF\u83D3\u5B50", sauces:"\u30BD\u30FC\u30B9\u30FB\u8ABF\u5473\u6599", beverages:"\u98F2\u307F\u7269",
    variation:"\u30C7\u30B6\u30A4\u30F3\u30D0\u30EA\u30A8\u30FC\u30B7\u30E7\u30F3", varA:"\u30D0\u30FC\u30DF\u30EA\u30AA\u30F3\u30FB\u30D5\u30A3\u30FC\u30B9\u30C8", varB:"\u30B8\u30A7\u30A4\u30C9\u30FB\u30AC\u30FC\u30C7\u30F3",
    density:"\u30AB\u30FC\u30C9\u5BC6\u5EA6", comfortable:"\u3086\u3063\u305F\u308A", compact:"\u30B3\u30F3\u30D1\u30AF\u30C8",
  },
};
