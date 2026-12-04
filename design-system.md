# Design System: Plano 2027 · Dr. Gustavo Sá

Apresentação "O caminho da prosperidade médica", com 45 slides.

O design system é idêntico ao da apresentação de referência do Plano 2027 (`novadimensaohub.com.br/proposta-julio-plano2027`). Os tokens abaixo estão implementados em `src/index.css` (`@theme`).

---

## 1. Tokens de Cor

| Token | Valor | Uso |
|---|---|---|
| `background` | `#ffffff` | Fundo dos slides claros |
| `surface-soft` | `#f7f7f7` | Cards no slide claro |
| `surface` | `#e9e9e9` | Etiquetas neutras, trilhas |
| `surface-dark` | `#1a1a1a` | Cards no slide escuro |
| `text` | `#0a0a0a` | Títulos (claro) e fundo dos slides escuros |
| `text-body` | `#0a0a0a` 65% | Texto corrido (claro) |
| `text-muted` | `#0a0a0a` 60% | Fontes, legendas |
| `border` | `#0a0a0a` 9% | Bordas e divisórias |
| `on-dark` | `#ffffff` | Texto sobre escuro/azul |
| `accent` | `#1e3fa8` | Azul Plano 2027: destaques, números, barras |
| `accent-on-dark` | `#aebff0` | Azul claro para destaque sobre fundo escuro |
| `accent-soft` | `#1e3fa8` 12% | Faixas de destaque (callouts) |
| `yes` / `yes-soft` | `#15803d` | Checks positivos ("Para quem é") |
| `no` / `no-soft` | `#b91c1c` | Alertas ("Erros que eu não repetiria", impostos) |
| `club-ivory` | `#dcddcf` | Marfim da marca Self-Med Club (logo do último slide) |
| `metal-shadow` / `metal-mid` / `metal-light` / `metal-warm` | `#8e95ab` / `#c9cdd8` / `#ffffff` / `#e9e5d3` | Traço metálico da revelação do logo Self-Med Club |

**Gradientes:**
- `--gradient-accent`: o fundo azul.
- `--gradient-accent-btn`: etiquetas, sublinhados e barras.
- `--gradient-cta`: o check verde.
- `--gradient-light`: o fundo claro.
- `--gradient-shine`: o brilho das barras.
- `--gradient-glass`: o reflexo do fundo azul.

### Superfícies

Cada slide tem uma das três superfícies. A superfície define a paleta de todos os componentes filhos (`src/components/deck/palette.ts`).

| Superfície | Fundo | Quando usar |
|---|---|---|
| `light` | Branco com grade no canto superior direito | Conteúdo, dados, listas |
| `dark` | Preto com grade de 120px e brilho azul animado | Abertura, perguntas, capítulos, impacto |
| `accent` | Azul com reflexo | Frases de efeito e números-soco (máx. 1 a cada ~10 slides) |

## 2. Tipografia

- **Inter** (300, 400, 500, 600, 700): títulos e texto
- **JetBrains Mono** (400, 500, 600): etiquetas, numeração, contador de slides
- As duas carregam via Google Fonts no `index.html`, com `display=swap`.

| Token | Tamanho | Altura de linha | Espaçamento entre letras |
|---|---|---|---|
| `display` | 144px | 1 | -0.04em |
| `h1` | 104px | 1.05 | -0.035em |
| `h2` | 72px | 1.1 | -0.035em |
| `h2-sm` | 56px | 1.12 | -0.035em |
| `h3` | 34px | 1.2 | -0.025em |
| `lead` | 32px | 1.5 | |
| `body` | 26px | 1.5 | |
| `body-sm` | 24px | 1.5 | |
| `label` | 22px | 1.4 | 0.14em (caixa alta) |
| `tag` / `caption` | 20px | 1 / 1.4 | 0.08em |

Os tamanhos são do palco de 1920×1080. O palco inteiro escala para a tela.

## 3. Espaçamentos e Grid

- **Palco:** 1920×1080, escalado para caber na tela. Aceita proporções de 4:3 a 21:9.
- **Container:** `stage` tem 1440px, centralizado com 240px de margem lateral. A variante `stage-wide` tem 1680px.
- **Padding vertical do slide:** `stage-y` = 96px.
- **Título → conteúdo:** `heading` = 56px.
- **Gap de grid:** `grid` = 32px. A versão densa, `grid-dense`, tem 16px.
- **Padding de card:** `card` = 40px. A versão densa, `card-dense`, tem 28px.
- **Fonte dos dados:** fixa a `source` = 48px do rodapé.
- **Raios:** `card` 22px, `card-inner` 16px, `pill` 9999px.
- **Sombras:**
  - `card` e `card-dark` para cards.
  - `glow-accent` para o card em foco.
  - `btn-accent` e `btn-cta` para etiquetas e checks.

## 4. Movimento

- **Curva padrão:** `cubic-bezier(.22, 1, .36, 1)` (`--ease-premium`).
- **Títulos:** sobem palavra por palavra (`WordReveal`). O trecho entre `==` ganha cor de destaque e, quando `underline`, um sublinhado em gradiente.
- **Blocos:** fade + subida de 24px, em cascata de 0,15s (`Reveal`).
- **Números:** contam de 0 até o valor, no formato pt-BR (`Counter`).
- **Barras:** crescem até o percentual, com brilho (`Bar`).
- **Cliques do apresentador:** revelam blocos (`Step`). Cada slide declara quantos cliques tem em `src/slides.ts`.
- **Movimento reduzido:** quem tem "reduzir movimento" ligado no sistema vê tudo estático.

## 5. Componentes

| Componente | Arquivo | Função |
|---|---|---|
| `Slide` | `ui/Slide.tsx` | Moldura do slide (superfície + fundo + container) |
| `SlideHeader`, `Eyebrow`, `Source` | `ui/Heading.tsx` | Sobretítulo, título animado e fonte |
| `Card`, `CardTitle`, `CardBody` | `ui/Card.tsx` | Cards `default`, `focus` e `alert` |
| `Tag`, `IconBadge`, `NumberBadge` | `ui/Card.tsx` | Pílulas mono, ícones em quadrado, números em círculo |
| `Callout`, `SideNote`, `ArrowBubble`, `IconList` | `ui/Card.tsx` | Faixa azul, nota com barra lateral, setas, listas |
| `Counter`, `Bar` | `ui/Counter.tsx` | Números animados e barras de percentual |
| `Avatar`, `BleedPhoto`, `PhotoSeal` | `ui/Media.tsx` | Foto redonda, foto sangrada com máscara, selo "Pode tirar foto" |
| `LogoReveal` | `ui/LogoReveal.tsx` | Revelação do logo Self-Med Club, igual à capa da proposta (dr.gustavosa.com.br/selfmedclub/proposta): traço metálico desenha, preenche e um brilho varre a cada ~8 s |
| `QuizSlide`, `QuoteSlide`, `ChapterSlide`, `StatementSlide`, `CalcTable` | `slides/patterns.tsx` | Padrões de slide reutilizáveis |

Os ícones são do Tabler, via `react-icons/tb`.

## 6. Imagens (`public/assets/`)

| Arquivo | Onde aparece | Tratamento |
|---|---|---|
| `logo-plano2027-branco.webp` | Capa (01) e encerramento (45) | 72px de altura |
| `logo-plano2027-azul.webp` | Reserva para fundo claro | |
| `gustavo-sa-anfitriao.webp` | Slide 12 | Sangrada à esquerda (700px), máscara em degradê |
| `gustavo-sa-avatar.webp` | Capa (01) e encerramento (45) | Recorte quadrado do rosto, avatar com anel |
| `gustavo-sa-consultorio.webp` | Slide 42 (Self-Med Club) | Sangrada à direita (760px), máscara em degradê |
| `selfmedclub-brasao.svg`, `selfmedclub-logo.svg` | Slide 45 (encerramento) | Brasão (210px) sobre o nome (400px), à direita do texto, com `LogoReveal` |
| `rafael-ultramar.jpg`, `julio-lara.webp`, `alisson.webp`, `daniel-lara.webp` | Slide 34 | Avatares 120px (`alisson.webp`: recorte quadrado do rosto, 360px) |
