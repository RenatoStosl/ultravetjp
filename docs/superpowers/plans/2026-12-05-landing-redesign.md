# Novo layout da landing page UltraVet JP: plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reescrever a landing page em torno de "mande a foto do pedido de exame pelo
WhatsApp", com o leque do ultrassom como único elemento visual marcante e sem cara de
página gerada por IA.

**Architecture:** Site estático (HTML + CSS + JS, sem build) servido pela Vercel. A
lógica que dá para testar fica em módulos ES puros (`js/hours.mjs` e
`js/whatsapp.mjs`), testados com `node --test`. O HTML funciona sem JS: os links do
WhatsApp são estáticos e o JS só acrescenta o status "aberto agora". Um teste de página
lê `index.html` e `css/style.css` e verifica o conteúdo e as regras de "sem cara de IA".

**Tech Stack:** HTML5, CSS (custom properties, `clip-path`, `text-wrap: balance`), ES
modules no navegador, Node 26 (`node:test`, sem dependências), `sips` do macOS para as
imagens, Chrome headless para os screenshots.

**Spec:** `docs/superpowers/specs/2026-12-05-landing-redesign-design.md`

## Global Constraints

- Sem `package.json` e sem dependências: a Vercel continua servindo arquivos estáticos.
  Módulos e testes usam a extensão `.mjs`.
- WhatsApp: telefone `5583998715790`. URL base `https://api.whatsapp.com/send?phone=5583998715790&text=`.
- Horário (fuso `America/Fortaleza`): seg–sex 8h–17h, sáb 8h–13h, dom fechado. 17:00 já
  conta como fechado e 8:00 como aberto.
- Google: 5,0, **263 avaliações**, link `https://www.google.com/search?q=ultravet+jp`.
- Preços: Ultrassonografia R$ 100, Ecocardiograma R$ 150, Eletrocardiograma R$ 80.
  Cistocentese guiada: "valor sob consulta". Raio-X: só volante, "valor sob consulta".
  Nota: "No atendimento volante, valores sob consulta."
- Cores: Pinho `#1F4742`, Monitor `#12332B`, Sálvia `#A8C4BA`, Vermelho JP `#C8321F`
  (hover `#B82E1C`, só para agendamento e status aberto), Papel `#F4F7F5`, Tinta
  `#1A2620`, Branco `#FFFFFF`.
- Fonte única: Atkinson Hyperlegible Next, pesos 300..800, via Google Fonts
  (`family=Atkinson+Hyperlegible+Next:wght@300..800&display=swap`). Corpo com 17px no
  mobile e 18px a partir de 768px.
- Copy em pt-BR, voz ativa, "a gente". Proibidos: "Precisão diagnóstica", "Tecnologia de
  referência", "excelência", "humanizado", "sem burocracia", "Saiba mais".
- Proibidos no HTML: `·` (ponto no meio), `→`, `data-reveal`, depoimentos (não há texto
  literal).
- Proibidos no CSS: `text-transform: uppercase`, `linear-gradient`, `radial-gradient`,
  `translateY` em `:hover`.
- Contraste: pelo menos 4,5:1 para todo par texto/fundo declarado no teste de contraste.
- `prefers-reduced-motion: reduce` desliga a varredura do leque e a rolagem suave.
- Commits: só com autorização do Renato (pedir no início da execução). Trabalhar na
  branch `redesign-landing`, criada a partir de `main` depois de commitar ou descartar
  as correções pendentes, conforme a decisão dele.

## Review Focus

1. **Status perto da virada do dia ou visitante em outro fuso:** um visitante de Lisboa
   às 23h50 de domingo no horário dele (19h50 em João Pessoa) deve ver "Fechado agora.
   Abre amanhã às 8h". O cálculo é sempre no fuso de Fortaleza. Teste na Task 1.
2. **Página sem JS ou com o módulo falhando:** todos os botões do WhatsApp continuam
   funcionando, os horários fixos aparecem e o espaço do status não fica vazio nem
   mostra "undefined". Teste de página na Task 3 (links estáticos) e checagem manual na
   Task 6.
3. **Celular pequeno (375×667):** o botão "Enviar pedido pelo WhatsApp" aparece sem
   rolar e o leque não cobre o título. Screenshot na Task 7.
4. **Acentos na mensagem do WhatsApp** ("Olá", "exame"): precisam chegar intactos, com
   codificação UTF-8 correta na URL. Teste na Task 1.
5. **Barra fixa do mobile tapando conteúdo:** o rodapé e o último bloco não podem ficar
   escondidos atrás dela (`padding-bottom` no `body`). Screenshot na Task 7.

---

## Mapa de arquivos

| Arquivo | Responsabilidade |
|---|---|
| `js/hours.mjs` | Tabela de horários e `getOpenStatus(now)`. Lógica pura, sem DOM. |
| `js/whatsapp.mjs` | Mensagens prontas e `whatsappLink(text)`. Lógica pura. |
| `js/main.mjs` | Liga a lógica ao DOM: status, menu mobile, âncoras, dia de hoje na tabela. |
| `index.html` | Reescrito por inteiro: estrutura, copy e links estáticos. |
| `css/style.css` | Reescrito por inteiro: tokens, tipografia, seções e leque. |
| `img/fachada.webp` (ou `.jpg`) | Foto da fachada otimizada para o leque. |
| `img/logo-branco.png`, `img/logo-cor.png` | Logos redimensionados (cerca de 480px de largura). |
| `favicon.png` | Símbolo do logo, 192×192. |
| `tests/hours.test.mjs`, `tests/whatsapp.test.mjs`, `tests/page.test.mjs`, `tests/contrast.test.mjs` | Testes com `node --test tests/`. |
| Removidos | `js/main.js`, `favicon.svg` (aponta para uma imagem externa, o que não funciona em favicon), `img/care.png` (não é usado). |

---

### Task 1: Lógica de horário e de links do WhatsApp

**Files:**
- Create: `js/hours.mjs`, `js/whatsapp.mjs`, `tests/hours.test.mjs`, `tests/whatsapp.test.mjs`

**Interfaces:**
- Produces:
  - `export const HOURS: Record<0..6, null | {open: number, close: number}>` (horas
    inteiras; 0 = domingo): `{0:null, 1..5:{open:8,close:17}, 6:{open:8,close:13}}`
  - `export function getOpenStatus(now: Date): { open: boolean, text: string }`
  - `export const PHONE = "5583998715790"`
  - `export const MESSAGES = { pedido, duvida, volante }` (strings)
  - `export const EXAM_MESSAGES = { ultrassom, eco, eletro, cistocentese, raiox }` (strings)
  - `export function whatsappLink(text: string): string`

- [ ] **Step 1: Escrever os testes que falham**

`tests/hours.test.mjs`. Os instantes estão em UTC; João Pessoa é UTC-3, sem horário de
verão.

```js
import { test } from "node:test";
import assert from "node:assert/strict";
import { getOpenStatus } from "../js/hours.mjs";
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
```

`tests/whatsapp.test.mjs`:

```js
import { test } from "node:test";
import assert from "node:assert/strict";
import { whatsappLink, MESSAGES, EXAM_MESSAGES } from "../js/whatsapp.mjs";

test("link codifica acentos em UTF-8", () =>
  assert.equal(whatsappLink("Olá! Tenho um pedido de exame e gostaria de agendar."),
    "https://api.whatsapp.com/send?phone=5583998715790&text=Ol%C3%A1!%20Tenho%20um%20pedido%20de%20exame%20e%20gostaria%20de%20agendar."));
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
```

- [ ] **Step 2: Rodar e confirmar que falham**

Run: `node --test tests/`
Expected: FAIL com `Cannot find module '../js/hours.mjs'`.

- [ ] **Step 3: Implementar `js/hours.mjs` e `js/whatsapp.mjs`**

`getOpenStatus`: obter o dia da semana, a hora e o minuto em `America/Fortaleza` com
`Intl.DateTimeFormat("en-US", { timeZone, weekday: "short", hour: "numeric", minute:
"numeric", hourCycle: "h23" }).formatToParts(now)`. Aberto se `open <= hora+min/60 < close`.
Se estiver fechado, procurar o próximo dia com horário: hoje, se ainda for antes de
abrir; senão, a partir de amanhã. O texto é "hoje" se for o mesmo dia, "amanhã" se
faltar 1 dia, ou o nome do dia em minúsculas (`["domingo","segunda","terça","quarta",
"quinta","sexta","sábado"]`). `whatsappLink` usa `encodeURIComponent`.

- [ ] **Step 4: Rodar e confirmar que passam**

Run: `node --test tests/`
Expected: todos os testes passam, nenhum falha.

- [ ] **Step 5: Commit** (se autorizado)

```bash
git add js/hours.mjs js/whatsapp.mjs tests/hours.test.mjs tests/whatsapp.test.mjs
git commit -m "feat: lógica de horário de funcionamento e links do WhatsApp"
```

---

### Task 2: Imagens otimizadas e favicon

**Files:**
- Create: `img/fachada.webp` (ou `img/fachada.jpg`), `img/logo-branco.png`, `img/logo-cor.png`, `favicon.png`
- Delete: `favicon.svg`, `img/care.png`

**Interfaces:**
- Produces: os caminhos acima, usados nas Tasks 3 e 5. Anotar as dimensões reais da
  fachada (`sips -g pixelWidth -g pixelHeight`) para os atributos `width` e `height`.

- [ ] **Step 1: Gerar a fachada** a partir de `img/ultravet-frente.jpg` com largura de
  1200px. Tentar `sips -s format webp -s formatOptions 70`. Se o `sips` não gravar WebP,
  usar `-s format jpeg -s formatOptions 62` e o nome `.jpg`. Meta: no máximo 150 KB
  (`du -k`).
- [ ] **Step 2: Gerar os logos** a partir de `img/ULTRAVETJP VETOR OFICIAL-03.png`
  (branco) e `-06.png` (cor), com `sips -Z 480`. Conferir que cada um fica com no máximo
  30 KB.
- [ ] **Step 3: Gerar `favicon.png`.** Recortar o símbolo do `-06.png` na região usada
  pelo `favicon.svg` atual (x=1470, y=650, largura 1020, altura 1100) com `sips -c 1100
  1020 --cropOffset 650 1470`. Depois deixar quadrado com `sips -p 1100 1100` e reduzir
  com `sips -Z 192`. Abrir com Read e confirmar que mostra só o símbolo, sem o texto.
- [ ] **Step 4: Apagar** `favicon.svg` e `img/care.png`. Rodar `grep -rn "care.png\|favicon.svg" --include=*.html --include=*.css --include=*.js --include=*.mjs .` e confirmar que não aparece nenhuma referência.
- [ ] **Step 5: Commit** (se autorizado): `git add -A img favicon.png favicon.svg && git commit -m "perf: imagens otimizadas e favicon estático"`

---

### Task 3: HTML novo (estrutura e texto)

**Files:**
- Modify (reescrita completa): `index.html`
- Create: `tests/page.test.mjs`

**Interfaces:**
- Consumes: `whatsappLink`, `MESSAGES`, `EXAM_MESSAGES` (Task 1); imagens (Task 2).
- Produces para as Tasks 4–6 (ids e classes fixos):
  - `#topo` (header), `#menu` (nav), `#menu-toggle` (botão)
  - `[data-status]`: elementos que recebem o texto do status. Ficam no header, no hero e
    na barra mobile. Começam com o atributo `hidden` e o JS remove.
  - `.leque` no hero, com um `<svg>` inline e `clipPath id="leque-clip"`. A Task 5
    define o conteúdo; aqui entra só o contêiner com `aria-hidden="true"`.
  - Seções: `#como-funciona`, `#exames`, `#por-que`, `#avaliacoes`, `#convenios`,
    `#volante`, `#onde`
  - Tabela de horários: `<table class="horarios">` com `<tr data-dia="1-5">`,
    `<tr data-dia="6">` e `<tr data-dia="0">`
  - Barra mobile: `<div class="barra-agendar">`

- [ ] **Step 1: Escrever `tests/page.test.mjs`** (lê os arquivos com `fs.readFileSync`):

```js
// índices dos asserts, todos sobre o texto de index.html (html) e css/style.css (css)
test("sem cara de IA no HTML", () => {
  for (const banned of ["·", "→", "data-reveal", "Precisão diagnóstica", "Tecnologia de referência",
    "excelência", "humanizado", "sem burocracia", "Saiba mais"])
    assert.ok(!html.includes(banned), banned);
});
test("sem cara de IA no CSS", () => {
  for (const re of [/text-transform:\s*uppercase/, /linear-gradient/, /radial-gradient/, /:hover[^{]*\{[^}]*translateY/])
    assert.doesNotMatch(css, re);
});
test("todo link do WhatsApp é um link gerado por whatsappLink com mensagem do spec", () => {
  const allowed = new Set([...Object.values(MESSAGES), ...Object.values(EXAM_MESSAGES)].map(whatsappLink));
  const hrefs = [...html.matchAll(/href="(https:\/\/api\.whatsapp\.com[^"]+)"/g)].map(m => m[1].replaceAll("&amp;", "&"));
  assert.ok(hrefs.length >= 8);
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
```

- [ ] **Step 2: Rodar e confirmar que falha:** `node --test tests/page.test.mjs`. O
  esperado é falhar no HTML atual (por exemplo, em "·" e "data-reveal").

- [ ] **Step 3: Reescrever `index.html`** seguindo a "Estrutura da página" e a seção "Sem
  cara de IA → Texto" do spec. Copy fixada:
  - `<title>`: "UltraVet JP | Ultrassom e exames de imagem para cães e gatos em João Pessoa"
  - Hero h1: "Seu veterinário pediu um exame de imagem?" Parágrafo: "Mande a foto do
    pedido pelo WhatsApp e a gente agenda. O laudo sai no mesmo atendimento." Botões:
    "Enviar pedido pelo WhatsApp" (`MESSAGES.pedido`) e o link "Ver exames e preços"
    (`#exames`). Nota: "5,0 no Google, 263 avaliações", com link para o Google.
  - Como funciona, em `<ol>`: "Envie a foto do pedido", "Escolha o horário", "Saia com
    o laudo".
  - Exames, em `<ul>`: cada `<li>` tem nome, uma linha de descrição (ultrassom:
    "Abdominal, gestacional, cervical, torácica, oftálmica e articular"; eco e eletro:
    "Avaliação do coração feita por médico veterinário"; cistocentese: "Coleta de urina
    guiada por ultrassom"; raio-X: "Só no atendimento volante"), preço e o link "Agendar
    {exame}". Embaixo: "Não tem pedido? Fale com a gente" (`MESSAGES.duvida`).
  - Por que aqui: "Laudo no mesmo atendimento" (bloco grande), "Salas separadas para
    cães e gatos", "Cardiologia feita por médicos veterinários".
  - Avaliações: a nota grande, a frase "263 tutores avaliaram a gente no Google" e o
    link "Ler as avaliações no Google". Sem citações.
  - Convênios: os 6 logos com `alt` igual ao nome do plano, e "Confirme a cobertura do
    seu plano na hora de agendar."
  - Volante: "Exame volante: raio-X, ultrassom, eletro e eco onde o paciente está, em
    casa ou na clínica parceira." Botão "Pedir exame volante" (`MESSAGES.volante`).
  - Onde: o endereço completo atual, "Como chegar" com link
    `https://www.google.com/maps/search/?api=1&query=Av.+Umbuzeiro,+1255+Manaíra+João+Pessoa`,
    a tabela de horários ("Segunda a sexta / 8h às 17h", "Sábado / 8h às 13h",
    "Domingo / Fechado"), o WhatsApp e o Instagram. **Sem telefone fixo** até o Renato
    confirmar.
  - Nav: "Exames", "Convênios", "Onde estamos", "Ver laudo" (SimplesPet, com
    `target="_blank" rel="noopener"`), "Agendar".
  - Fontes: `preconnect` + o link do Google Fonts definido nas Global Constraints.
    Favicon: `favicon.png`. Manter o script do Vercel Insights.

- [ ] **Step 4: Rodar e confirmar que passa:** `node --test tests/page.test.mjs`. O
  teste de CSS ainda pode falhar com o CSS antigo, e tudo bem: ele passa na Task 4.
- [ ] **Step 5: Commit** (se autorizado): `git commit -am "feat: nova estrutura e texto da landing page"` (incluir `tests/page.test.mjs`)

---

### Task 4: CSS novo (tokens, tipografia, seções, contraste)

**Files:**
- Modify (reescrita completa): `css/style.css`
- Create: `tests/contrast.test.mjs`

**Interfaces:**
- Consumes: os ids e classes da Task 3.
- Produces: custom properties `--pinho`, `--monitor`, `--salvia`, `--vermelho`,
  `--vermelho-hover`, `--papel`, `--tinta`, `--branco`, `--texto-suave` (texto
  secundário sobre papel), usadas pela Task 5.

- [ ] **Step 1: Escrever `tests/contrast.test.mjs`.** O teste lê os valores das
  variáveis no `:root` de `css/style.css` (regex `--nome:\s*(#[0-9a-f]{6})`, sem
  diferenciar maiúsculas) e verifica a razão WCAG de pelo menos 4,5 para cada par:
  `tinta/papel`, `texto-suave/papel`, `texto-suave/branco`, `branco/vermelho`,
  `branco/vermelho-hover`, `branco/pinho`, `salvia/pinho`, `salvia/monitor`,
  `branco/monitor`, `tinta/branco`. Também verifica que `--vermelho` é `#c8321f`. A
  fórmula de luminância relativa é a da WCAG 2.x.
- [ ] **Step 2: Rodar e confirmar que falha:** `node --test tests/contrast.test.mjs`. O
  esperado é falhar porque as variáveis ainda não existem.
- [ ] **Step 3: Reescrever `css/style.css`**, mobile-first, com breakpoints em 768px e
  1024px:
  - Tokens com os valores das Global Constraints e `--texto-suave: #4d5f56`.
  - Tipografia: `--fs-corpo` 1.0625rem, 1.125rem a partir de 768px; h1 com
    `clamp(2.5rem, 6vw, 4rem)`, peso 700, entrelinha 1.05, `text-wrap: balance`;
    `max-width: 65ch` nos parágrafos.
  - Layout alinhado à esquerda. Exames numa lista com divisórias de 1px (sem cartões).
    "Laudo no mesmo atendimento" num bloco maior que os outros dois itens. Convênios
    numa faixa de logos com 48px de altura e `filter: none`. Raios variados por papel:
    botões com raio total, o bloco do volante com 4px, imagens sem raio.
  - Fundos escuros só no hero, no `#volante` e no rodapé.
  - `.barra-agendar`: fixa no rodapé abaixo de 768px, com
    `padding-bottom: env(safe-area-inset-bottom)` e `body { padding-bottom: <altura da
    barra> }`. Escondida a partir de 768px.
  - Foco: `:focus-visible { outline: 2px solid var(--vermelho); outline-offset: 3px }`,
    com contorno branco dentro das áreas escuras. Alvos de toque de pelo menos 44px.
  - Respeitar todas as proibições de CSS das Global Constraints.
- [ ] **Step 4: Rodar a suíte inteira:** `node --test tests/`. O esperado é passar tudo.
- [ ] **Step 5: Commit** (se autorizado): `git commit -am "feat: novo sistema visual e layout"` (incluir o teste de contraste)

---

### Task 5: O leque do ultrassom no hero

**Files:**
- Modify: `index.html` (conteúdo do `.leque`), `css/style.css` (seção `/* leque */`)

**Interfaces:**
- Consumes: `.leque` (Task 3), tokens (Task 4), a foto da fachada (Task 2).

- [ ] **Step 1: Montar o SVG.** `viewBox="0 0 680 540"`. O clip do setor tem a ponta em
  (340,0), raio 540 e abertura de ±37,5°:
  `M340 0 L11.3 428.4 A540 540 0 0 0 668.7 428.4 Z`. Dentro do clip ficam, nesta ordem:
  - um retângulo `--monitor`;
  - a foto da fachada como `<image preserveAspectRatio="xMidYMid slice">`, com filtro
    duotone (`feColorMatrix` em tons de cinza seguido de `feComponentTransfer`
    mapeando para Monitor→Sálvia);
  - um retângulo com ruído `feTurbulence` (baseFrequency de cerca de 0.9, opacidade em
    torno de 0.12).

  Na borda direita, de 30 a 40 marcas curtas perpendiculares, com uma marca maior a cada
  5. Linhas de 1px em Sálvia com opacidade 0.5. Sem números e sem texto.
- [ ] **Step 2: Posicionar.** A partir de 1024px: grid de duas colunas, com o leque
  ocupando cerca de 45% à direita e alinhado ao topo do h1. Abaixo de 1024px: o leque
  fica `position: absolute` no topo à direita, com cerca de 70% da largura, deslocado
  para fora da borda direita e com `z-index` atrás do texto. O texto fica legível por
  cima: conferir o contraste do h1 branco sobre a parte mais clara do leque e, se for
  preciso, baixar a opacidade do leque no mobile.
- [ ] **Step 3: Animar a varredura.** O contêiner `.leque` anima de
  `clip-path: polygon(50% 0, 50% 100%, 50% 100%)` até
  `polygon(50% 0, -10% 100%, 110% 100%)` em 900ms, com
  `cubic-bezier(0.22, 1, 0.36, 1)`. Dentro de `@media (prefers-reduced-motion: reduce)`
  vale `animation: none`. Não pode haver nenhuma outra `@keyframes` na página.
- [ ] **Step 4: Verificar.** Rodar `node --test tests/` (o esperado é passar tudo) e
  `grep -c "@keyframes" css/style.css` (o esperado é 1).
- [ ] **Step 5: Commit** (se autorizado): `git commit -am "feat: leque do ultrassom no hero"`

---

### Task 6: JS da página (status, menu, âncoras)

**Files:**
- Create: `js/main.mjs`
- Delete: `js/main.js`

**Interfaces:**
- Consumes: `getOpenStatus` e `HOURS` (Task 1); `[data-status]`, `#menu`,
  `#menu-toggle`, `#topo` e `tr[data-dia]` (Task 3).

- [ ] **Step 1: Implementar `js/main.mjs`:**
  - `renderStatus()`: chama `getOpenStatus(new Date())` e, em cada `[data-status]`,
    preenche o texto, troca a classe `is-open`/`is-closed` e remove o `hidden`. Roda ao
    carregar e a cada 60s.
  - Destacar o dia de hoje (no fuso de Fortaleza) na tabela com `aria-current="date"`
    na `tr` correspondente.
  - Menu mobile: abrir e fechar alternando `aria-expanded` e o `aria-label` ("Abrir
    menu"/"Fechar menu"). Fecha com clique em link, clique fora e Esc; no Esc, o foco
    volta ao botão.
  - Âncoras internas: rolagem compensando a altura de `#topo`, com
    `behavior: "auto"` quando o visitante pediu menos movimento.
  - Header: classe `is-scrolled` quando `scrollY > 30`.
- [ ] **Step 2: Apagar `js/main.js`** e confirmar que nada o referencia:
  `grep -rn 'main.js"' index.html` não deve retornar nada.
- [ ] **Step 3: Verificar no navegador.** Capturar um screenshot de 1440×900 (comando
  da Task 7) e conferir que o status aparece no header e no hero. Depois capturar uma
  cópia temporária no scratchpad com o `<script type="module">` removido e conferir que
  nenhum status aparece, que não sobra espaço vazio e que os horários fixos continuam
  visíveis (Review Focus 2).
- [ ] **Step 4: Commit** (se autorizado): `git add -A js && git commit -m "feat: status de funcionamento e navegação"`

---

### Task 7: Revisão visual e checklist "sem cara de IA"

**Files:**
- Modify: `index.html` e `css/style.css` (apenas os ajustes que a revisão encontrar)

- [ ] **Step 1: Capturar os screenshots.** Usar o Chrome headless com
  `--user-data-dir` no scratchpad. Para larguras menores que 500px, colocar a página
  dentro de um `<iframe>` com a largura desejada (o headless tem largura mínima de
  janela). Capturar em 375×667, 390×844, 768×1024, 1024×768 e 1440×900, com o hero sem
  rolar. Para a página inteira, usar uma cópia no scratchpad com `.hero{min-height:
  auto}`.
- [ ] **Step 2: Conferir o Review Focus 3 e 5.** Em 375×667, o botão "Enviar pedido
  pelo WhatsApp" aparece inteiro sem rolar e o leque não cobre o h1. Na página inteira
  em 390px, o rodapé termina acima da barra fixa.
- [ ] **Step 3: Passar o checklist da seção "Sem cara de IA" do spec,** item por item,
  olhando os screenshots. Anotar o resultado de cada item na mensagem final. Retirar
  um enfeite antes de entregar.
- [ ] **Step 4: Revisar o texto.** Ler a página e cortar toda frase que serviria para
  qualquer outra clínica.
- [ ] **Step 5: Rodar a suíte inteira:** `node --test tests/`. O esperado é passar tudo.
- [ ] **Step 6: Commit** (se autorizado): `git commit -am "polish: ajustes da revisão visual"`
