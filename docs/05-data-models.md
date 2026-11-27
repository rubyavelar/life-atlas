# Modelos de dados

Fonte da verdade: [`src/types.ts`](../src/types.ts). Todos os valores monetários de metas, wishlist e orçamento estão em **BRL**; reservas podem ter moeda própria.

```mermaid
erDiagram
  AppData ||--o{ Trip : trips
  AppData ||--o{ WishItem : wishlist
  AppData ||--o{ Goal : goals
  AppData ||--|| PlannerState : planner
  AppData ||--|| Preferences : preferences
  Trip ||--o{ TripCountry : countries
  TripCountry ||--o{ City : cities
  Trip ||--o{ ItineraryDay : days
  ItineraryDay ||--o{ Activity : activities
  ItineraryDay ||--o| Transfer : transfer
  Trip ||--o{ BudgetLine : budget
  Trip ||--o{ Booking : bookings
  Trip ||--o{ ChecklistItem : checklist
  Goal }o--o| Trip : "link (type=trip)"
  Goal }o--o| WishItem : "link (type=wish)"
  PlannerState ||--o{ Task : tasks
  PlannerState ||--o{ Project : projects
  PlannerState ||--o{ Habit : habits
  PlannerState ||--o{ Review : reviews
```

## Entidades principais

| Entidade | Campos-chave | Regras |
|---|---|---|
| `Trip` | name, subtitle, startDate?, countries[], days[], budget[], bookings[], checklist[], links[], notes, adjustments[], isDemo | dias derivados das cidades (renumerados ao editar destinos) |
| `TripCountry` | code (ISO-2), name, flag, currency, days | `days` = soma dos dias das cidades |
| `City` | id, name, countryCode, lat, lng, days, highlights[] | lat −90…90, lng −180…180, 1–60 dias |
| `ItineraryDay` | day (1…N), cityId, title, transfer?, activities[] | um registro por dia |
| `Transfer` | mode, from, to, duration (texto), note?, sourceIds[] | sem fonte ⇒ “Unverified” |
| `Activity` | id, time? (aproximado), title, type, notes?, done? | ordem = posição no array |
| `BudgetLine` | countryCode, category, planned (BRL), actual?, status | `status: 'estimate' \| 'confirmed'` |
| `Booking` | type, title, date?, cityId?, confirmationCode?, cost?, currency?, status | nunca preenchido automaticamente |
| `WishItem` | name, imageUrl?, category, estimatedPrice, url?, priority, desiredDate?, reserved, status, priceHistory[], notes? | restante = max(0, preço − reservado) |
| `Goal` | title, category, target, saved, monthlyContribution, targetDate?, link?, externalGoalId? | ver fórmulas abaixo |
| `Task` / `Habit` / `Review` / `Project` | — | hábito guarda datas ISO concluídas |

## Fórmulas (em `src/lib/goals.ts`, com testes)

- **% concluído** = min(100, guardado ÷ alvo × 100)
- **Restante** = max(0, alvo − guardado)
- **Meses até a data** = meses completos entre hoje e a data-alvo
- **Economia mensal necessária** = restante ÷ meses (se 0 meses: o restante inteiro)
- **Meses para concluir** = ⌈restante ÷ aporte mensal⌉ (sem aporte ⇒ sem previsão)
- **No caminho certo** = aporte mensal ≥ economia necessária
- **Impacto de mudança** = meses para concluir (novo aporte) − meses (aporte atual)

## Persistência e versões
`AppData.schemaVersion = 1`. Chave do LocalStorage: `life-atlas:data`. `migrate()` em `lib/storage.ts` é o ponto para futuras migrações. Backups importados passam por `isAppData()` antes de substituir os dados.
