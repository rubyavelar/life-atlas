# Product Requirements Document — Life Atlas

> Status: v0.2 · 27/11/2026 · Autora: dona do produto · Escrito com apoio de IA

## 1. Visão do produto

**Life Atlas — “Plan your life, explore the world.”**
Um único lugar, bonito e calmo, para planejar a vida pessoal (metas, tarefas, hábitos, desejos de compra) e as viagens, conectado ao aplicativo de finanças que já existe — sem duplicar dados financeiros.

## 2. Problema

- Planejamento de viagem fica espalhado entre notas, planilhas, abas do navegador e prints.
- Metas de economia não conversam com os sonhos (viagem, equipamento, curso).
- Ferramentas genéricas de produtividade não mostram o “porquê” (o sonho) junto do “como” (dinheiro, tarefas, documentos).
- Para a apresentação de inglês, é preciso transformar o plano em uma história visual em inglês.

## 3. Usuários-alvo

| Persona | Necessidade principal |
|---|---|
| **Dona do produto** (uso pessoal) | Organizar a vida e a viagem dos sonhos, enxergar progresso real |
| **Professora / turma** (Presentation Mode) | Ver uma apresentação clara, visual e em inglês acessível |
| **Recrutadores** (portfólio) | Avaliar produto, design, arquitetura e qualidade de código |

## 4. Escopo por módulo

Dashboard · Travel Planner · Presentation Mode · Wishlist · Goals & Savings · Life Planner · Finance Integration (mock) · Design System · Settings & Data.

## 5. User stories e critérios de aceite

### Travel Planner
- **US-T1** Como viajante, quero criar, editar e excluir viagens.
  - ✅ Modal “New trip” valida nome obrigatório; edição de nome/subtítulo/data; exclusão pede confirmação.
- **US-T2** Quero adicionar vários países e cidades.
  - ✅ Aba *Destinations*: país (código ISO de 2 letras, bandeira, moeda) e cidade (lat/lng validadas, 1–60 dias). Os dias do itinerário são recriados e renumerados automaticamente.
- **US-T3** Quero um itinerário por dia, com atividades reordenáveis.
  - ✅ Adicionar/editar/excluir atividade; mover ↑/↓; marcar como feita; horário aproximado; filtro por país.
- **US-T4** Quero ver a viagem como mapa, calendário, timeline e cards.
  - ✅ Quatro visões; calendário mostra semanas sem data e meses reais quando há data de início.
- **US-T5** Quero orçamento por país e categoria, comparando planejado e realizado.
  - ✅ Tabela editável (“Spent”), totais, diferença, gráfico de barras, status *Estimate/Confirmed* sempre visível.
- **US-T6** Quero checklist de documentos e bagagem, reservas, links e observações.
  - ✅ Checklist por grupo com fontes; reservas com código, custo, moeda e status; links validados (http/https).
- **US-T7** Quero exportar o itinerário e ver o percentual de planejamento.
  - ✅ Exportação Markdown e impressão; percentual = média transparente de 4 indicadores (explicação na tela).

### Presentation Mode
- **US-P1** Como estudante, quero apresentar no navegador, em tela cheia, com setas do teclado.
  - ✅ Rota pública `#/present`; ← → Espaço Home End; F tela cheia; N notas; O visão geral; swipe no celular; o slide atual fica na URL (`?s=5`) e sobrevive ao *refresh*.
- **US-P2** Quero speaker notes e um roteiro para estudar.
  - ✅ 11 slides (1 intro + Zhangjiajie) com roteiro de fala (A2–B1), preposições de lugar destacadas, áudio de pronúncia; *Study kit* com roteiro, preposições, pronúncia, glossário, créditos e nota privada.
- **US-P3** Quero exportar para PDF.
  - ✅ `#/present/print` com layout A4 paisagem e opção de incluir notas → “Salvar como PDF”.

### Wishlist
- **US-W1** Quero cadastrar itens com nome, imagem, categoria, preço, link, prioridade, data, valor reservado, status, histórico manual de preços e observações.
  - ✅ Todos os campos; valor restante calculado; *sparkline* do histórico; ordenar por prioridade, preço, categoria e prazo.

### Goals & Savings
- **US-G1** Quero metas com cálculo automático.
  - ✅ % concluído, valor restante, economia mensal necessária, previsão de conclusão, simulador “e se eu mudar o aporte mensal?”, vínculo com viagem ou item da wishlist.

### Life Planner
- **US-L1** Quero tarefas, hábitos, calendário, projetos, metas por horizonte, estudos, checklists e revisões.
  - ✅ Tarefas (curto/médio/longo prazo, estudo, projeto), hábitos com sequência (streak), calendário mensal, revisões semanal/mensal.

### Finance Integration
- **US-F1** Quero ver saldo, receitas, despesas, orçamento, reservado e capacidade de economia vindos do app de finanças.
  - ✅ Contrato `FinanceProvider` + **mock adapter claramente identificado** (badge “Mock”). Integração real bloqueada até o app existente ser analisado (ver `06-integration-contracts.md`).

## 6. Requisitos funcionais (resumo)

RF01 CRUD de viagens, países, cidades, dias, atividades, reservas, checklist, links · RF02 Visões mapa/calendário/timeline/cards · RF03 Orçamento planejado × realizado em BRL com conversão para moeda local · RF04 Apresentação com teclado, tela cheia, notas, visão geral, progresso e PDF · RF05 Wishlist com ordenação e histórico · RF06 Metas com projeções · RF07 Planner com tarefas, hábitos, calendário e revisões · RF08 Dashboard com atalhos personalizáveis · RF09 Backup/importação JSON, workspace demo × pessoal · RF10 Tema claro/escuro.

## 7. Requisitos não funcionais

| Código | Requisito |
|---|---|
| RNF01 | Acessibilidade WCAG 2.1 AA (contraste testado automaticamente, teclado, foco visível, `prefers-reduced-motion`) |
| RNF02 | Responsivo: desktop, tablet e celular (sidebar vira gaveta) |
| RNF03 | Privacidade: dados pessoais só no navegador; site público com dados fictícios |
| RNF04 | Performance: ~450 KB JS minificado sem dependências pesadas; fotos via miniaturas redimensionadas |
| RNF05 | Funciona offline (exceto fotos); hospedável em site estático (GitHub Pages) |
| RNF06 | Manutenibilidade: TypeScript estrito, módulos por domínio, lógica pura testada |
| RNF07 | Honestidade dos dados: estimativas sempre rotuladas; nada inventado como confirmado |
