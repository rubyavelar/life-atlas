# Guia da apresentação (English homework)

## Link
- Local: `http://localhost:5173/life-atlas/#/present`
- Depois do deploy: `https://<seu-usuario>.github.io/life-atlas/#/present`
- Ir direto a um slide: `#/present?s=5`

## Atalhos

| Tecla | Ação |
|---|---|
| → · Espaço · PageDown | próximo slide |
| ← · PageUp | slide anterior |
| Home / End | primeiro / último |
| **F** | tela cheia |
| **N** | mostrar/ocultar speaker notes |
| **O** (ou G) | visão geral dos slides |
| Esc | fechar visão geral |
| Swipe | navegar no celular/tablet |

## O trabalho (Homework 13/11)
> Make a presentation about one specific landscape/touristic spot in the world and tell me about it (with pictures) describing all the elements, explaining how you can visit these places and what activities you can do there. Use prepositions of place.

Lugar escolhido: **Zhangjiajie (Hunan, China)**, as "montanhas de Avatar". Escolhido em vez de Chongqing porque a paisagem (pilares, vales, penhascos, ponte de vidro, elevador no penhasco) pede preposições de lugar o tempo todo.

## Estrutura (13 slides: 1 intro + foco no lugar)

1. Intro: a viagem dos 45 dias (mapa interativo) e o lugar escolhido
2. Zhangjiajie (capa com números: 3.000+ pilares, elevador de 326 m, 999 degraus)
3. Where is it? (mapa: entre Chongqing e Changsha)
4. The landscape (pilares, vales, riachos, névoa)
5. Bailong Elevator (o "elevador suspenso" no penhasco, recorde do Guinness)
6. Tianmen Mountain: teleférico e a estrada de 99 curvas
7. Heaven's Gate, os 999 degraus e as passarelas de vidro
8. Tianmen Mountain, o lado radical (wingsuit pelo Heaven's Gate, trilhas no penhasco, passarela de vidro sobre a estrada de 99 curvas, carro que subiu os 999 degraus)
9. Glass Bridge sobre o Grand Canyon
9. How can you get there?
10. What can you do there?
11. Prepositions of place + Thank you

## Roteiro de fala
- As **speaker notes** (tecla **N**) são o texto para ler, escrito de forma natural e sem cumprimentos. As preposições aparecem destacadas. As dicas de fala em português ficam só no Study kit, não na apresentação.
- Todas as medidas estão no sistema métrico (metros, quilômetros).
- O **Study kit** (`#/present/script`) tem o roteiro inteiro, a tabela de preposições (com tradução e o slide onde aparecem), a aba de **pronúncia** e a aba **Só pra mim**.
- **Só pra mim**: a explicação de como o site foi feito fica fora dos slides e do PDF. Use só se a professora perguntar.

## Pronúncia (ícone de áudio)
- Os botões 🔊 nos slides falam o nome do lugar com a voz do próprio navegador (Web Speech API, sem internet e sem chave de API).
- Se o aparelho tiver voz em chinês (zh-CN), ela lê o nome em chinês; senão, uma voz em inglês lê o pinyin. Ao lado aparece como falar, escrito para quem fala português.
- No Windows: Configurações → Hora e idioma → Fala → adicionar vozes (Chinês). No iPhone/Mac: Ajustes → Acessibilidade → Conteúdo Falado → Vozes.

## Fontes dos fatos
- Bailong Elevator 326 m, recorde do Guinness (2015): guinnessworldrecords.com
- Mais de 3.000 pilares de arenito, muitos acima de 200 m: Wikipedia (Bailong Elevator / Wulingyuan)
- Teleférico de Tianmen 7.455 m, ~30 min; 999 degraus; arco de 131,5 m; estrada de 99 curvas: Wikipedia (Tianmen Mountain), China Highlights
- Passarela de vidro a ~1.430 m de altitude: chinaxiantour.com
- Ponte de vidro: 430 m de comprimento, ~300 m acima do fundo do cânion: governo de Hunan (enghunan.gov.cn), Travel China Guide
- Ônibus da cidade até Wulingyuan 45–60 min: Atlas Obscura
- Trem Chongqing → Zhangjiajie: fonte `ckg-zjj` do roteiro

## Como estudar
1. Leia o roteiro em voz alta 2× por dia; grave no celular e escute.
2. Memorize só a **primeira frase** de cada slide; o resto flui olhando a foto.
3. Aponte para a foto quando usar a preposição ("on top of the pillars", "at the bottom of the valley").
4. Ensaiar com cronômetro: 30–60 s por slide (≈ 7–8 min no total).

## Plano B
- Sem internet na sala: o app funciona; as fotos viram gradientes com o nome do lugar. Para ter as fotos offline, exporte o **PDF** antes (`#/present/print` → Salvar como PDF) com internet.
- Projetor com resolução baixa: os textos usam `clamp()` e se ajustam.
