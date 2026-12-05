# Fixes 2026-12-05 (v0.2.0)

Pedido de Faku: wefaber.net pasa de landing única a sitio de la casa.

## Estructura

- [x] Rutas reales (`/`, `/values`, `/roadmap`, `/tech`), cada una prerenderizada a HTML estático (legible sin JS)
- [x] Nav y footer con links a las rutas; idioma EN/ES sigue funcionando en todas

## Home

- [x] Sección Productos: solo productos funcionales (en producción o beta pública), con link a su dominio y estado
- [x] PoC (VoiceTalk, MyBooks, etc.) no se muestran
- [x] Herramientas internas funcionales en un bloque secundario

## Páginas

- [x] `/values`: misión, valores, el nombre
- [x] `/roadmap`: fuera de este PR por decisión de Faku (vuelve cuando haya datos reales)
- [x] `/tech`: preferencias tecnológicas (stack, infra, tooling, qué evitamos y por qué)

## Segundo PR

- [ ] `/design` (madre del design system: tema WeFaber + links a cada tema de producto)
- [ ] `/press`, `/investors`, `/contacto` (estructura de JobIt, nivel org)
- [ ] Tema `wefaber` en `@wefaber/tokens`
- [ ] Licencia Druk Text Wide (trial) resuelta antes de publicar assets

## AI slop (reporte madewithjev.com sobre el sitio en producción: 30 %, "Mostly human", 7 de 34 señales)

- [x] Headline genérico (85 %): hero dice qué hacemos y para quién, con nombres de productos reales
- [x] Marcadores 01/02/03 (82 %): fuera; numerar solo lo que es secuencia real
- [x] Pill de anuncio (65 %): eyebrow/pills fuera; chips solo para estado real (live/beta)
- [x] Pills y vidrio esmerilado (65 %): un radio chico en todo el sitio, superficies sólidas
- [x] Grilla de tres tarjetas (64 %): el producto principal (JobIt) se muestra completo, no cajas iguales
- [x] Modo oscuro con glow (59 %): fondo plano, superficies separadas por línea fina (Atmosphere fuera)
- [x] Voz de copy de IA (59 %): fuera los "no X, sino Y", frases con sustantivo o consecuencia concreta
- [x] Kicker sobre cada heading (45 %): solo donde aporta

## Largo plazo

- [ ] Herramienta propia anti AI slop para cada build/proyecto (wefaber/kit#34, en WeFaber Roadmap)
