# Arquitetura de informação e fluxos

## Mapa do site (rotas hash)

```
#/                         Dashboard
#/travel                   Lista de viagens
#/travel/:id?tab=…         Detalhe da viagem
    itinerary | map | calendar | timeline | cards | budget
    checklist | bookings | notes | destinations | sources
#/wishlist                 Wishlist
#/goals                    Goals & Savings
#/planner                  Life Planner (tasks · habits · calendar · reviews)
#/finance                  Finance (mock adapter)
#/design-system            Design System
#/settings                 Settings & Data (tema, workspace, backup)

Rotas públicas, sem menu do app:
#/present?s=1…15           Presentation Mode
#/present/script           Study kit (roteiro, frases, glossário, créditos)
#/present/print            Versão para impressão / PDF
```

Por que *hash* (`#/`)? O GitHub Pages só serve arquivos estáticos. Com `#/travel`, o servidor sempre entrega `index.html` e o app lê a rota — **atualizar a página funciona em qualquer tela**, sem configurar o servidor.

## Navegação

- **Desktop:** sidebar fixa de vidro + barra superior (status do workspace, tema).
- **Celular/tablet (< 960px):** botão ☰ abre a sidebar como gaveta.
- Destaque permanente para **Presentation Mode** no rodapé da sidebar.

## Fluxos principais

### 1. Apresentar na aula
```mermaid
flowchart LR
  A[Abrir link #/present] --> B[F = tela cheia]
  B --> C[→ próximo slide]
  C --> D{Precisa de cola?}
  D -- sim --> E[N = notas]
  D -- não --> C
  C --> F[Slide 3: clicar cidades no mapa]
  C --> G[O = visão geral / pular slide]
```

### 2. Planejar um dia da viagem
Travel → viagem → aba Itinerary → filtro por país → “Add activity” → horário, tipo, notas → ↑/↓ para reordenar → marcar como feita.

### 3. Conectar sonho e dinheiro
Goals → New goal → “Link to: Trip …” → definir alvo, já guardado, aporte mensal e data → card mostra “On track/Behind”, valor mensal necessário e previsão → simulador de aporte.

### 4. Começar a usar com dados reais
Settings → “Start personal workspace” (vazio, só neste navegador) → criar viagens/metas → “Export backup” periodicamente.
