# Feature map

## Rotas (hash)

| rota | componente | arquivo |
|---|---|---|
| `#/` | `Home` | `src/pages/Home.tsx` |
| `#/c/:category` | `CategoryPage` | `src/pages/CategoryPage.tsx` |
| `#/t/:category/:topic` | `TopicPage` | `src/pages/TopicPage.tsx` |
| `#/revisar` | `ReviewPage` | `src/pages/ReviewPage.tsx` |
| `#/metodo` | `MethodPage` | `src/pages/MethodPage.tsx` |
| qualquer outra | `NotFound` | `src/pages/CategoryPage.tsx` |

Parse em `parseRoute` (`src/App.tsx`). Navegação usa `window.location.hash` via `navigate`/`usePath` (`src/lib/router.ts`).

## Módulos

| módulo | responsabilidade |
|---|---|
| `src/content/index.ts` | carrega e mescla os JSONs das matérias, expõe `categories`, `topics`, `topicBySlug`, `neighbours` |
| `src/lib/progress.tsx` | contexto de progresso + persistência em `localStorage` |
| `src/lib/storage.ts` | schema, load/save versionado |
| `src/lib/srs.ts` | intervalos de repetição espaçada (1 → 3 → 7 → … dias) |
| `src/lib/dates.ts` | dia local `YYYY-MM-DD`, soma de dias, streak |
| `src/lib/search.ts` | normalização sem acento, ranking por campo, highlight |
| `src/lib/text.ts` | parágrafos, contagem de palavras, tempo de leitura (180 ppm) |
| `src/lib/useInstallPrompt.ts` | captura `beforeinstallprompt` para o botão “Instalar app” |
| `src/components/Layout.tsx` | sidebar desktop, barra mobile, bottom nav |
| `src/components/SearchDialog.tsx` | busca global (Ctrl/⌘+K) |
| `src/components/ProgressRing.tsx` | anel de progresso |
| `src/components/DataPanel.tsx` | exportar/importar/apagar progresso |

## Componentes de tela

- `TopicPage`: `ReadingProgress` (barra de scroll), `Block` (seção editorial), `Notes` (autosave 500 ms), `StudyAction` (marcar estudada / próxima revisão), `lesson-nav` (anterior/próxima).
- `ReviewPage`: `ReviewCard` com pergunta de recuperação, revelação e três notas (não lembrei / lembrei / fácil).
- `MethodPage`: método, rotina de 20 min, seis técnicas, fontes.

## Conteúdo (`src/content/*.json`)

- `category`: `number`, `slug`, `title`, `subtitle`.
- `topics[]`: `order`, `slug`, `title`, `summary`, `opening`, `idea`, `analogy`, `analogyLimit`, `example`, `counterExample`, `commonMistake`, `realCase`, `connections`, `glossary[]`, `check[]`.
- Partes `-a` / `-b` são mescladas por `category.slug`.
- Validação: `npm run check:content` (campos, 450–900 palavras, slugs e `order` únicos, ≥2 perguntas).

## Persistência

`localStorage["caderno:state:v1"]` → `AppState` (`src/lib/storage.ts`).
Streak = dias consecutivos em `state.days`, tolerando o último dia sido ontem.
Revisão vencida = `dueAt <= hoje`.

## Seletores úteis (testes/E2E)

- ` .search-trigger`, `.search-panel`, `.search-result`, `mark`
- `.subject-card`, `.topic-row`, `.start-cta`
- `.btn-primary` (marcar estudada), `.study-action`
- `.review-card`, `.rate.again|.good|.easy`, `.review-question`
- `.notes-box textarea`, `.notes-status`
- `.bottom-nav`, `.mobile-bar`

## PWA

`vite.config.ts` → `VitePWA` (`registerType: autoUpdate`), manifest pt-BR, ícones `public/icons/icon-{180,192,512}.png` gerados de `public/icon.svg`. `display: standalone`, tema `#14402f`, fundo `#faf7f1`.
