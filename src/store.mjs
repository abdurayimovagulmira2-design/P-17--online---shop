javascript
export const variants = new Map([
  ["qora-m", { id: "qora-m", color: "Qora", size: "M", stock: 1 }],
  ["qora-l", { id: "qora-l", color: "Qora", size: "L", stock: 5 }],
  ["oq-m",   { id: "oq-m",   color: "Oq",   size: "M", stock: 3 }]
]);

export function placeOrder({ variantId, qty = 1 }) {
  const item = variants.get(variantId);
  if (!item || item.stock < qty) {
    return { status: 409, body: { code: "OUT_OF_STOCK", error: "Zaxirada tugagan" } };
  }
  item.stock -= qty;
  return { status: 201, body: { message: "Buyurtma tasdiqlandi", remainingStock: item.stock } };
}
