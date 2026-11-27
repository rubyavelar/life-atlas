# Créditos das fotografias

Todas as fotos vêm do **Wikimedia Commons**, que aceita apenas mídia com licença livre ou em domínio público. Elas **não estão no repositório**: o app carrega uma miniatura redimensionada (`Special:FilePath/<arquivo>?width=…`) diretamente do Commons — carregamento rápido e nenhuma cópia redistribuída.

Cada foto mostra a atração indicada (nenhuma imagem de outro lugar foi usada como substituta). Créditos aparecem sobre a foto e na aba **Photo credits** do Study kit.

| Atração | Arquivo | Autor | Licença |
|---|---|---|---|
| Mount Fuji acima do Lago Kawaguchi (capa) | [Fuji_Kawaguchi_465.JPG](https://commons.wikimedia.org/wiki/File:Fuji_Kawaguchi_465.JPG) | Marion & Christoph Aistleitner | confirmar |
| Wat Arun à noite, Bangkok | [Wat_arun_at_night_in_Bangkok,_Thailand.jpg](https://commons.wikimedia.org/wiki/File:Wat_arun_at_night_in_Bangkok,_Thailand.jpg) | Preecha.MJ | confirmar |
| Pagodes gêmeos, Doi Inthanon | [Twin_Pagodas_of_Doi_Inthanon.JPG](https://commons.wikimedia.org/wiki/File:Twin_Pagodas_of_Doi_Inthanon.JPG) | ElliotJW | confirmar |
| Maya Bay, Phi Phi Leh | [A_View_from_Maya_Bay,_Phi_Phi_Le.jpg](https://commons.wikimedia.org/wiki/File:A_View_from_Maya_Bay,_Phi_Phi_Le.jpg) | Puripant | **CC BY-SA 4.0** |
| Shibuya Crossing à noite | [2025_Shibuya_Crossing_at_night.jpg](https://commons.wikimedia.org/wiki/File:2025_Shibuya_Crossing_at_night.jpg) | Kakidai | confirmar |
| Mount Fuji do Lago Kawaguchi | [Fuji_Kawaguchi_357.JPG](https://commons.wikimedia.org/wiki/File:Fuji_Kawaguchi_357.JPG) | Marion & Christoph Aistleitner | confirmar |
| Torii, Fushimi Inari-taisha | [Torii,_Fushimi_Inari-Taisha.jpg](https://commons.wikimedia.org/wiki/File:Torii,_Fushimi_Inari-Taisha.jpg) | Marco Almbauer | confirmar |
| Geunjeongjeon, Gyeongbokgung | [Geunjeongjeon_Seoul.jpg](https://commons.wikimedia.org/wiki/File:Geunjeongjeon_Seoul.jpg) | kallerna | confirmar |
| Gamcheon Culture Village | [Gamcheon_Culture_Village.jpg](https://commons.wikimedia.org/wiki/File:Gamcheon_Culture_Village.jpg) | Bernard Gagnon | confirmar |
| Muralha da China em Mutianyu | [The_Mutianyu_section_of_the_Great_Wall_of_China.jpg](https://commons.wikimedia.org/wiki/File:The_Mutianyu_section_of_the_Great_Wall_of_China.jpg) | Lloyd Tudor | confirmar |
| The Bund à noite, Xangai | [Shanghai_-_Bund_at_Night.jpg](https://commons.wikimedia.org/wiki/File:Shanghai_-_Bund_at_Night.jpg) | Urashimataro | confirmar |
| Hongyadong à noite, Chongqing | [202308_Hongya_Cave_at_night_from_Qiansimen_Bridge.jpg](https://commons.wikimedia.org/wiki/File:202308_Hongya_Cave_at_night_from_Qiansimen_Bridge.jpg) | Jonashtand | confirmar |
| Zhangjiajie National Forest Park | [ZhangjiajieNP1.jpg](https://commons.wikimedia.org/wiki/File:ZhangjiajieNP1.jpg) | severin.stalder | confirmar |
| Cachoeira de Furong Ancient Town | [1_furong_panorama_2012.jpg](https://commons.wikimedia.org/wiki/File:1_furong_panorama_2012.jpg) | ver página | confirmar |

## Pendência (5 minutos)
As páginas dos arquivos não puderam ser abertas no ambiente de desenvolvimento, então a licença exata (ex.: CC BY-SA 4.0, CC BY 2.0) de 13 fotos precisa ser lida em cada link acima e preenchida em `src/data/photos.ts` (`license` + `licenseVerified: true`). Se alguma licença exigir algo incompatível com o projeto, troque o arquivo por outro da mesma atração.

## Fotos adicionadas para a apresentação de Zhangjiajie
| Foto | Arquivo no Commons | Autor |
|---|---|---|
| Tianzi Mountain pillars | `1_tianzishan_wulingyuan_zhangjiajie_2012.jpg` | Chensiyuan |
| Huangshizhai panorama | `1_zhangjiajie_huangshizhai_wulingyuan_panorama_2012.jpg` | Chensiyuan |
| Heaven-Linking Avenue (Tianmen) | `Tianmen_Mountain_38183-Zhangjiajie_(48757755237).jpg` | ver página do arquivo |
| Heaven's Gate e 999 degraus | `Tianmen_Mountain_38303-Zhangjiajie_(48757565201).jpg` | ver página do arquivo |
| Glass Bridge | `ZhangjiajieGlassByHighestBridges.jpg` | HighestBridges (CC BY-SA 4.0) |

Os nomes de arquivo vieram de páginas da Wikipedia; o ambiente de build não acessa o Commons, então confirme na página do arquivo que a foto carrega. Se algum arquivo falhar, o slide mostra um gradiente com o nome do lugar.
