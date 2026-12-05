import { test } from "node:test";
import assert from "node:assert/strict";
import { getOpenStatus } from "../js/hours.mjs";

// Instants are UTC; João Pessoa is UTC-3 all year.
const at = (iso) => getOpenStatus(new Date(iso));

test("segunda 9h local: aberto até 17h", () =>
  assert.deepEqual(at("2026-12-07T12:00:00Z"), { open: true, text: "Aberto agora, até 17h" }));
test("segunda 8h00 em ponto: aberto", () =>
  assert.equal(at("2026-12-07T11:00:00Z").open, true));
test("segunda 7h59: abre hoje", () =>
  assert.deepEqual(at("2026-12-07T10:59:00Z"), { open: false, text: "Fechado agora. Abre hoje às 8h" }));
test("sexta 17h00 em ponto: fechado, abre amanhã (sábado)", () =>
  assert.deepEqual(at("2026-12-11T20:00:00Z"), { open: false, text: "Fechado agora. Abre amanhã às 8h" }));
test("sábado 10h: aberto até 13h", () =>
  assert.deepEqual(at("2026-12-12T13:00:00Z"), { open: true, text: "Aberto agora, até 13h" }));
test("sábado 14h: abre segunda", () =>
  assert.deepEqual(at("2026-12-12T17:00:00Z"), { open: false, text: "Fechado agora. Abre segunda às 8h" }));
test("domingo 19h50 local (visitante em Lisboa já na segunda 0h50 dele): abre amanhã", () =>
  assert.deepEqual(at("2026-12-13T22:50:00Z"), { open: false, text: "Fechado agora. Abre amanhã às 8h" }));
test("domingo 23h30 local, que já é segunda em UTC: continua domingo", () =>
  assert.deepEqual(at("2026-12-14T02:30:00Z"), { open: false, text: "Fechado agora. Abre amanhã às 8h" }));
