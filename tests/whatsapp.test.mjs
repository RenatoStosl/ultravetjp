import { test } from "node:test";
import assert from "node:assert/strict";
import { whatsappLink, MESSAGES, EXAM_MESSAGES } from "../js/whatsapp.mjs";

test("link codifica acentos em UTF-8", () =>
  assert.equal(
    whatsappLink("Olá! Tenho um pedido de exame e gostaria de agendar."),
    "https://api.whatsapp.com/send?phone=5583998715790&text=Ol%C3%A1!%20Tenho%20um%20pedido%20de%20exame%20e%20gostaria%20de%20agendar.",
  ));

test("mensagens fixadas pelo spec", () => {
  assert.equal(MESSAGES.pedido, "Olá! Tenho um pedido de exame e gostaria de agendar.");
  assert.equal(MESSAGES.duvida, "Olá! Gostaria de tirar uma dúvida sobre exames.");
  assert.equal(MESSAGES.volante, "Olá! Gostaria de agendar um exame volante.");
  assert.deepEqual(EXAM_MESSAGES, {
    ultrassom: "Olá! Gostaria de agendar uma ultrassonografia.",
    eco: "Olá! Gostaria de agendar um ecocardiograma.",
    eletro: "Olá! Gostaria de agendar um eletrocardiograma.",
    cistocentese: "Olá! Gostaria de agendar uma cistocentese guiada.",
    raiox: "Olá! Gostaria de agendar um raio-X volante.",
  });
});
