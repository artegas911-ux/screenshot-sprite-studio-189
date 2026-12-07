import torque from "@/assets/torque.webp.asset.json";
import sockets from "@/assets/sockets.webp.asset.json";
import spanners from "@/assets/spanners.webp.asset.json";
import puller from "@/assets/puller.webp.asset.json";
import trolley from "@/assets/trolley.webp.asset.json";
import vde from "@/assets/vde.webp.asset.json";
export type Product = {
  id: string;
  name: string;
  category: string;
  standard: string;
  series: "blue" | "red";
  spec: string;
  price: number;
  image: string;
  badge?: string;
};
export const products: Product[] = [
  {
    id: "7601450",
    name: "Drehmomentschlüssel TORCOFIX K",
    category: "Drehmoment",
    standard: "DIN EN ISO 6789",
    series: "blue",
    spec: "40–200 Nm · 1/2″",
    price: 189.9,
    image: torque.url,
    badge: "BESTSELLER",
  },
  {
    id: "2308904",
    name: "Steckschlüssel-Satz 1/2″ + 1/4″",
    category: "Steckschlüssel",
    standard: "DIN 3122",
    series: "blue",
    spec: "94-teilig · 6-kant",
    price: 249.9,
    image: sockets.url,
  },
  {
    id: "6091290",
    name: "Ringmaulschlüssel-Satz 1 B",
    category: "Schraubenschlüssel",
    standard: "DIN 3113",
    series: "blue",
    spec: "12-teilig · 8–19 mm",
    price: 129.9,
    image: spanners.url,
  },
  {
    id: "1746007",
    name: "Universal-Abzieher 3-armig",
    category: "Spezialwerkzeuge",
    standard: "Werksnorm",
    series: "blue",
    spec: "Spannweite 150 mm",
    price: 89.9,
    image: puller.url,
  },
  {
    id: "2003190",
    name: "Werkstattwagen WORKSTER",
    category: "Werkstatteinrichtung",
    standard: "Werksnorm",
    series: "blue",
    spec: "7 Schubladen · 500 kg",
    price: 899.0,
    image: trolley.url,
    badge: "PROFI-EMPFEHLUNG",
  },
  {
    id: "3301006",
    name: "VDE-Schraubendreher-Satz",
    category: "Schraubenschlüssel",
    standard: "VDE 1000V",
    series: "red",
    spec: "4-teilig · isoliert bis 1000 V",
    price: 34.9,
    image: vde.url,
  },
];
export type CartLine = { id: string; quantity: number };
export function totals(cart: CartLine[], promo: string) {
  const subtotal =
    Math.round(
      cart.reduce(
        (sum, line) => sum + (products.find((p) => p.id === line.id)?.price ?? 0) * line.quantity,
        0,
      ) * 100,
    ) / 100;
  const discount =
    promo.trim().toUpperCase() === "WERKSTATT10" ? Math.round(subtotal * 10) / 100 : 0;
  const total = Math.round((subtotal - discount) * 100) / 100;
  return { subtotal, discount, total, vat: Math.round(((total * 19) / 119) * 100) / 100 };
}
export function filterProducts(
  category: string,
  standard: string,
  series: string,
  search: string = "",
) {
  return products.filter(
    (p) =>
      (category === "Alle Werkzeuge" || p.category === category) &&
      (!standard || p.standard === standard) &&
      (series === "all" || p.series === series) &&
      `${p.name} ${p.id} ${p.spec}`.toLowerCase().includes(search.toLowerCase()),
  );
}
export const euro = (value: number) =>
  new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }).format(value);
