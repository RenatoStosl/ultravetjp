import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { whatsappLink, MESSAGES, EXAM_MESSAGES } from "../js/whatsapp.mjs";

const root = new URL("../", import.meta.url);
const html = readFileSync(new URL("index.html", root), "utf8");
const css = readFileSync(new URL("css/style.css", root), "utf8");

test("sem cara de IA no HTML", () => {
  for (const banned of ["·", "→", "data-reveal", "Precisão diagnóstica", "Tecnologia de referência",
    "excelência", "humanizado", "sem burocracia", "Saiba mais"])
    assert.ok(!html.includes(banned), `encontrado no HTML: ${banned}`);
});

test("sem cara de IA no CSS", () => {
  for (const re of [/text-transform:\s*uppercase/, /linear-gradient/, /radial-gradient/, /:hover[^{]*\{[^}]*translateY/])
    assert.doesNotMatch(css, re);
});

test("todo link do WhatsApp é um link gerado por whatsappLink com mensagem do spec", () => {
  const allowed = new Set([...Object.values(MESSAGES), ...Object.values(EXAM_MESSAGES)].map(whatsappLink));
  const hrefs = [...html.matchAll(/href="(https:\/\/api\.whatsapp\.com[^"]+)"/g)].map((m) => m[1].replaceAll("&amp;", "&"));
  assert.ok(hrefs.length >= 8, `só ${hrefs.length} links`);
  for (const h of hrefs) assert.ok(allowed.has(h), h);
  for (const m of Object.values(EXAM_MESSAGES)) assert.ok(hrefs.includes(whatsappLink(m)), m);
});

test("fatos do spec presentes", () => {
  for (const s of ["263 avaliações", "5,0", "R$ 100", "R$ 150", "R$ 80", "valor sob consulta",
    "No atendimento volante, valores sob consulta.", "Av. Umbuzeiro, 1255", "Manaíra",
    "8h às 13h", "Seu veterinário pediu um exame de imagem?", "Enviar pedido pelo WhatsApp",
    "meu.simplespet.com.br", "Ver laudo"])
    assert.ok(html.includes(s), s);
});

test("acessibilidade básica", () => {
  assert.match(html, /<html lang="pt-BR">/);
  for (const img of html.match(/<img [^>]*>/g)) assert.match(img, /alt="/);
  assert.match(html, /id="menu-toggle"[^>]*aria-controls="menu"[^>]*aria-expanded="false"/);
  assert.match(html, /<script type="module" src="js\/main\.mjs">/);
});

test("hero usa as ondas do logo e a fachada vai para Onde estamos", () => {
  assert.ok(!html.includes("leque"), "o leque saiu");
  assert.match(html, /<div class="ondas" aria-hidden="true">/);
  const onde = html.slice(html.indexOf('id="onde"'));
  assert.match(onde, /<img [^>]*src="img\/fachada\.jpg"[^>]*alt="[^"]{10,}"/);
});

test("cabeçalho legível sem JS: fundo escuro fixo, sem estado transparente", () => {
  const topo = css.match(/\n\.topo \{([^}]*)\}/)?.[1] ?? "";
  assert.match(topo, /background:\s*var\(--pinho\)/);
  assert.doesNotMatch(css, /\.topo\.is-scrolled[^{]*\{[^}]*background:\s*var\(--papel\)/);
});

test("teclado: o botão do menu vem antes do menu no DOM", () => {
  assert.ok(html.indexOf('id="menu-toggle"') < html.indexOf('id="menu"'));
});

test("tablet mantém a barra de agendar até 1023px", () => {
  assert.doesNotMatch(css, /@media \(min-width: 768px\) \{\s*\.barra-agendar \{\s*display: none;/);
  assert.match(css, /@media \(min-width: 1024px\) \{\s*\.barra-agendar \{\s*display: none;/);
});

test("foto da fachada sem recorte no desktop", () => {
  assert.doesNotMatch(css, /aspect-ratio:\s*21\s*\/\s*8/);
});

test("menu funciona sem módulos ES (file://, módulo bloqueado): script comum próprio", () => {
  assert.match(html, /<script src="js\/menu\.js" defer><\/script>/);
  const menuJs = readFileSync(new URL("js/menu.js", root), "utf8");
  assert.doesNotMatch(menuJs, /^\s*(import|export)\s/m);
  assert.match(menuJs, /getElementById\("menu-toggle"\)/);
  const mainJs = readFileSync(new URL("js/main.mjs", root), "utf8");
  assert.doesNotMatch(mainJs, /menu-toggle/);
});

test("botão do menu fica no canto direito mesmo sem o status", () => {
  assert.match(css, /\.status--topo\[hidden\] \+ \.menu-toggle \{\s*margin-left: auto;/);
});

test("botão grande do hero pode quebrar linha em telas de 320px", () => {
  assert.match(css, /\.btn--grande \{[^}]*white-space:\s*normal/);
});
