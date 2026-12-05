import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../css/style.css", import.meta.url), "utf8");
const root = css.match(/:root\s*\{([^}]*)\}/)?.[1] ?? "";
const token = (name) => {
  const m = root.match(new RegExp(`--${name}:\\s*(#[0-9a-f]{6})`, "i"));
  assert.ok(m, `token --${name} ausente`);
  return m[1];
};

const channel = (v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => channel(parseInt(hex.slice(i, i + 2), 16) / 255));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const pairs = [
  ["tinta", "papel"], ["texto-suave", "papel"], ["texto-suave", "branco"],
  ["branco", "vermelho"], ["branco", "vermelho-hover"], ["branco", "pinho"],
  ["salvia", "pinho"], ["salvia", "monitor"], ["branco", "monitor"], ["tinta", "branco"],
];

for (const [fg, bg] of pairs) {
  test(`contraste --${fg} sobre --${bg} >= 4.5`, () => {
    const r = ratio(token(fg), token(bg));
    assert.ok(r >= 4.5, `${r.toFixed(2)}:1`);
  });
}

test("vermelho de agendamento é #c8321f", () => assert.equal(token("vermelho").toLowerCase(), "#c8321f"));
