# Backlog e roadmap

## Status por fase

| Fase | Status |
|---|---|
| **1 — Foundation** (ambiente, arquitetura, design system, navegação) | ✅ entregue |
| **2 — Travel & Presentation** (planner, 45 dias, apresentação, mapa, fotos, demo pública) | ✅ entregue — fotos dependem de confirmação de licença (ver 13) |
| **3 — Personal Organization** (dashboard, wishlist, metas, planner, persistência) | ✅ versão funcional inicial |
| **4 — Finance Integration** | ⏳ contrato + mock prontos; **bloqueado** até analisar o app existente |
| **5 — Quality & Deployment** | 🟡 testes e CI prontos; falta 1º `npm install` local, typecheck no CI, revisão final e deploy aprovado |

## Backlog priorizado

| # | Item | Valor | Esforço |
|---|---|---|---|
| 1 | Rodar `npm install`, commitar `package-lock.json`, corrigir o que o `typecheck` apontar | alto | P |
| 2 | Confirmar licença exata de cada foto no Commons e atualizar `data/photos.ts` | alto | P |
| 3 | Ensaiar apresentação e ajustar textos/notas com a professora | alto | P |
| 4 | Analisar o app de finanças e implementar o adapter real | alto | M |
| 5 | Leaflet + OpenStreetMap no Travel Planner (zoom por cidade) | médio | M |
| 6 | Migrar componentes-chave para BlueprintJS (se desejado) | médio | M |
| 7 | Arrastar-e-soltar para reordenar atividades | médio | P |
| 8 | Exportar itinerário em `.ics` (calendário) | médio | P |
| 9 | IndexedDB + fotos próprias da viagem | médio | M |
| 10 | PWA (instalável, offline completo) | baixo | P |
| 11 | Recharts para gráficos interativos de orçamento | baixo | P |
| 12 | Backend + login (sincronizar entre dispositivos) | baixo | G |

## Roadmap

- **Dez/2026:** itens 1–3 → apresentação de inglês + publicação no GitHub Pages
- **Jan/2027:** item 4 (finanças) + itens 5, 7, 8
- **Depois:** IndexedDB, PWA, backend opcional
