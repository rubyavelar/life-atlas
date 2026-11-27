# Arquitetura técnica

## Stack

| Camada | Escolha | Observação |
|---|---|---|
| UI | **React 19 + TypeScript (strict)** | componentes funcionais e hooks |
| Build | **Vite 7** (CI/local) · esbuild (fallback offline) | mesma estrutura `index.html` + `src/` |
| Estilo | CSS puro com **design tokens** (CSS variables) | sem framework CSS |
| Ícones | **Lucide** via `react-icons/lu` | um único pacote de ícones |
| Mapa | **d3-geo** (projeção Mercator real em SVG) | sem servidor de tiles; links para OpenStreetMap |
| Estado | React Context + funções de atualização imutáveis | `src/store/AppStore.tsx` |
| Persistência | **LocalStorage** atrás de uma interface `Repository` | troca futura por IndexedDB/API |
| Testes | `node:test` + `tsx` (unitários) · Playwright (smoke e2e) | |
| CI/CD | GitHub Actions → GitHub Pages | deploy **manual** (aprovação) |

## Desvios do pedido original (e por quê)

O sandbox de desenvolvimento **não tinha acesso à internet para instalar pacotes** (npm bloqueado). Havia localmente: React 19, TypeScript, esbuild, d3-geo, react-icons e Playwright. Decisões:

| Pedido | Entregue agora | Próximo passo |
|---|---|---|
| BlueprintJS | Componentes próprios com API no estilo Blueprint | Opcional: `npm i @blueprintjs/core` e trocar `Button`, `Tabs`, `Dialog`… mantendo os tokens via override de variáveis Sass/CSS |
| Recharts | Barras e *sparklines* em SVG simples | Trocar `BudgetTab` e `Wishlist` por `<BarChart>`/`<LineChart>` se precisar de interatividade |
| Leaflet + OSM | Mapa SVG com projeção real + links OSM | `npm i leaflet react-leaflet`, componente `LeafletMap` com tiles OSM e atribuição obrigatória; respeitar a [política de uso de tiles](https://operations.osmfoundation.org/policies/tiles/) |
| Framer Motion | Animações CSS (`@keyframes`) com `prefers-reduced-motion` | Só se surgirem transições complexas (layout animado) |
| IndexedDB | LocalStorage com validação e migração de schema | `Repository` com `idb` quando os dados crescerem (fotos, anexos) |

Esses desvios evitam dependências não verificadas e mantêm o bundle leve. Nenhuma funcionalidade foi simulada: o que existe na tela funciona.

## Estrutura de pastas

```
src/
  main.tsx, App.tsx          entrada e roteamento
  types.ts                   modelos de domínio (sem React)
  lib/                       lógica pura e testada: money, goals, trip, dates, storage, contrast, router
  data/                      dados de demonstração + fontes + estimativas + fotos + slides + glossário
  integrations/finance/      contrato FinanceProvider, mock adapter, hook useFinance
  store/AppStore.tsx         estado global, persistência, toasts
  components/ui/             design system (Button, Card, Modal…)
  components/                RouteMap, Photo, layout/AppShell
  modules/<domínio>/         telas: dashboard, travel, presentation, wishlist, goals, planner, finance, designsystem, settings
  styles/                    tokens, base, components, layout, modules, presentation, print
tests/                       testes unitários (*.test.ts)
e2e/smoke.mjs                teste de fumaça no navegador
scripts/                     build offline, servidor estático, pós-build
docs/                        esta documentação
```

## Decisões importantes

- **Hash router próprio (40 linhas)** em vez de React Router: zero dependência e *refresh* funciona no GitHub Pages.
- **Lógica fora dos componentes**: cálculos de metas, orçamento, validação do roteiro e conversão de moeda vivem em `lib/` e são testados sem navegador.
- **Dados de pesquisa com rastreabilidade**: cada duração/tarifa aponta para um `Source` (`data/sources.ts`). Trechos sem fonte aparecem como “Unverified”.
- **Fotos não ficam no repositório**: carregadas do Wikimedia Commons via `Special:FilePath?width=…` (miniatura redimensionada). Se falhar, aparece um gradiente com o nome da atração — o layout não quebra.
- **Fonte local**: Inter servida de `public/fonts` (sem requisição a CDN de terceiros).
- **Presentation Mode independente**: rotas `/present*` não usam o shell nem dados pessoais — só conteúdo público.

## Base path
`vite.config.ts` usa `base: '/life-atlas/'` (nome do repositório). Para outro nome ou domínio próprio: `VITE_BASE=/ npm run build`. Todos os assets públicos usam `%BASE_URL%` / `import.meta.env.BASE_URL`.
