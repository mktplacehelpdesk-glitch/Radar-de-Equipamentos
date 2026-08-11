# Radar de Equipamentos — landing page

Landing page estática (Astro, sem adapter) para o Grupo do WhatsApp "Radar de Equipamentos". Ver `SPEC.md` para a especificação completa.

## Rodar localmente

```bash
npm ci
npm run dev
```

`SITE_URL_PRODUCAO` **não** é necessária para `dev`/`check` — canonical, Open Graph e sitemap simplesmente ficam relativos/ausentes em desenvolvimento.

## Verificar

```bash
npm run check   # astro check (typecheck)
npm run build   # build de produção
npm run preview # serve o build gerado, localmente
```

## Publicar (Cloudflare Pages)

1. Copie `.env.example` para `.env` **só para testes locais de build** — em produção, a variável é configurada direto no Cloudflare Pages (nunca commitada).
2. Crie o projeto no Cloudflare Pages conectado ao repositório Git (Workers & Pages → Create → Connect to Git):
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Production branch:** `main`
3. Confirme no dashboard o endereço HTTPS real gerado para o projeto (pode ganhar sufixo se o nome já estiver em uso).
4. Configure `SITE_URL_PRODUCAO` em Settings → Environment variables, com o **mesmo valor** nos ambientes **Production** e **Preview**. Nunca use a URL temporária de preview (`CF_PAGES_URL`) como canonical.
5. `npm run build` falha com uma mensagem clara se `SITE_URL_PRODUCAO` estiver ausente, for `http`/`localhost`, ou não for uma URL válida — isso é esperado até a variável real ser configurada.

## Editar conteúdo

- **Link do grupo, formato do grupo, textos de CTA:** `src/config/site.config.ts`
- **Passos do Raio-X Radar:** `src/content/raio-x.ts`
- **Perguntas frequentes:** `src/content/faq.ts`
