# UltraVet JP — novo layout da landing page

Data: 2026-12-05
Status: aprovado pelo Renato em 2026-12-05 (sem fotos próprias)

## Intenção

A página existe para gerar **mais agendamentos pelo WhatsApp**. Quem chega a uma clínica
de diagnóstico por imagem quase sempre já tem um pedido de exame do veterinário dele. O
novo layout parte disso: a ação principal é "mande a foto do pedido pelo WhatsApp e a
gente agenda". Todo o resto (exames, provas de confiança, convênios, localização) existe
para tirar dúvidas que impedem esse clique.

Público: tutores de cães e gatos em João Pessoa, quase sempre no celular, chegando pelo
Google, pelo Instagram ou pela indicação do veterinário. Público secundário: clínicas
parceiras que pedem exame volante.

## Objetivos

- Deixar claro em menos de 5 segundos o que é a clínica e como agendar.
- Botão de agendamento visível sem rolar no celular (tela de 390×700) e sempre
  acessível depois, por uma barra fixa no rodapé.
- Cada exame com seu próprio botão de WhatsApp, já com a mensagem pronta.
- Mostrar a nota do Google (5,0, 263 avaliações) e se a clínica está aberta agora.
- Ter uma identidade visual própria: o leque do ultrassom como elemento marcante.
- Manter as correções de acessibilidade já feitas: contraste mínimo de 4,5:1, contorno
  de foco visível, respeito à preferência de menos movimento e carrossel com pausa.

## Fora do escopo

- Sistema de agendamento online, agenda ou formulário com servidor.
- CMS, blog e páginas extras.
- Mudança de logo ou das cores da marca.
- Rastrear conversão por botão. Fica como sugestão para depois (ver "Para depois").

## O que seria um fracasso mesmo funcionando

- Depoimentos inventados ou reescritos que pareçam falsos.
- Uma página com cara de template: rótulo em caixa alta acima de cada título, a última
  linha de todo título em itálico colorido, animação de entrada em cada bloco, todo o
  conteúdo em cartões iguais.
- Celular lento por causa de imagem pesada no hero.
- Status "Aberto agora" errado na maior parte do tempo.

## Restrições

- Site estático: HTML, CSS e JS sem framework e sem etapa de build, hospedado na Vercel
  (o Vercel Insights já está ligado).
- WhatsApp: (83) 99871-5790. O link `wa.me`/`api.whatsapp.com` aceita só texto
  pronto, não aceita anexo. A foto do pedido o tutor manda dentro do WhatsApp.
- Horário: segunda a sexta 8h–17h, sábado 8h–13h, domingo fechado.
- Portal de resultados: SimplesPet (link atual).
- Logos dos convênios já estão em `img/`.
- Sem fotos próprias: o único material fotográfico é a foto da fachada.

## O que o Instagram já mostra (print enviado pelo Renato)

- **Preços públicos** no post fixado "Exames de imagem para o seu pet": Ultrassonografia
  R$ 100, Ecocardiograma R$ 150, Eletrocardiograma R$ 80. Raio-X só no atendimento
  volante, com valor sob consulta. "No atendimento volante, valores sob consulta."
- **Linguagem visual:** verde-azulado com os arcos de onda do logo em branco, como padrão
  de fundo. O leque da página deve parecer da mesma família desses arcos.
- **Diferenciais que a própria clínica usa:** laudo no mesmo dia, ambientes separados
  para cães e gatos, atendimento humanizado.
- **Laudo pelo celular:** o post "Veja os laudos do seu pet pelo celular" sobre o
  SimplesPet. O link "Resultados" vira "Ver laudo".

## Abordagens consideradas

| | Direção | Ganha | Perde |
|---|---|---|---|
| **A** | "Recebi um pedido de exame": a página inteira gira em torno de enviar o pedido pelo WhatsApp | Foco total na conversão | Menos personalidade visual |
| B | "Sala de exame": o leque do ultrassom como centro de uma página editorial | Identidade forte | Agendar vira um passo secundário |
| C | "Gente e bichos": fotos da equipe e dos pacientes | Muita confiança | Depende de fotos reais, que ainda não temos |

**Escolhida pelo Renato: A, usando da B o leque do ultrassom** como único elemento
visual marcante, no hero.

## Mudança aprovada em 2026-12-05: ondas no lugar do leque

Depois de ver a página pronta, o Renato não gostou do leque. **O elemento marcante
passa a ser as ondas do logo**: arcos concêntricos grossos e de pontas arredondadas que
abrem para cima e para a direita, como no símbolo e nos fundos dos posts do Instagram.
Ficam em Sálvia, com opacidade decrescente para fora, e aparecem uma após a outra ao
carregar a página (única animação, desligada com menos movimento). A foto da fachada sai
do hero e entra inteira, sem recorte, em "Onde estamos". As menções ao leque abaixo
ficam como histórico.

## Sistema visual

### Cores (marca mantida, papéis definidos)

| Nome | Hex | Uso |
|---|---|---|
| Pinho | `#1F4742` | fundos escuros e títulos |
| Monitor | `#12332B` | interior do leque e faixa do hero |
| Sálvia | `#A8C4BA` | texto secundário e detalhes sobre o escuro |
| Vermelho JP | `#C8321F` | **só** para ações de agendamento e status "aberto" |
| Papel | `#F4F7F5` | fundo claro principal |
| Tinta | `#1A2620` | texto do corpo |

O vermelho fica reservado para o que leva ao WhatsApp. Se aparecer em outro lugar,
perde a força.

### Tipografia

- **Atkinson Hyperlegible Next** (Google Fonts) como família única. Foi desenhada pelo
  Braille Institute para legibilidade e combina com um serviço de saúde que precisa ser
  lido rápido no celular. A hierarquia vem do peso (300 a 800) e do tamanho, não de uma
  segunda fonte.
- Sai a Cormorant Garamond: é uma serifa "de luxo" genérica e fica fraca em tamanhos
  pequenos no celular.
- Escala: corpo de 17px no mobile e 18px no desktop; títulos de seção entre 28 e 40px;
  título do hero entre 40 e 64px, peso 700, entrelinha 1.05, `text-wrap: balance`.
  Linhas com no máximo cerca de 65 caracteres.
- Sem rótulos em caixa alta acima dos títulos. Sem uma palavra em itálico ou colorida
  dentro dos títulos.

### O leque (elemento marcante)

- Um setor de leque com cerca de 75°, ponta para cima e base curva, no formato de uma
  imagem real de ultrassom. Feito com `clipPath` em SVG.
- Dentro dele fica a foto da fachada, tratada em verde (duotone Monitor/Sálvia), com uma
  textura leve de granulado de ultrassom (ruído em SVG, baixa opacidade).
- Numa das bordas, marcas finas de profundidade, como as da régua de um ultrassom. É só
  decoração: sem números falsos e sem textos técnicos inventados.
- **Única animação automática da página:** ao carregar, o leque abre numa varredura
  (cerca de 900 ms) a partir da linha central. Quem pediu menos movimento vê o leque
  pronto, sem animação.
- Desktop: o leque fica à direita do texto, ocupando cerca de 45% da largura. Mobile: o
  leque fica pequeno no topo à direita, parcialmente cortado pela borda, atrás do título,
  e não empurra o botão para baixo.
- O leque pode reaparecer pequeno como marcador do bloco "Laudo no mesmo dia". Não deve
  ser repetido em mais lugares.

## Estrutura da página

```
CABEÇALHO (fixo)     logo   Exames   Convênios   Onde estamos   Resultados  [Agendar]
                     mobile: logo + status "Aberto até 17h" + menu

1. HERO
   Seu veterinário pediu um exame de imagem?
   Mande a foto do pedido pelo WhatsApp e a gente agenda.
   O laudo sai no mesmo atendimento.
   [ Enviar pedido pelo WhatsApp ]   Ver exames
   ★★★★★ 5,0 no Google, 263 avaliações
   ● Aberto agora, até 17h                                     [ LEQUE ]

2. COMO FUNCIONA (sequência real, então numerar faz sentido)
   1 Envie a foto do pedido   2 Escolha o horário   3 Saia com o laudo

3. QUAL EXAME?
   Lista, não grade de cartões: nome, para que serve (uma linha), **preço** e o botão
   "Agendar" de cada exame, que abre o WhatsApp com a mensagem pronta.
   Ultrassonografia R$ 100, Ecocardiograma R$ 150, Eletrocardiograma R$ 80,
   Cistocentese guiada (sem preço público: "valor sob consulta"), Raio-X (só volante,
   valor sob consulta). Nota: "No atendimento volante, valores sob consulta."
   Ultrassonografia, ecocardiograma, eletrocardiograma, cistocentese guiada,
   raio-X (só volante)
   Pergunta sem pedido? "Não tem pedido? Fale com a gente" (mensagem própria).

4. POR QUE AQUI (diferenciais condensados, sem repetir o que já foi dito)
   Laudo no mesmo dia (bloco grande, com o leque pequeno)
   Salas separadas para cães e gatos. Médicos veterinários na cardiologia.

5. AVALIAÇÕES
   Nota grande do Google (5,0, 263) + depoimentos + "Ver no Google"
   Carrossel com pausa, ou lista rolável no mobile (fica a critério do builder)

6. CONVÊNIOS
   Faixa compacta com os 6 logos + "Confirme a cobertura do seu plano ao agendar"

7. EXAME VOLANTE (para quem não pode vir e para clínicas parceiras)
   Um bloco escuro com botão próprio: "Pedir exame volante"

8. ONDE ESTAMOS
   Endereço com "Como chegar" (link do Google Maps), horários com o dia de hoje
   destacado, WhatsApp, telefone fixo (link tel:), Instagram

RODAPÉ   logo, links, Resultados, Instagram, ©

BARRA FIXA NO MOBILE   [ Agendar pelo WhatsApp ]  ● Aberto até 17h
(substitui o botão flutuante atual; no desktop o botão do cabeçalho cumpre esse papel)
```

Saem: a seção de CTA final (a barra fixa e o hero fazem esse papel) e as repetições
atuais (o volante aparecia 3 vezes, os planos 2 vezes).

## Sem cara de IA

Regras da skill frontend-design e do ui-ux-pro-max aplicadas a esta página. Valem tanto
para o código quanto para o texto. Na revisão final, cada item é conferido num
screenshot.

### Visual

- **Um único elemento ousado: o leque.** Todo o resto fica quieto e disciplinado. Antes
  de entregar, remover um enfeite (o conselho da Chanel).
- **Nada de rótulo em caixa alta acima dos títulos** (hoje são 6), nada de última linha
  do título em itálico colorido (hoje são 6), nada de separador com ponto no meio
  ("A · B · C"), nada de "—" decorativo em rótulos, nada de "→" no fim dos botões.
- **Ícones só onde informam.** Sai o padrão "ícone de linha dentro de um quadrado
  verde-claro" em todo item (hoje aparece em serviços, diferenciais e contato).
  Exames e diferenciais ficam só com texto. Ícones apenas no WhatsApp, no telefone, no
  mapa e no status.
- **Sem kit de cartões SaaS:** nada de cartões iguais com o mesmo raio, a mesma sombra
  cinza suave e o mesmo efeito de subir no hover. Cada bloco tem a forma do seu
  conteúdo: exames numa lista com divisórias, "Laudo no mesmo dia" num bloco grande,
  convênios numa faixa, avaliações como citações.
- **Alinhamento à esquerda** em todas as seções, com grade assimétrica no desktop.
  Centralizar só o que for curto e isolado.
- **Ritmo de fundos que não alterna claro/escuro de forma previsível.** Escuro só no
  hero, no volante e no rodapé.
- **Sem degradês decorativos e sem brilho radial.** O hero atual tem os dois.
- **Sem "número grande + rótulo pequeno + linha de estatísticas".** A nota do Google
  aparece numa frase, não num painel de métricas.
- **Animação:** só a varredura do leque ao carregar. Sem fade-up em cada seção e sem
  delays em cascata. A seta que pula no hero sai. Movimento só como resposta a ações
  (abrir o menu, pausar o carrossel).

### Texto

- **Fatos no lugar de adjetivos.** Saem "Precisão diagnóstica ao serviço da vida",
  "Tecnologia de referência", "excelência reconhecida pelo mercado", "sem burocracia" e
  "atendimento humanizado". Entram coisas que só esta clínica pode dizer: laudo no mesmo
  atendimento, salas separadas para cães e gatos, Av. Umbuzeiro 1255 em Manaíra, sábado
  até as 13h, raio-X que vai até você.
- **Falar como a recepção fala no WhatsApp:** frases curtas, "a gente", voz ativa, sem
  jargão de marketing.
- **Botões dizem o que acontece:** "Enviar pedido pelo WhatsApp", "Agendar
  ecocardiograma", "Como chegar". Nunca "Saiba mais".
- **Depoimentos só literais**, com nome e origem. Se não houver texto real, a seção
  mostra a nota e o link do Google, sem citações.
- Revisão final do texto: cortar toda frase que poderia estar no site de qualquer outra
  clínica.

## Comportamentos

- **Status aberto/fechado:** calculado no fuso `America/Fortaleza` (o de João Pessoa)
  com `Intl.DateTimeFormat`, independente do fuso do visitante. Textos possíveis:
  "Aberto agora, até 17h", "Fechado agora. Abre amanhã às 8h", "Fechado agora. Abre
  segunda às 8h". Feriados não entram (limitação conhecida). Sem JS, o status some e os
  horários fixos continuam visíveis.
- **Mensagens prontas do WhatsApp** (texto em UTF-8 codificado na URL):
  - Hero/geral: "Olá! Tenho um pedido de exame e gostaria de agendar."
  - Por exame: "Olá! Gostaria de agendar um(a) {exame}."
  - Sem pedido: "Olá! Gostaria de tirar uma dúvida sobre exames."
  - Volante: "Olá! Gostaria de agendar um exame volante."
- Âncoras com compensação da altura do cabeçalho. Menu mobile fecha com Esc e com
  clique fora.

## Qualidade mínima

- Contraste mínimo de 4,5:1 em todo texto, contorno de foco visível, alvos de toque de
  pelo menos 44px, `prefers-reduced-motion` respeitado, `alt` em todas as imagens de
  conteúdo.
- Hero leve: foto em WebP/AVIF redimensionada (no máximo cerca de 150 KB), com `width`
  e `height` declarados para não deslocar o layout. Logo redimensionado (hoje é um PNG
  de 3508px exibido em 104px). Favicon real em arquivo, sem o JS que gera o favicon.
- Testado em 375, 390, 768, 1024 e 1440px.

## Decisões minhas (podem ser corrigidas)

- Fonte Atkinson Hyperlegible Next no lugar de Cormorant + Outfit.
- Lista de exames em vez de grade de cartões.
- Barra fixa no mobile no lugar do botão flutuante verde.
- Seção de CTA final removida.
- Raio-X aparece só como volante, como no site atual e no Instagram.
- **Preços na página**, copiados do post fixado no Instagram. Preço visível é um dos
  maiores motivos para alguém mandar mensagem. Ficam num único lugar do HTML para
  serem fáceis de atualizar ou tirar.

## Pendências que dependem do Renato

1. **Depoimentos reais:** textos literais e nomes (do Google ou do destaque "Feedbacks"
   do Instagram). Até lá, ver a pergunta na conversa.
2. **Telefone fixo** (83) 2179-9686 (aparece na fachada): ainda está ativo e deve ir para
   a página?
3. ~~Fotos próprias~~: resolvido. Sem fotos, usa só a fachada.

## Fica a critério do builder

- Os valores exatos de espaçamento e o raio dos cantos (sem raio único em tudo).
- Carrossel ou lista rolável nas avaliações.
- O formato exato da textura do leque e das marcas de profundidade.
- A organização interna de CSS e JS.

## Para depois

- Medir os cliques em cada botão de WhatsApp (eventos do Vercel Analytics ou UTM no
  texto da mensagem) para saber qual entrada gera mais agendamentos.
