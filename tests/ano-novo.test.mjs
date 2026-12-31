import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const root = new URL("../", import.meta.url);
const html = readFileSync(new URL("2027.html", root), "utf8");

test("/2027 é servido por 2027.html via cleanUrls", () => {
  assert.equal(JSON.parse(readFileSync(new URL("vercel.json", root), "utf8")).cleanUrls, true);
});

test("imagens existem e têm alt", () => {
  for (const [, src] of html.matchAll(/src="(img\/[^"]+)"/g)) assert.ok(existsSync(new URL(src, root)), src);
  for (const tag of html.match(/<img\b[^>]*>/g)) assert.match(tag, /alt="/, tag);
  assert.ok(existsSync(new URL("img/2027/og.png", root)));
  assert.match(html, /property="og:image" content="https:\/\/www\.ultravetjp\.com\.br\/img\/2027\/og\.png"/);
});

test("abre direto no gato (a capa do cachorro fica no PDF), sem links", () => {
  const passos = html.match(/<(button|div) class="passo[^"]*"[^>]*>/g);
  assert.equal(passos.length, 2);
  assert.doesNotMatch(passos[0], /hidden/);
  assert.match(html.slice(html.indexOf(passos[0]), html.indexOf(passos[1])), /gato\.jpg/);
  assert.equal(html.match(/<span class="feito">|<span><\/span>/g).length, 2);
  assert.doesNotMatch(html, /envelope|class="selo"/);
  assert.doesNotMatch(html, /href="[^"]*(whatsapp|index\.html)/i);
});

test("script clássico, funciona sem servidor", () => {
  assert.doesNotMatch(html, /type="module"/);
});
