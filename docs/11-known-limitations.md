# Limitações conhecidas

1. **Dependências não verificadas no sandbox:** Vite, BlueprintJS, Leaflet, Recharts e Framer Motion não puderam ser instalados (sem acesso ao npm). O app usa alternativas próprias (ver `04-technical-architecture.md`). O `package.json` declara apenas o que o código realmente importa.
2. **Typecheck com tipos do React ainda não executado** — primeira execução será no seu `npm install` / CI.
3. **Fotos dependem de internet** e do Wikimedia Commons; offline aparecem gradientes com o nome da atração. As licenças exatas de 13 das 14 fotos precisam ser confirmadas nas páginas dos arquivos (o ambiente não conseguiu abrir essas páginas).
4. **Mapa sem contornos de países** (não há dados geográficos embutidos): posições são reais (projeção Mercator), mas o mapa é um “diagrama de rota”. Leaflet/OSM está no backlog.
5. **Preços e horários são estimativas** com data (27/11/2026). Voos internacionais Brasil ↔ Ásia **não foram estimados**. Cinco trechos não têm fonte e estão marcados como “Unverified”.
6. **Regras de entrada mudam:** isenção de visto da China para brasileiros válida até 31/12/2026; K-ETA da Coreia exigido para brasileiros; conferir tudo nos sites oficiais antes de viajar.
7. **Câmbio** são referências aproximadas de notícias (USD/BRL ≈ 5,55 etc.), não cotação de casa de câmbio.
8. **Integração financeira** é mock até o app real ser analisado.
9. **Dados só neste navegador**: limpar dados do site apaga tudo — use *Export backup*.
10. **Sem arrastar-e-soltar** na reordenação (usa botões ↑/↓, que também são mais acessíveis).
