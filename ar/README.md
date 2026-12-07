# Modelos de realidad aumentada

Modelos 3D de los 5 productos **ficticios** de Multi LAB (laboratorio ficticio Bioandes) para la función “Ver en AR”:
KARDENSA (`cor-f`), PANCRIVA (`pan-f`), LUBRAVIS (`tea-f`), SOLDEVA (`def-f`) y FLORIVA (`vit-f`).

- `*.glb`: Android (Scene Viewer de Google, requiere ARCore).
- `*.usdz`: iPhone y iPad (AR Quick Look, iOS 12 o superior).

La app los descarga desde jsDelivr (CDN gratuito que sirve archivos de repositorios públicos de GitHub) fijados en
`AR_COMMIT` (`src/lib/ar.ts`); si cambian, actualiza ese commit. La AR con tarjeta impresa (`public/ar-tarjeta`) usa
los mismos archivos, copiados por `scripts/web/pwa.mjs`.
