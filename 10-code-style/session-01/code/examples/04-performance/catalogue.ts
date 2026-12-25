// A big made-up catalogue for the performance examples.
export interface Item {
  id: string;
  name: string;
  price: number;
}

const kinds = [
  "Cable",
  "Charger",
  "Stand",
  "Sleeve",
  "Hub",
  "Lamp",
  "Mouse",
  "Keyboard",
  "Speaker",
  "Webcam",
];

export function makeCatalogue(size: number): Item[] {
  return Array.from({ length: size }, (_, i) => ({
    id: `item-${i + 1}`,
    name: `${kinds[i % kinds.length]} ${i + 1}`,
    price: 100 + ((i * 37) % 1900),
  }));
}
