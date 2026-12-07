# Fixes 2026-12-07 (v0.2.1)

Hallazgo de Search Console (inspección de URLs de la propiedad `wefaber.net`).

## Sitemap y canonical

- [x] `sitemap.xml` listaba `https://wefaber.net/values`, que responde 301 a `/values/` (Search Console: "Page with redirect"). Ahora lista la URL servida, con barra final (`/values/`, `/tech/`)
- [x] El canonical de `/values` y `/tech` usa la misma forma con barra final, igual que sitemap y servidor
- [ ] Verificado en producción tras el deploy: `curl https://wefaber.net/sitemap.xml` sin ninguna URL que redirija

Causa: cada ruta se prerenderiza a `<ruta>/index.html` y nginx redirige `/values` a `/values/`; sitemap y canonical se armaban con la ruta sin barra. Ahora salen de `canonicalPath()` en `src/router/routes.ts`.
