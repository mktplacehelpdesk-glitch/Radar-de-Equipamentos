# SPEC — Landing Page "Radar de Equipamentos"

Documento definitivo de especificação. Nenhum código, dependência ou scaffold foi criado a partir deste documento — ele é a referência para a implementação que vem a seguir.

---

## 1. Contexto e objetivo comercial

Landing page de página única cujo objetivo primário é levar visitantes qualificados a clicar em um CTA que abre o **Grupo do WhatsApp "Radar de Equipamentos"**. Não é loja, não é página de produto, não é catálogo de ofertas — é a porta de entrada de um grupo gratuito de ofertas e achados de equipamentos de obra, com contexto ("Raio-X") antes de cada link, voltado a empreiteiros, mestres de obra, encarregados, engenheiros civis, construtores e donos/gestores de pequenas e médias empresas de construção — profissionais que compram, alugam, indicam ou escolhem equipamentos e respondem por prazo, equipe e orçamento no canteiro.

**Pivot de canal para grupo (2026-08):** a página anteriormente captava seguidores para um Canal de transmissão do WhatsApp (link `https://whatsapp.com/channel/0029VbDNmZvLdQeiSuxQa30T`, hoje removido de todo o projeto). A campanha desse formato gastou R$85,56, gerou 1.629 cliques no link e 1.391 visualizações da landing, mas apenas 1 novo seguidor (~0,072% de conversão visita→seguidor). Como não havia mensuração funcional do clique nos CTAs nessa época, não é possível afirmar com certeza que a landing foi a única causa — apenas que o funil não converteu depois da visita. A nova oferta (grupo, não canal) e a mensuração de `CtaClick` (seção 13) existem para não repetir esse ponto cego.

Conversão principal: clique em qualquer um dos CTAs que abrem o grupo. Conversões secundárias: entendimento do mecanismo Raio-X Radar (por que o link vem acompanhado de contexto) e permanência no grupo sem silenciar/sair.

Posicionamento: "Aqui você não recebe apenas o link. Recebe um Raio-X de Compra antes dele." Tom de resposta direta, honesto, sem caixa alta abusiva, sem contador regressivo, sem prova social inventada. Independência editorial mesmo quando houver link de afiliado.

## 2. Decisões já confirmadas

- **Link do grupo:** `https://chat.whatsapp.com/Lu590c6mSRRKq7GGS5yL4a` (fonte única em `siteConfig.groupUrl`, `src/config/site.config.ts`).
- **Formato do grupo:** grupo comum do WhatsApp (`siteConfig.groupFormat = "grupo_comum"`) — número do participante pode ficar visível aos demais membros; aviso obrigatório perto do primeiro CTA e no FAQ (`privacyNotice`, mesmo arquivo).
- **Domínio de produção:** ainda não existe. `SITE_URL_PRODUCAO` é uma variável de ambiente (fonte única, lida por `astro.config.mjs` e exposta via `Astro.site`) — ver seção 12 (SEO) e seção 14 (Deploy). Nenhum domínio `*.pages.dev` é presumido antes da confirmação no dashboard da Cloudflare.
- **Moderação do grupo:** somente administradores publicam; nenhuma conversa paralela; compra sempre na loja/marketplace indicado (o Radar não vende, entrega, instala nem garante nada); links de afiliado sempre identificados quando existirem.
- **Meta Pixel:** `siteConfig.analytics.metaPixelId` vazio nesta versão — nenhum ID real ou fictício foi informado. Ver seção 13.
- **Deploy:** rota Git integration (GitHub → Cloudflare Pages). Sem adapter Cloudflare, sem Direct Upload por padrão.
- **Stack:** Astro, output 100% estático, sem framework de UI no cliente.

## 3. Requisitos funcionais

- Todos os CTAs que apontam para o grupo (header, hero, mid-page, barra fixa mobile, CTA final) leem o link de **uma única fonte de configuração** (`siteConfig.groupUrl` em `src/config/site.config.ts`) — nenhum `href` duplicado manualmente. Nenhum CTA principal cria conversão concorrente (sem menu, sem formulário).
- FAQ funcional em `<details>/<summary>` nativo (abre/fecha sem JavaScript), com perguntas e respostas vindas de `src/content/faq.ts` — a resposta sobre visibilidade do número é gerada a partir de `privacyNotice` (`site.config.ts`), nunca hardcoded duas vezes.
- Barra de CTA fixa mobile: aparece quando o CTA primário da hero sai da viewport, desaparece quando a seção de CTA final entra em cena (`IntersectionObserver`); não existe em telas onde o CTA final já está sempre visível junto do CTA fixo (evitar redundância).
- Registro de clique por localização (`header`, `hero`, `mobile-sticky`, `mid-page`, `final-cta`) via função `trackCtaClick(location)` (`src/scripts/analytics.ts`) que: (1) sempre dispara um `CustomEvent("CtaClick")` real no `document`, com `{ location, destination: "whatsapp_group", page_path }`; (2) repassa o mesmo payload para `fbq('trackCustom', 'CtaClick', ...)`, `gtag`, `plausible` ou `umami` quando presentes em `window`; (3) nunca falha caso nenhuma plataforma de analytics esteja instalada.

## 4. Requisitos não funcionais

- Mobile-first, funcional a partir de 360px, sem rolagem horizontal em nenhum breakpoint.
- `lang="pt-BR"`, HTML semântico, hierarquia de headings correta (h1 único na hero).
- Navegação 100% por teclado, foco sempre visível, contraste WCAG AA.
- Respeita `prefers-reduced-motion: reduce` (remove sweep do radar, transições da barra fixa, scroll suave).
- Sem backend, banco de dados, autenticação, CMS ou formulário de captação.
- Sem banner de cookies (nenhum rastreador que exija consentimento está instalado nesta versão).
- Sem IDs reais ou fictícios de Meta Pixel, GA ou GTM enquanto não forem informados de verdade — `siteConfig.analytics.metaPixelId` vazio nesta versão; quando preenchido, o Pixel é instalado condicionalmente (seção 13), nunca hardcoded como placeholder.
- Sem dependências desnecessárias; nenhuma biblioteca de animação (tudo resolvido em CSS).
- Cabeçalhos HTTP de segurança básicos via `public/_headers` (seção 8).

## 5. Arquitetura da página

1. **Header** — wordmark + CTA compacto ("ENTRAR NO GRUPO"), sem menu. No mobile mostra só "Radar" visualmente (nome completo permanece via `aria-label`); a partir de ~416px mostra o nome completo.
2. **Hero** — eyebrow, H1, subheadline, 3 provas rápidas, CTA único, microcopy (grátis/sem cadastro + aviso de privacidade do formato do grupo). Prévia de publicação do grupo (`GroupPreview`, variante `teaser`): ao lado da copy no desktop (≥58rem), logo após o CTA/microcopy no mobile.
3. **Agitação** ("O preço não conta a história toda") — 2 parágrafos + grid de 4 blocos curtos (chamada de anúncio → pergunta que ela não responde) + fechamento.
4. **Mecanismo — Raio-X Radar** — intro + 4 passos numerados (O Achado, Onde Faz Sentido, Olho Vivo, A Condição Atual), dados de `src/content/raio-x.ts` + fechamento.
5. **Demonstração** — `GroupPreview` variante `full` (card completo "Achado no Radar: mini grua elétrica"), com legenda obrigatória deixando explícito que é exemplo de formato, não captura real nem condição comercial ativa.
6. **O que você recebe** — grid de 4 blocos (tipos de conteúdo que passam a chegar no WhatsApp).
7. **Para quem é / não é** — duas colunas curtas, público restrito a quem toca obra.
8. **Anti-spam** — por que o grupo não vira spam (só admins publicam, sem pagamento dentro do grupo, afiliados identificados) + CTA mid-page.
9. **FAQ** — `<details>/<summary>`, 7 perguntas, dados de `src/content/faq.ts` (a resposta de privacidade vem de `privacyNotice`).
10. **CTA final** — eyebrow + reforço curto + CTA + microcopy.
11. **Footer** — disclaimers (não vende/intermedia, afiliados, especificações) + copyright, sem nome de empresa.

Transversal: barra de CTA fixa mobile (`mobile-sticky`).

## 6. Copies finais

A copy integral (header, hero, agitação, mecanismo, demonstração, o que você recebe, público, anti-spam, FAQ, CTA final, footer) é a copy canônica definida na sessão de implementação do pivot canal→grupo (2026-08) e está reproduzida literalmente em `src/pages/index.astro`, `src/content/faq.ts`, `src/content/raio-x.ts`, `src/components/Footer.astro`, `src/components/Header.astro` e `src/components/GroupPreview.astro` — esses arquivos são a fonte de verdade; este documento não duplica o texto integral para não divergir da implementação.

**Regras de conteúdo que valem para toda copy nova (não renegociáveis nesta versão):**
- Sem quantidade de membros, depoimento, avaliação, empresa participante, contador regressivo, "últimas vagas", número falso de vagas ou notificação falsa de entrada.
- Sem promessa de economia percentual, produtividade, segurança ou retorno financeiro.
- Sem afirmar que toda oferta é exclusiva, nem que o Radar vende, entrega, instala ou dá garantia.
- Links de afiliado sempre identificados quando existirem; nenhum preço, estoque ou frete fictício.
- Prévia de publicação do grupo (`GroupPreview`) é sempre identificada como exemplo do formato — nunca como captura real, salvo se uma captura real for adicionada no lugar do mock.
- Aviso de privacidade nunca promete "anônimo" ou "privacidade total" — formulação depende de `siteConfig.groupFormat` (ver seção 12/`privacyNotice`).

**Nota sobre a origem da copy anterior (canal):** as seções e a copy do formato "Canal" (headline "Antes de comprar, alugar ou adaptar...", quadros editoriais, "Compromisso editorial") foram integralmente substituídas nesta versão — não são mais válidas nem devem ser reintroduzidas. O histórico de raciocínio por trás delas (pesquisa CNI/CBIC/Mercado Livre, brainstorm de 16 headlines) permanece relevante como contexto de mercado, mas não descreve a página atual.

## 7. Direção visual e tokens

**Paleta** (provisória, sem logo/referência existente):

| Token | Valor | Uso |
|---|---|---|
| `--color-graphite-900` | `#14171A` | Texto principal, fundo escuro |
| `--color-offwhite-50` | `#F3F1EC` | Fundo base |
| `--color-amber-500` | `#D98324` | Preenchimento decorativo ou fundo de tag — **sempre com texto `--color-graphite-900` por cima**. Contraste real sobre `--color-offwhite-50` é **~2.58:1** — abaixo até do mínimo de 3:1 para texto grande — por isso **nunca** é usado como cor de texto, ícone informativo, indicador funcional ou borda necessária para compreensão sobre o off-white |
| `--color-amber-700` | `#9A5000` | Texto ou elementos informativos em âmbar sobre `--color-offwhite-50` (contraste ~5.28:1, atende AA) — usar este token, não o `--color-amber-500`, sempre que o âmbar carregar leitura sobre fundo claro |
| `--color-whatsapp-green` | `#25D366` | Fundo dos CTAs — cor funcional, não decorativa |
| `--color-whatsapp-green-dark` | `#1DA851` | Hover/active dos CTAs |
| `--color-neutral-600` | `#5B6168` | Texto secundário |
| `--color-hairline` | `#D8D3C7` | Bordas finas, grade de fundo |

**Contraste dos CTAs (crítico):** o texto dos botões usa **`--color-graphite-900` sobre `--color-whatsapp-green`** (~9:1, AAA). Texto branco sobre esse verde fica em ~2:1 — não atinge AA — por isso **não usar texto branco nos CTAs**, apesar de ser o padrão comum em botões WhatsApp genéricos. Essa combinação está correta e não muda com a correção do âmbar abaixo.

**Regra do âmbar:** `--color-amber-500` é decorativo (preenchimento/fundo de tag, hairline, marcação de fundo) e nunca carrega texto ou informação isolada sobre o off-white — elementos puramente decorativos nessa cor recebem `aria-hidden="true"` quando não acompanham texto real equivalente. Qualquer texto, ícone informativo ou indicador funcional em tom âmbar sobre o off-white usa `--color-amber-700`.

**Tipografia:** IBM Plex Sans (títulos/corpo) + IBM Plex Mono (tags de quadro, marcadores de checklist), self-hosted (`woff2` subsetado, pré-carregado), licença SIL OFL incluída no repositório.

Escala tipográfica sugerida: `--text-sm: 0.875rem`, `--text-base: 1rem`, `--text-lg: 1.125rem`, `--text-xl: 1.375rem`, `--text-2xl: 1.75rem`, `--text-3xl: 2.25rem`, H1 da hero em `clamp(2rem, 5vw + 1rem, 2.75rem)`.

**Espaçamento:** escala de 4px — `--space-1: 4px` até `--space-24: 96px`.

**Breakpoints:** 360px (baseline), 768px, 1024px, 1440px.

**Raio de borda:** `--radius-sm: 2px`, `--radius-md: 4px` — cantos quase retos, coerentes com a estética de desenho técnico (evitar cards muito arredondados/estilo SaaS).

**Motivos visuais:** grade/hairlines de fundo estilo blueprint (baixo contraste, decorativa, `aria-hidden`); SVG de radar feito à mão (círculos concêntricos + varredura + blips), reutilizado no header/favicon (componente `RadarMark.astro`) — a versão grande decorativa saiu da hero nesta versão, substituída pela prévia de publicação do grupo (`GroupPreview`), que carrega informação real de resposta direta em vez de ser puramente decorativa; sweep animado do `RadarMark` só quando `prefers-reduced-motion: no-preference`; cards com hairline de 1px, não sombra pesada. Sem engrenagem, carrossel, gradiente neon, contador regressivo ou foto genérica; verde do WhatsApp restrito aos CTAs.

**Densidade e hierarquia (resposta direta):** primeira dobra mais curta — `padding-block` da hero reduzido para `--space-8` no mobile; H1 e CTA visíveis sem rolagem em 390×844. `padding-block` das demais seções em `--space-12`; `margin-bottom` dos `h2` em `--space-6`. As seções "Demonstração" e "Anti-spam" recebem fundo levemente diferenciado (`color-mix` com branco, mesmo recurso do CTA final) para se distinguir das seções explicativas ao redor, sem token novo. `h1` usa `text-wrap: balance` para evitar linha órfã fraca em larguras estreitas. Blocos de "Agitação", "Raio-X Radar" e "O que você recebe" substituem a antiga grade editorial de seis cards — cada bloco liga diretamente a um ganho ou objeção, não a uma categoria de conteúdo abstrata. Botões de CTA principais (não compactos) têm `min-height: 44px` e ocupam largura total abaixo de ~480px, garantindo alvo de toque confortável.

## 8. Mapa de arquivos previsto

```
Radar de Equipamentos/
├── astro.config.mjs            # output: 'static' — sem adapter; lê SITE_URL_PRODUCAO do ambiente e expõe via `site`; integra @astrojs/sitemap
├── package.json                 # scripts: dev, build, preview, check
├── package-lock.json             # versionado — instalação reprodutível via `npm ci`
├── tsconfig.json
├── .env.example                  # SITE_URL_PRODUCAO=  (vazio, sem domínio fictício)
├── README.md
├── SPEC.md
├── public/
│   ├── favicon.svg
│   ├── favicon-180.png
│   ├── og-image.png
│   ├── fonts/
│   │   ├── IBMPlexSans-*.woff2
│   │   ├── IBMPlexMono-*.woff2
│   │   └── OFL.txt              # licença SIL Open Font License
│   └── _headers                 # cabeçalhos de segurança (ver seção 9)
├── src/
│   ├── config/site.config.ts    # nome, link do GRUPO (groupUrl), formato do grupo, privacyNotice, textos de CTA, ids de analytics (metaPixelId vazio) — NÃO guarda a URL de produção
│   ├── content/
│   │   ├── raio-x.ts            # 4 passos do mecanismo Raio-X Radar
│   │   └── faq.ts               # perguntas/respostas — fonte única do FAQ visível (resposta de privacidade importa `privacyNotice`)
│   ├── layouts/BaseLayout.astro   # head/meta/OG/canonical/JSON-LD a partir de `Astro.site`, Meta Pixel condicional, Header + slot + Footer + StickyMobileCta
│   ├── pages/
│   │   ├── index.astro
│   │   └── robots.txt.ts        # gerado estaticamente no build; URL do sitemap derivada só de `site`
│   ├── components/
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   ├── CtaButton.astro      # único componente de CTA — props `location` (header|hero|mobile-sticky|mid-page|final-cta) / `variant`
│   │   ├── StickyMobileCta.astro
│   │   ├── GroupPreview.astro   # mock de publicação do grupo — variantes `teaser` (hero) e `full` (demonstração)
│   │   └── RadarMark.astro      # SVG do radar, reutilizado em header/favicon
│   ├── scripts/
│   │   ├── analytics.ts         # trackCtaClick(location) — dispara CustomEvent "CtaClick" real + repassa para fbq/gtag/plausible/umami quando presentes
│   │   └── sticky-cta.ts        # IntersectionObserver + estado inerte/oculto sincronizado (ver seção 10)
│   └── styles/{tokens.css,global.css}
```

`astro.config.mjs` declara `site: process.env.SITE_URL_PRODUCAO` (com a validação descrita na seção 12) e registra a integração oficial `@astrojs/sitemap`, que gera o sitemap a partir desse mesmo `site` no build. `package.json` lista `astro`, `@astrojs/sitemap`, `@astrojs/check` e `typescript` como dependências (`@astrojs/check`/`typescript` como devDependencies, usadas por `npm run check`). Nenhuma dependência de lint é incluída nesta versão — não há configuração real e útil que a justifique agora.

## 9. Cabeçalhos de segurança (`public/_headers`)

Cabeçalhos básicos, compatíveis com página 100% estática sem scripts de terceiros:

```
/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: geolocation=(), camera=(), microphone=()
  X-Frame-Options: DENY
```

Uma `Content-Security-Policy` pode ser adicionada, mas **precisa ser validada contra o build real** antes de entrar em produção — Astro pode inlinar CSS crítico, o que exige `style-src 'self' 'unsafe-inline'` ou uso de nonce/hash; SVGs inline (`RadarMark`), fontes locais (`font-src 'self'`) e os próprios CTAs (âncoras simples, sem `fetch`/XHR) não devem ser bloqueados. Essa validação acontece na Etapa 7/9 da implementação, não é travada agora.

## 10. Comportamento dos CTAs

- Todos os CTAs para o grupo: `<a>` real, `href` = `siteConfig.groupUrl`, `target="_blank"`, `rel="noopener noreferrer"`, `data-cta-location="{header|hero|mobile-sticky|mid-page|final-cta}"`. Nenhum fallback para o link antigo do canal; nenhuma conversão concorrente (sem menu, sem formulário).
- `trackCtaClick(location)` é chamado no `click` de cada CTA via delegação de evento (um único listener no `document`, lendo `data-cta-location`) — não duplicado por botão. Sempre dispara `CustomEvent("CtaClick", { detail: { location, destination: "whatsapp_group", page_path } })` no `document` (verificável em qualquer devtools, independe de qualquer pixel/plataforma) e repassa o mesmo payload para `fbq('trackCustom', ...)`/`gtag`/`plausible`/`umami` quando presentes em `window`. O clique abre o grupo mesmo que o rastreamento falhe ou esteja ausente.
- Texto do botão sempre em `--color-graphite-900` sobre `--color-whatsapp-green` (ver seção 7).
- **Estado acessível da barra fixa mobile:** quando escondida, ela não entra na sequência de foco, não é anunciada por tecnologia assistiva e não recebe clique — usando `inert` + `aria-hidden="true"` + `visibility: hidden` + `pointer-events: none` em conjunto (ou solução equivalente comprovadamente acessível), aplicados de forma sincronizada. Esse estado escondido é o **padrão definido em HTML/CSS antes da execução de qualquer JavaScript**, evitando flash visual da barra aparecendo e sendo escondida em seguida. Quando `sticky-cta.ts` decide exibi-la, todos esses bloqueios são removidos juntos.

## 11. Acessibilidade

- Skip link para o conteúdo principal.
- Foco sempre visível (`:focus-visible` com contraste suficiente, não removido).
- Hierarquia de headings: h1 único (hero), h2 por seção, sem pular níveis.
- FAQ em `<details>/<summary>` nativo — semântica de disclosure já acessível e operável por teclado sem JS adicional; não é necessário marcar as perguntas como heading, pois a seção já tem seu próprio h2 ("Perguntas frequentes").
- Elementos puramente decorativos (`RadarMark`, grade de fundo, ícones que acompanham texto já visível) recebem `aria-hidden="true"`.
- Todo texto alternativo é descritivo e verdadeiro; nada de `alt` vazio em imagens com conteúdo informativo.
- `prefers-reduced-motion: reduce` remove/substitui: sweep do radar, transição de entrada/saída da barra fixa mobile, scroll suave da âncora.
- Barra de CTA fixa mobile: estado escondido/visível sincronizado entre foco, leitor de tela e clique (`inert`/`aria-hidden`/`visibility`/`pointer-events`) — detalhamento na seção 10.
- Contraste AA validado para todas as combinações de texto/fundo definidas na seção 7, com atenção especial ao par CTA (graphite sobre verde, ~9:1) e ao âmbar: `--color-amber-500` nunca carrega texto ou ícone informativo sobre o off-white (contraste real ~2.58:1, abaixo do mínimo de 3:1) — qualquer leitura em âmbar usa `--color-amber-700` (~5.28:1).

## 12. SEO

- **`<title>`:** "Radar de Ofertas | Equipamentos de obra no WhatsApp" — atualizado para o pivot canal→grupo (o título anterior, "Radar de Equipamentos | Checklists para equipamentos de obra", descrevia o formato de canal editorial).
- **Meta description:** "Receba ofertas selecionadas de mini gruas, guinchos, ferramentas e equipamentos de obra, com aplicação e alertas antes do link. Grupo gratuito no WhatsApp."
- **`SITE_URL_PRODUCAO`:** variável de ambiente — **fonte única** da URL absoluta de produção. `astro.config.mjs` lê `process.env.SITE_URL_PRODUCAO` e a expõe pela propriedade `site`; o layout (canonical, Open Graph, JSON-LD), `src/pages/robots.txt.ts` e a integração `@astrojs/sitemap` consomem todos `Astro.site`/`site` — **nada disso é duplicado em `site.config.ts`**, que segue responsável só por nome, link do grupo, formato do grupo, copies de CTA e dados editoriais.
  - `.env.example` documenta `SITE_URL_PRODUCAO=` vazio, sem domínio fictício.
  - Antes do primeiro build definitivo publicado no Cloudflare Pages, é preciso **confirmar no dashboard** o endereço real gerado para o nome disponível do projeto (pode haver sufixo se o nome já estiver em uso) e só então configurar essa variável no projeto — nunca presumir o endereço antes dessa confirmação.
  - Builds destinados à produção **falham com mensagem clara** quando `SITE_URL_PRODUCAO` está ausente, aponta para `localhost`, ou não é uma URL HTTPS válida. `astro dev` continua funcionando normalmente em ambiente local sem essa variável definida.
- **`robots.txt`:** gerado por `src/pages/robots.txt.ts` no build — não é um arquivo estático em `public/`, pois precisa incluir a URL absoluta do sitemap derivada de `site`.
- **Sitemap:** gerado pela integração oficial `@astrojs/sitemap`, configurada em `astro.config.mjs` a partir de `site`.
- **OG title/description:** iguais ao title/meta description acima.
- **OG image:** `public/og-image.png`, 1200×630 — imagem estática (não gerada por código neste projeto), ainda com o texto do posicionamento de canal ("Conteúdo profissional no WhatsApp" / "Análises e decisões mais inteligentes" / "Seguir no WhatsApp"). **Pendência conhecida:** precisa ser reexportada com o novo posicionamento (grupo/ofertas) fora deste fluxo de código — nenhuma quantidade de membros deve ser inventada nela.
- **Favicon:** `public/favicon.svg` + `public/favicon-180.png` (apple-touch-icon) — mantidos, mesma marca visual (radar).
- **Dados estruturados:** apenas `Organization` e `WebSite` — somente com dados verdadeiros, já representados visualmente na página (nome, URL, ícone), com marcação válida. **Sem `FAQPage`** (sem benefício de rich snippet a esperar; o FAQ continua 100% visível na página). **Sem `SearchAction`** (a página não tem busca interna).

## 13. Mensuração (CtaClick + Meta Pixel)

**`CtaClick` (sempre ativo, independe de qualquer plataforma):** cada CTA (`header`, `hero`, `mobile-sticky`, `mid-page`, `final-cta`) chama `trackCtaClick(location)` (`src/scripts/analytics.ts`), que dispara `document.dispatchEvent(new CustomEvent("CtaClick", { detail: { location, destination: "whatsapp_group", page_path } }))`. Esse evento é real e verificável em qualquer navegador (`document.addEventListener("CtaClick", console.log)`), sem depender de nenhum script de terceiro — resolve o ponto cego da campanha anterior (seção 1), em que não havia nenhuma mensuração de clique nos CTAs.

**Meta Pixel (condicional a `META_PIXEL_ID`):** `siteConfig.analytics.metaPixelId` é a fonte única do ID. Quando preenchido, `BaseLayout.astro` instala o base code oficial do Pixel no `<head>` (com `<noscript>` de fallback), que dispara `fbq('init', ID)` + `fbq('track', 'PageView')` uma única vez; `trackCtaClick` repassa o mesmo payload de `CtaClick` via `fbq('trackCustom', 'CtaClick', detail)` — nunca dispara `PageView` de novo, evitando duplicidade. **Nesta versão, `metaPixelId` está vazio** (nenhum ID foi informado) — nenhum script do Pixel é carregado, nenhum ID real ou fictício foi inventado, e a mensuração via Meta continua bloqueada até um ID real ser configurado.

**Outras plataformas (`gaId`, `plausibleDomain`):** campos reservados em `site.config.ts`, ainda vazios — `trackCtaClick` os chama condicionalmente (`gtag`, `plausible`, `window.umami.track`) apenas se essas globais já existirem em `window`; nenhum script correspondente é carregado por este projeto.

**O que isso NÃO é:** não é uma integração de conversões do WhatsApp (o clique só abre o link do grupo; não há como medir entrada efetiva no grupo nem mensagens trocadas). Antes de investir em tráfego pago de novo, vale configurar o Meta Pixel real (ou GA4/Plausible) e validar em produção que `CtaClick`/`PageView` chegam ao gerenciador de eventos escolhido.

## 14. Deploy

1. `git init` no projeto + criação do repositório no GitHub + push do código.
2. Criação do projeto no Cloudflare Pages conectado ao repositório (Workers & Pages → Create → Connect to Git) — etapa de dashboard, feita com sua conta logada; eu guio passo a passo.
3. No dashboard do Cloudflare Pages, confirmar o endereço real gerado para o projeto (o nome pode ganhar sufixo se já estiver em uso) e configurar `SITE_URL_PRODUCAO` como variável de ambiente do projeto (Settings → Environment variables) — não presumir esse endereço antes da confirmação. O próximo build já propaga o valor para canonical, OG, JSON-LD, `robots.txt` (`src/pages/robots.txt.ts`) e sitemap (`@astrojs/sitemap`).
4. A partir daí, cada `git push` na branch principal aciona build e deploy automáticos.
5. **Importante:** um projeto criado por Direct Upload não pode ser convertido depois para Git integration — por isso essa é a rota adotada desde o início. `wrangler pages deploy` só entra em cena se solicitado explicitamente (ex.: preview pontual antes de decidir sobre o Git integration).

## 15. Verificações obrigatórias (antes de considerar concluído)

- Instalação limpa com `npm ci` (usa o `package-lock.json` versionado).
- `npm run check` (executa `astro check`, com `@astrojs/check`/`typescript` como devDependencies) sem erros.
- `npm run build` sem erros.
- Zero erros de console (dev e preview de produção).
- Teste manual de todos os CTAs (destino correto = `siteConfig.groupUrl`, `target`/`rel` corretos, sem abrir/enviar mensagem no grupo).
- Teste em 360px, 768px e 1440px — sem rolagem horizontal em nenhum deles (confirmado via medição real, não só inspeção visual). CTA primário da hero visível sem rolagem em 390×844 (alvo explícito da direção visual) e também em 360×844. Em 360×640 (tela muito baixa, ex. iPhone SE 1ª geração) a subheadline extensa da copy canônica empurra o CTA ~72px abaixo da dobra — não há solução sem encurtar a copy aprovada ou reduzir tipografia a ponto de prejudicar legibilidade; documentado como limitação conhecida, não como pendência silenciosa.
- Percorrer toda a página com `Tab` enquanto a barra fixa mobile está escondida, e repetir com ela visível.
- Confirmar que o link da barra fixa mobile não recebe foco em desktop (onde ela não é exibida).
- Confirmar que não existem dois CTAs invisíveis ou redundantes na sequência de foco.
- Screenshots mobile e desktop.
- Revisão de acessibilidade (seção 11) e de SEO (seção 12).
- Auditoria Lighthouse mobile quando o ambiente permitir.
- `SITE_URL_PRODUCAO` configurado como variável de ambiente, com valor HTTPS real (não `localhost`, não placeholder) antes do build final de deploy — builds de produção falham com mensagem clara caso contrário.

## 16. Critérios objetivos de aceite

- Build de produção conclui sem erros; typecheck (`astro check`) sem erros.
- Zero erros de console.
- Os 5 CTAs do grupo (header, hero, mobile-sticky, mid-page, final) apontam todos para a mesma URL (`siteConfig.groupUrl`) vinda de `site.config.ts`; nenhum aponta para o link antigo do canal.
- Sem rolagem horizontal em 360/768/1440px.
- Navegação 100% por teclado, foco sempre visível, contraste AA validado — incluindo o par CTA graphite/verde (~9:1) e a regra do âmbar (`--color-amber-500` nunca como texto/ícone informativo sobre o off-white; `--color-amber-700` usado nesses casos).
- Barra de CTA fixa mobile não introduz foco, leitura por tecnologia assistiva ou clique fantasma quando está escondida.
- `prefers-reduced-motion: reduce` remove qualquer animação.
- Nenhuma métrica, depoimento, selo ou vínculo oficial com WhatsApp/Meta sugerido; nenhuma promessa de privacidade absoluta em nenhum texto da página.
- Lighthouse mobile: Performance ≥90, Accessibility ≥95, Best Practices ≥95, SEO ≥95 — meta não atingida = causa explicada e corrigida.
- `robots.txt` (`src/pages/robots.txt.ts`) e sitemap (`@astrojs/sitemap`) gerados a partir de `SITE_URL_PRODUCAO` real (variável de ambiente), sem placeholder.
- Repositório publicado no GitHub e conectado ao Cloudflare Pages via Git integration; push na branch principal aciona build/deploy automático.
