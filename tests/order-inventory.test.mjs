javascript
import assert from "node:assert/strict";
import { placeOrder, variants } from "../src/store.mjs";

const r1 = placeOrder({ variantId: "qora-m", qty: 1 });
assert.equal(r1.status, 201);
assert.equal(variants.get("qora-m").stock, 0);
console.log("T01 PASS: 201 CREATED");

const r2 = placeOrder({ variantId: "qora-m", qty: 1 });
assert.equal(r2.status, 409);
assert.equal(variants.get("qora-l").stock, 5);
console.log("T02 PASS: 409 OUT_OF_STOCK");
