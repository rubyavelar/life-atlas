# Plano de testes

## Automatizados

| Tipo | Comando | O que cobre |
|---|---|---|
| Unitários (55 testes) | `npm test` | conversão e parsing de moeda; fórmulas de metas (%, restante, mensal necessário, previsão, impacto); consistência do roteiro (45 dias, 15/10/5/15 por país, cada cidade com seus dias); toda fonte referenciada existe; trechos sem fonte estão sinalizados; demo sem reservas e sem preços confirmados; progresso de planejamento; totais de orçamento; reordenação; exportação Markdown com os 45 dias; estimativas (low ≤ high, verificadas citam fonte, linhas = ponto médio); storage (fallback em memória, backup, erros); apresentação (1 intro + foco em Zhangjiajie, sem rótulo "English presentation" e sem slide de bastidores, ≥ 20 preposições no roteiro, todo nome com áudio tem pronúncia, fotos existentes); migração v1→v2 do storage; **contraste WCAG AA** dos pares de cor usados |
| Tipagem | `npm run typecheck` | TypeScript estrito em todo o projeto (roda no CI) |
| Smoke e2e (navegador) | `npm run build:offline && npm run serve:offline` e, em outro terminal, `node e2e/smoke.mjs` | abre todas as rotas e abas sem erros de runtime; teclado na apresentação (→, N, O, End); clique no mapa; *refresh* mantém o slide; persistência após recarregar; criar meta pelo formulário; telas mobile e dark mode (screenshots em `e2e/screenshots/`) |

Resultado na entrega (27/11/2026): **52/52 unitários ✅ · smoke e2e 31/31 ✅ · 0 erros de runtime**.
Observação: `npm run typecheck` com `@types/react` ainda **não foi executado** (pacote indisponível no sandbox) — o CI vai rodar na primeira execução; os módulos sem React (`lib`, `data`, `integrations`, `types`) já foram checados com `tsc --strict`.

## Manuais (antes da apresentação)

- [ ] Projetor: abrir `#/present`, `F`, navegar todos os slides, conferir fotos carregando (precisa de internet)
- [ ] Sem internet: slides continuam legíveis (fotos viram gradiente com o nome)
- [ ] PDF: `#/present/print` → Imprimir → Salvar como PDF, paisagem, “gráficos de fundo” ligado
- [ ] Leitor de tela (NVDA/VoiceOver) nas telas principais
- [ ] Zoom 200% sem perda de conteúdo
- [ ] Safari iOS / Chrome Android: menu gaveta, apresentação com swipe
