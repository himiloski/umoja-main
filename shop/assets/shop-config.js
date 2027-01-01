
window.SHOP_CONFIG = {
  checkoutEnabled: true,
  dataSource: "shopify",

  storeDomain: "u0kspi-sv.myshopify.com",
  storefrontToken: "2dc97c20650c12ff445d43df14e0f473",   /* Headless channel, public token */
  apiVersion: "2026-10",

  /* Collections, in the order they appear in the shop menu. Only
     collections that exist in Shopify AND hold at least one product
     available on the shop are shown, so empty ones stay hidden. New
     collections created in Shopify also appear automatically, after these. */
  collectionOrder: ["heritage", "essentials", "performance", "family", "accessories"],
  featuredCollection: "heritage",

  /* Safety net for The Umoja Circle: products with this tag, and
     collections whose handle starts with "circle", are never shown or
     sold here, even if they are published by mistake. */
  hiddenTag: "circle-exclusive",
  hiddenCollectionPrefix: "circle",
  /* Extra belt and braces: these exact products are member-only and are
     never shown, whatever their tags or collections. */
  hiddenHandles: ["exclusive-umoja-circle-shirt"],

  /* Shopify customer accounts (order history, addresses). Shopify hosts
     the sign-in page. Leave blank until accounts are switched on. */
  accountUrl: "",

  /* The Umoja Circle (supporter membership, run on Givebutter). */
  circleUrl: "/circle",

  /* Shopify's hosted policy pages, used if the live policies can't load. */
  policyLinks: {
    shipping: "https://checkout.shopify.com/104698380564/policies/58502414612.html?locale=en",
    refund:   "https://checkout.shopify.com/104698380564/policies/58502447380.html?locale=en",
    terms:    "https://checkout.shopify.com/104698380564/policies/58502480148.html?locale=en",
    privacy:  "https://checkout.shopify.com/104698380564/policies/58499629332.html?locale=en",
    contact:  "https://checkout.shopify.com/104698380564/policies/58502676756.html?locale=en"
  },

  contactEmail: "clubshop@umojasoka.com"
};
