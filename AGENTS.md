# Notas para agentes

- Comandos: `npm run dev`, `npm run build`, `npm test`, `npm run check:content`, `npm run typecheck`.
- Conteúdo é dado, não código: edite `src/content/*.json` seguindo `src/content/README.md` e valide com `npm run check:content`.
- Roteamento é por hash; não troque por History API sem configurar rewrite no deploy.
- Progresso do usuário vive em `localStorage`; nunca migre sem versionar (`caderno:state:v1`).
- Mapa de módulos e seletores: `docs/FEATURE_MAP.md`.
