// Given: the interface text in English and Arabic. Don't change this file.
export const MESSAGES = {
  en: { addToCart: "Add to cart", cart: "Cart", language: "Language", freeDelivery: "Free delivery from 1,000 EGP" },
  ar: { addToCart: "أضف إلى السلة", cart: "السلة", language: "اللغة", freeDelivery: "توصيل مجاني من 1000 جنيه" },
} as const;

export type Locale = keyof typeof MESSAGES;
export type MessageKey = keyof (typeof MESSAGES)["en"];
