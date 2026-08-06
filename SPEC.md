# SPEC — Landing Page "Radar de Equipamentos"

Documento definitivo de especificação. Nenhum código, dependência ou scaffold foi criado a partir deste documento — ele é a referência para a implementação que vem a seguir.

---

## 1. Contexto e objetivo comercial

Landing page de página única cujo objetivo primário é levar visitantes qualificados a clicar em **"Seguir o Radar no WhatsApp"** e abrir o Canal do WhatsApp "Radar de Equipamentos". Não é loja, não é página de produto, não é catálogo de ofertas — é a vitrine editorial de um canal de curadoria técnica sobre equipamentos, voltado a profissionais e gestores de obra, prestadores de serviço/manutenção, pequenos e médios empresários, compradores/responsáveis por equipamentos, e profissionais de construção, indústria, infraestrutura, logística e agronegócio.

Conversão principal: clique no CTA que abre o canal. Conversões secundárias: entendimento da proposta editorial, reconhecimento de autoridade (via demonstração de conteúdo real, não prova social) e interesse em compartilhar a página/canal.

Posicionamento: "Equipamentos que merecem entrar no seu radar." Tom direto, técnico sem ser difícil, cético com promessas comerciais, sem exagero ou linguagem de liquidação. Independência editorial mesmo quando houver link de afiliado.

## 2. Decisões já confirmadas

- **Link do canal:** `https://whatsapp.com/channel/0029VbDNmZvLdQeiSuxQa30T`
- **Domínio de produção:** ainda não existe. `SITE_URL_PRODUCAO` é uma variável de ambiente (fonte única, lida por `astro.config.mjs` e exposta via `Astro.site`) — ver seção 12 (SEO) e seção 14 (Deploy). Nenhum domínio `*.pages.dev` é presumido antes da confirmação no dashboard da Cloudflare.
- **Cadência inicial do canal:** 3 publicações por semana (segunda, quarta e sexta), com conteúdo extra apenas quando houver novidade realmente relevante.
- **Deploy:** rota Git integration (GitHub → Cloudflare Pages). Sem adapter Cloudflare, sem Direct Upload por padrão.
- **Stack:** Astro, output 100% estático, sem framework de UI no cliente.

## 3. Requisitos funcionais

- Todos os CTAs que apontam para o canal (header, hero primário, barra fixa mobile, CTA final) leem o link de **uma única fonte de configuração** (`src/config/site.config.ts`) — nenhum `href` duplicado manualmente.
- CTA secundário da hero ("Ver o que você vai receber") **não** vai para o WhatsApp — rola a página até a seção "O que entra no Radar" via âncora interna.
- FAQ funcional em `<details>/<summary>` nativo (abre/fecha sem JavaScript), com perguntas e respostas vindas de `src/content/faq.ts`.
- Barra de CTA fixa mobile: aparece quando o CTA primário da hero sai da viewport, desaparece quando a seção de CTA final entra em cena (`IntersectionObserver`); não existe em telas onde o CTA final já está sempre visível junto do CTA fixo (evitar redundância).
- Registro de clique por localização (`header`, `hero`, `mobile-sticky`, `final-cta`, e opcionalmente `hero-secondary` para o scroll) via função `trackCtaClick(location)` que não falha caso nenhuma plataforma de analytics esteja instalada.

## 4. Requisitos não funcionais

- Mobile-first, funcional a partir de 360px, sem rolagem horizontal em nenhum breakpoint.
- `lang="pt-BR"`, HTML semântico, hierarquia de headings correta (h1 único na hero).
- Navegação 100% por teclado, foco sempre visível, contraste WCAG AA.
- Respeita `prefers-reduced-motion: reduce` (remove sweep do radar, transições da barra fixa, scroll suave).
- Sem backend, banco de dados, autenticação, CMS ou formulário de captação.
- Sem banner de cookies (nenhum rastreador que exija consentimento está instalado nesta versão).
- Sem IDs reais ou fictícios de Meta Pixel, GA ou GTM.
- Sem dependências desnecessárias; nenhuma biblioteca de animação (tudo resolvido em CSS).
- Cabeçalhos HTTP de segurança básicos via `public/_headers` (seção 8).

## 5. Arquitetura da página

1. **Header** — wordmark + CTA compacto, sem menu. No mobile mostra só "Radar" visualmente (nome completo "Radar de Equipamentos" permanece disponível via `aria-label`, sem reticências); a partir de ~416px mostra o nome completo.
2. **Hero** — eyebrow, H1, subheadline, CTA primário + secundário, microcopy de privacidade (versão curta), SVG de radar decorativo (`aria-hidden`, oculto no mobile — ver seção 7).
3. **Problema** — 4 itens curtos em lista com ícone.
4. **Exemplo de atualização** — mock de "Checklist Radar: mini grua", com linha de abertura deixando explícito que é um exemplo entre vários equipamentos, e legenda deixando claro que é ilustrativo (a prova concreta aparece antes dos 6 formatos editoriais, não depois).
5. **O que entra no Radar** — grid/lista dos 6 quadros editoriais.
6. **Para quem é / não é** — duas colunas curtas.
7. **Compromisso editorial** — lista compacta de 4 itens, visualmente leve.
8. **FAQ** — `<details>/<summary>`, 6 perguntas, dados de `src/content/faq.ts`.
9. **CTA final** — reforço curto + CTA primário.
10. **Footer** — disclaimers + copyright, sem nome de empresa.

Transversal: barra de CTA fixa mobile.

## 6. Copies finais

**Header** — Wordmark: "Radar de Equipamentos" (nome completo só no `aria-label` no mobile; visualmente "Radar" abaixo de ~416px). CTA: "Seguir no WhatsApp".

**Hero** *(4ª revisão — headline preservada; eyebrow/subheadline simplificados para reduzir ambiguidade e comprimento no mobile; posicionamento restrito a quem toca obra — ver nota abaixo)*
- Eyebrow: "Canal gratuito no WhatsApp para quem toca obra"
- H1 (preservada, não alterar): "Antes de comprar, alugar ou adaptar, veja se o equipamento serve na sua obra."
- Subheadline: "Checklists e comparativos para avaliar compatibilidade, custo total e risco de parada antes de decidir." *(referências a manutenção/indústria/agro removidas da hero — ver nota de posicionamento)*
- CTA primário: "Seguir o Radar no WhatsApp"
- **Microcopy de privacidade (versão curta, hero):**
  - "Canal gratuito. Outros seguidores não veem seu número."
  - "É um canal, não um grupo: somente a equipe do Radar publica."
- CTA secundário: "Ver um exemplo de análise" (rola até a seção "Exemplo de atualização" — `#exemplo-de-atualizacao` —, não abre o WhatsApp)

**Problema** *(revisado para consequência operacional, não gap de anúncio — ver nota)*
- "Equipamento que não serve na obra vira esforço manual, adaptação por conta própria ou retrabalho."
- "Custo que só aparece depois de comprar: instalação, adaptação, contrapeso, peça que falta."
- "Sem peça de reposição ou assistência por perto, uma quebra vira obra parada."
- "Comprar, alugar ou adaptar o que já tem: decidir errado sai caro nos três casos."

**Exemplo de atualização** *(reordenada para antes de "O que entra no Radar" — a prova concreta precisa aparecer antes dos 6 formatos editoriais, não depois; ver nota de correção abaixo)*
- Título da seção: "Veja como o Radar analisa na prática" *(trocado de "Exemplo de atualização" para descrever o que a seção mostra)*
- Linha de abertura da seção: "Uma prévia do tipo de análise que ajuda a avaliar aplicação, exigências e riscos antes de decidir. O mesmo método vale para mini grua, gerador, betoneira, compressor e outros equipamentos."
- Tag: "Checklist Radar" · Título: "O que verificar antes de comprar uma mini grua"
- Itens a confirmar (manual, anúncio ou fabricante):
  - Capacidade permitida conforme configuração e alcance — não é um número único e fixo.
  - Diferença entre comprimento do cabo e altura útil de elevação.
  - Tensão e tipo de rede elétrica compatível com o equipamento.
  - Condições de fixação, instalação e espaço necessário para giro.
  - Dispositivos de segurança, manual, documentação, garantia, peças e assistência disponíveis.
- Legenda: "Exemplo ilustrativo do formato de conteúdo do Radar. Confirme sempre os dados no manual, no anúncio ou diretamente com o fabricante." *(trocado de "exemplo real"/"prévia ilustrativa" — contradição corrigida: enquanto não houver prova de que este material específico foi publicado no canal, a página não pode chamá-lo de exemplo real)*

**O que entra no Radar** *(ordem revisada — sem mudança de copy, só de sequência)*
1. Equipamento em Foco — "Aplicações, limitações e para qual obra ou operação cada equipamento realmente serve."
2. Checklist Radar — "O que verificar antes de comprar ou colocar um equipamento em operação."
3. Decisão de Obra — "Comprar, alugar, adaptar o que você já tem ou buscar outra solução: critérios para decidir."
4. Fora do Radar — "Especificações inconsistentes, promessas genéricas e detalhes que o anúncio prefere não mostrar."
5. Radar do Setor — "Notícias, números e mudanças que afetam quem compra, usa ou indica equipamentos."
6. Pergunta do Radar — "Enquetes rápidas para entender o que interessa e o que trava a decisão de quem segue o canal."

**Para quem é / não é** *(revisado para refletir a ordem de público prioritário — empreiteiro/dono de construtora, mestre de obra/encarregado, comprador técnico — e restringir a primeira dobra/página a quem toca obra)*
- É: "Decide comprar, alugar ou adaptar equipamento e não quer que a escolha vire problema depois." / "Responde por prazo, equipe e orçamento na obra." / "Prefere confirmar compatibilidade e suporte antes de fechar, não descobrir depois."
- Não é: "Busca só cupom e promoção diária." / "Quer só um link de compra, sem avaliar aplicação, limitações e suporte." / "Espera promessa fácil de produtividade." *(reformulado para qualificar sem soar hostil com quem só tem pouco tempo)*

**Compromisso editorial**
- "Conteúdo prático, pensado para quem decide no dia a dia."
- "Transparência sempre que houver link de afiliado."
- "Separação clara entre fato, especificação declarada pelo fabricante e análise do Radar."
- "Nenhuma promessa de desempenho ou segurança sem base técnica."

**FAQ**
1. O canal é gratuito? → "Sim. Seguir o Radar de Equipamentos no WhatsApp não tem nenhum custo."
2. É um grupo? Vou receber muitas mensagens? → "Não. É um canal de transmissão: só a equipe do Radar publica, e você não vê nem recebe mensagens de outros seguidores. As notificações são controladas direto nas configurações do canal, como em qualquer canal do WhatsApp."
3. Meu número fica visível? → **"Seu número não fica visível para outros seguidores. Administradores que já têm você salvo nos contatos podem ver seu perfil e número."**
4. O Radar publica apenas ofertas? → "Não. A curadoria prioriza contexto, comparativos e critérios de decisão. Produtos aparecem quando fazem sentido nesse contexto — não como lista contínua de ofertas."
5. Com que frequência vocês publicam? → "Inicialmente, três vezes por semana — segundas, quartas e sextas. Conteúdos extras entram fora desse ritmo apenas quando surge alguma novidade realmente relevante para quem segue o canal."
6. O canal vende equipamentos? → "Não. O Radar não realiza a venda dos equipamentos. Alguns conteúdos podem indicar links de terceiros ou afiliados, sempre identificados. Compra, pagamento, entrega e garantia são tratados na plataforma ou com o vendedor responsável."

**CTA final** — "Antes do próximo equipamento, confirme se ele serve na sua obra." + CTA "Seguir o Radar no WhatsApp".

**Nota sobre a revisão da hero/problema/Fora do Radar:** baseada em pesquisa real fornecida pelo usuário (análise competitiva de anúncios de mini grua — Besha Seller vs. Le Souk Imports —, levantamento de dúvidas de comprador no Mercado Livre, Sondagem da Indústria da Construção/CNI e pesquisa de perfil do trabalhador da CBIC sobre escassez de mão de obra). Padrão que generaliza para qualquer categoria de equipamento, não só mini grua: a maior fonte de desconfiança do comprador não é "qual o melhor equipamento", é a lacuna entre o que o anúncio promete e o que vale de fato na configuração/instalação real da obra dele — e a decisão real que ele enfrenta é comprar, alugar ou adaptar o que já tem.

**Nota sobre a correção cirúrgica (posicionamento/hierarquia/prova):** a headline aprovada foi preservada integralmente. Esta rodada corrigiu, sem redesenhar a página: (1) truncamento do nome da marca no header mobile; (2) referências a manutenção/indústria/agro que restavam na hero, deixando a primeira dobra falando só com quem toca obra (a página como um todo continua cobrindo múltiplos equipamentos de obra, não vira anúncio de mini grua); (3) a seção de prova ("Exemplo de atualização") aparecia depois dos 6 formatos editoriais — antecipada para logo após "O que atrapalha uma boa decisão"; (4) contradição entre "exemplo real" e "prévia ilustrativa" no mesmo card — resolvida a favor da formulação honesta (ilustrativo) até haver prova de publicação real; (5) densidade visual (espaçamento vertical, cards do "O que entra no Radar" no mobile) — ver seção 7.

**Por que a headline não parte mais do canal/diferencial editorial:** uma rodada anterior de revisão (H1 "O anúncio nem sempre conta tudo...") ainda começava pelo mecanismo do Radar (canal, conteúdo, diferencial vs. anúncios), não pela consequência operacional que realmente prende a atenção de quem administra obra — equipe rendendo menos, incompatibilidade, custo escondido, risco de obra parada. A headline atual parte dessa consequência (decisão comprar/alugar/adaptar + "serve na sua obra") e deixa o mecanismo do canal para o eyebrow/subheadline/CTA. Ver processo completo de brainstorm (16 opções avaliadas) e pontuação comparativa no histórico da conversa — não reproduzido aqui para manter o SPEC enxuto.

**Footer** — "Alguns conteúdos podem conter links de afiliado. O Radar pode receber comissão por compras elegíveis, sem alteração do preço para o comprador." · "Especificações técnicas devem ser confirmadas no anúncio, manual ou diretamente com o fabricante. O conteúdo do Radar é informativo e não substitui orientação técnica profissional quando ela for necessária." · "© 2026 Radar de Equipamentos."

**Nota de precisão sobre privacidade (vale para toda a página):** nunca usar "anônimo", "privacidade total" ou qualquer promessa absoluta. A formulação correta é sempre: número não visível para outros seguidores / não compartilhado com novos contatos; administradores que já tinham o número salvo continuam vendo normalmente.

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

**Motivos visuais:** grade/hairlines de fundo estilo blueprint (baixo contraste, decorativa, `aria-hidden`); SVG de radar feito à mão (círculos concêntricos + varredura + blips), reutilizado no header/hero/favicon — **oculto no mobile na hero** (não acrescenta informação e alongava a hero abaixo das microcopies; volta a aparecer como marca-d'água a partir de 48rem); sweep animado só quando `prefers-reduced-motion: no-preference`; cards com hairline de 1px, não sombra pesada. Sem engrenagem, carrossel, gradiente neon ou foto genérica; verde do WhatsApp restrito aos CTAs.

**Densidade e hierarquia (correção cirúrgica):** `padding-block` das seções reduzido de `--space-16` para `--space-12`; `margin-bottom` dos `h2` reduzido de `--space-8` para `--space-6` — reduz o espaço vertical acumulado sem remover respiro. A seção "Exemplo de atualização" (prova concreta) recebe fundo levemente diferenciado (`color-mix` com branco, mesmo recurso já usado no CTA final) para se distinguir das seções explicativas ao redor, sem token novo. `h1` usa `text-wrap: balance` para evitar linha órfã fraca (ex.: "veja se o" sozinho) em larguras estreitas, sem quebras de linha manuais por viewport. Cards de "O que entra no Radar" viram lista editorial compacta no mobile (índice + título + descrição em duas colunas, separados por hairline, sem borda/padding pesados) e voltam a card com borda a partir de 40rem. Botões de CTA principais (não compactos) têm `min-height: 44px` e ocupam largura total abaixo de ~480px, garantindo alvo de toque confortável.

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
│   ├── config/site.config.ts    # nome, link do canal, textos de CTA, URLs sociais, ids de analytics (vazios) — NÃO guarda a URL de produção
│   ├── content/
│   │   ├── quadros.ts           # 6 quadros editoriais
│   │   └── faq.ts               # perguntas/respostas — fonte única do FAQ visível
│   ├── layouts/BaseLayout.astro   # head/meta/OG/canonical/JSON-LD a partir de `Astro.site`, Header + slot + Footer + StickyMobileCta
│   ├── pages/
│   │   ├── index.astro
│   │   └── robots.txt.ts        # gerado estaticamente no build; URL do sitemap derivada só de `site`
│   ├── components/
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   ├── CtaButton.astro      # único componente de CTA — props `location`/`variant`
│   │   ├── StickyMobileCta.astro
│   │   └── RadarMark.astro      # SVG do radar, reutilizado em header/hero/favicon
│   ├── scripts/
│   │   ├── analytics.ts         # trackCtaClick(location) — no-op seguro; preparação técnica, não mede conversões nesta versão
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

- Todos os CTAs para o canal: `<a>` real, `href` = `siteConfig.channelUrl`, `target="_blank"`, `rel="noopener noreferrer"`, `data-cta-location="{header|hero|mobile-sticky|final-cta}"`.
- CTA secundário da hero: `<a href="#exemplo-de-atualizacao">` ("Ver um exemplo de análise"), sem `target="_blank"`, com `scroll-behavior: smooth` restrito a `prefers-reduced-motion: no-preference`.
- `trackCtaClick(location)` é chamado no `click` de cada CTA via delegação de evento (um único listener no `document`, lendo `data-cta-location`) — não duplicado por botão.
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

- **`<title>`:** "Radar de Equipamentos | Checklists para equipamentos de obra" (~62 caracteres) — atualizado para refletir o posicionamento atual (o título anterior, "Análises e decisões mais inteligentes", era genérico demais).
- **Meta description:** "Canal gratuito no WhatsApp com checklists e comparativos para avaliar equipamentos de obra antes de comprar, alugar ou adaptar." (~130 caracteres).
- **`SITE_URL_PRODUCAO`:** variável de ambiente — **fonte única** da URL absoluta de produção. `astro.config.mjs` lê `process.env.SITE_URL_PRODUCAO` e a expõe pela propriedade `site`; o layout (canonical, Open Graph, JSON-LD), `src/pages/robots.txt.ts` e a integração `@astrojs/sitemap` consomem todos `Astro.site`/`site` — **nada disso é duplicado em `site.config.ts`**, que segue responsável só por nome, link do canal, copies de CTA e dados editoriais.
  - `.env.example` documenta `SITE_URL_PRODUCAO=` vazio, sem domínio fictício.
  - Antes do primeiro build definitivo publicado no Cloudflare Pages, é preciso **confirmar no dashboard** o endereço real gerado para o nome disponível do projeto (pode haver sufixo se o nome já estiver em uso) e só então configurar essa variável no projeto — nunca presumir o endereço antes dessa confirmação.
  - Builds destinados à produção **falham com mensagem clara** quando `SITE_URL_PRODUCAO` está ausente, aponta para `localhost`, ou não é uma URL HTTPS válida. `astro dev` continua funcionando normalmente em ambiente local sem essa variável definida.
- **`robots.txt`:** gerado por `src/pages/robots.txt.ts` no build — não é um arquivo estático em `public/`, pois precisa incluir a URL absoluta do sitemap derivada de `site`.
- **Sitemap:** gerado pela integração oficial `@astrojs/sitemap`, configurada em `astro.config.mjs` a partir de `site`.
- **OG title/description:** iguais ao title/meta description acima.
- **OG image:** `public/og-image.png`, 1200×630, gerada a partir do sistema visual (radar + tipografia do projeto, sem foto).
- **Favicon:** `public/favicon.svg` + `public/favicon-180.png` (apple-touch-icon).
- **Dados estruturados:** apenas `Organization` e `WebSite` — somente com dados verdadeiros, já representados visualmente na página (nome, URL, ícone), com marcação válida. **Sem `FAQPage`** (o Google descontinuou os rich results de FAQ em maio de 2026 — não há benefício de rich snippet/CTR a esperar, então a marcação não se justifica; o FAQ continua 100% visível na página, alimentado por `src/content/faq.ts`, apenas sem `FAQPage` em JSON-LD). **Sem `SearchAction`** (a página não tem busca interna).

## 13. Analytics futuro

`trackCtaClick(location)` verifica a existência de `window.gtag`, `window.fbq`, `window.plausible` ou `window.umami` antes de chamar qualquer um — se nenhuma plataforma estiver instalada, não faz nada e não lança erro. `site.config.ts` reserva campos vazios para IDs futuros (`gaId`, `metaPixelId`, `plausibleDomain`), sem nenhum valor real ou fictício nesta versão. Nenhum script de terceiro é carregado hoje.

**Isso é apenas preparação técnica, não analytics ativo.** Sem uma plataforma instalada, `trackCtaClick()` não mede nenhuma conversão nesta versão — a página não tem, hoje, nenhuma forma real de medir cliques. Antes de investir em tráfego pago será necessário: escolher a plataforma de analytics, implementar os eventos correspondentes, validar seu funcionamento em produção e avaliar as exigências de consentimento aplicáveis (ex.: banner de cookies, caso a plataforma escolhida exija). Nada disso bloqueia a implementação visual atual da página.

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
- Teste manual de todos os CTAs (destino correto, `target`/`rel` corretos, scroll da âncora).
- Teste em 360px, 768px e 1440px — sem rolagem horizontal; CTA primário visível sem rolagem no hero em 360×640 e 390×844.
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
- Os 4 CTAs do canal (header, hero primário, mobile-sticky, final) apontam todos para a mesma URL vinda de `site.config.ts`.
- Sem rolagem horizontal em 360/768/1440px.
- Navegação 100% por teclado, foco sempre visível, contraste AA validado — incluindo o par CTA graphite/verde (~9:1) e a regra do âmbar (`--color-amber-500` nunca como texto/ícone informativo sobre o off-white; `--color-amber-700` usado nesses casos).
- Barra de CTA fixa mobile não introduz foco, leitura por tecnologia assistiva ou clique fantasma quando está escondida.
- `prefers-reduced-motion: reduce` remove qualquer animação.
- Nenhuma métrica, depoimento, selo ou vínculo oficial com WhatsApp/Meta sugerido; nenhuma promessa de privacidade absoluta em nenhum texto da página.
- Lighthouse mobile: Performance ≥90, Accessibility ≥95, Best Practices ≥95, SEO ≥95 — meta não atingida = causa explicada e corrigida.
- `robots.txt` (`src/pages/robots.txt.ts`) e sitemap (`@astrojs/sitemap`) gerados a partir de `SITE_URL_PRODUCAO` real (variável de ambiente), sem placeholder.
- Repositório publicado no GitHub e conectado ao Cloudflare Pages via Git integration; push na branch principal aciona build/deploy automático.
