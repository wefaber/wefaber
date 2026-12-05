# Handoff: wefaber.net v0.2.0 (2026-12-05)

Estado para retomar en otra sesión si esta se corta.

## Pedido de Faku

- wefaber.net pasa de landing única a sitio de la casa.
- Mostrar **solo productos funcionales** de WeFaber. El portfolio es grande (kit, mcp/codemode, jobit, learnit, voicetalk, wegraph, CDN panel/service, ether, mychecklist, mybooks, etc.); los PoC (VoiceTalk, MyBooks, ...) **no** se muestran.
- Páginas nuevas: `/values` (misión, valores, el nombre), `/roadmap`, `/tech` (preferencias tecnológicas con el porqué).
- Segundo PR: `/design` (madre del design system), `/press`, `/investors`, `/contacto`.
- Checklist de items: [README.md](README.md) en esta carpeta.

## Estado git

- Rama `feat/site-pages`, creada desde `origin/main` (4de7ced, v0.1.0, ya tiene prerender + llms.txt).
- `master` local está atrasado respecto a `origin/main`: no usarlo como base.
- `bun.lock` aparece modificado en el working copy desde antes de esta sesión: no commitearlo salvo que el cambio sea necesario.
- Worktree viejo `.claude/worktrees/ci-bun-check` (rama `ci/bun-check`, ya mergeada en PR #2): pedir OK a Faku para `git worktree remove`.
- Nada commiteado todavía.

## Trabajo en curso

Build del sitio: TERMINADO y verificado. Anti-slop verificado. /roadmap removido (decisión de Faku). oxfmt + check/format + tests + workflows CI agregados. Listo para commit y PR.

1. **Inventario** (solo lectura): por proyecto, dominio, HTTP en vivo, último commit, cantidad de commits, workflow de deploy, qué hace hoy, señales de PoC. Si la sesión se cortó, rehacerlo: los repos están en `E:/Proyectos/faku-org/*`, `E:/Proyectos/WeFaber/herramientas/*`, `E:/Proyectos/WeFaber/productos/*`, `E:/Proyectos/WeFaber/sitios/*`.
2. **Build del sitio** (escribe en esta rama):
   - router propio en `src/router/` (sin react-router), con rutas `/`, `/values`, `/roadmap`, `/tech` y NotFound;
   - `src/pages/*`;
   - datos en `src/content/products.ts` (`status: live|beta|internal|poc`, `category: product|tool`), `roadmap.ts` y `tech.ts`, en EN/ES;
   - Nav con `aria-current` y footer agrupado;
   - SEO por ruta;
   - `scripts/prerender.ts` escribe `dist/<ruta>/index.html` y `dist/sitemap.xml`;
   - `public/llms.txt` actualizado;
   - versión `0.2.0`.

   Para confirmar que terminó: `bun run typecheck`, `bun run lint`, `bun run build` en verde, y `dist/{values,roadmap,tech}/index.html` con su propio `<title>` y texto real.

## Pendiente después de eso

1. Llenar `src/content/products.ts` con el inventario: solo `live`/`beta` visibles. Productos arriba (JobIt, LearnIt, ...), herramientas abajo (WeGraph, Kit, Code Mode gateway, CDN, Ether, MyChecklist si está vivo). Confirmar la lista con Faku.
2. Reemplazar los placeholders `TODO(faku)` de `roadmap.ts` con datos reales.
3. Verificar en el navegador: `.claude/launch.json` → `preview_start`. Probar cada ruta en EN/ES, a 375 px y a 1366×768, navegación con teclado y la home sin JS (HTML prerenderizado).
4. Nginx: hoy `https://wefaber.net/values` devuelve 404. Después del deploy, confirmar que `/values` sirve `values/index.html` (try_files `$uri $uri/`). Si no, ajustar la config del servidor por el pipeline.
5. Commit gate: el repo no tiene scripts `check`/`format` ni workflows `checks.yml`/`format.yml` (obligatorios por ADR `adr.wefaber.mandatory-ci-workflows`). Agregarlos en este PR o en uno previo.
6. Commit `feat(site): routes, products, values, roadmap, tech [v0.2.0]`, PR a `main`, review de Faku.
7. Segundo PR: `/design`, `/press`, `/investors`, `/contacto` (referencia: JobIt `api/src/pages.ts`, `jobs.wefaber.net/design`). Tema `wefaber` en `@wefaber/tokens`. **La licencia de Druk Text Wide es trial**: resolverla antes de publicar assets.

## Aparte (otro repo)

- Apolo (`E:/Proyectos/WeFaber/sitios/apolo-site`): la página mezcla tres posicionamientos (asistente para psicólogos, herramienta para agentes, voz de MindVault). Faku tiene que fijar una frase: quién lo usa + qué hace hoy + qué obtiene. Lo demás va a roadmap o se borra.

## Inventario (hecho) y lista cargada en `src/content/products.ts`

- Productos: JobIt (live), LearnIt (beta), MyChecklist (live).
- Herramientas: WeGraph (beta), Kit, Ether, CDN, Status (live).
- Ocultos: VoiceTalk, MyBooks, SearchIt, Libraria, Musik, ArrangeIt, MyPaper, MyVoice, OhMyFiles, Translate, Page2LLM, MyMarkdown (PoC o sin deploy público); WePanel y Tabula (internos o caídos); MindVault/Apolo (hasta definir posicionamiento; mindvault.facupresa.com no responde).
- Pendiente de Faku: confirmar la lista y los resúmenes; datos reales para `/roadmap` (hoy son inventados).

## Pasada anti AI slop (pedido de Faku, 2026-12-05)

Reporte: https://madewithjev.com/free-tools/ai-slop-detector/report/wefaber.net?left=1 (sobre el sitio en producción). Lista de fixes en README.md, sección "AI slop". Delegada a un subagente en esta rama. Después de la pasada, volver a correr el detector sobre el deploy.
