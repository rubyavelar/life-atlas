/**
 * Presentation Mode content: English homework (A2–B1).
 *
 * Homework brief: present one specific landscape / tourist spot, with
 * pictures, describing its elements, how to visit it and what to do there,
 * using as many prepositions of place as possible.
 *
 * Structure: 1 intro slide (the 45-day dream trip) + a focus on
 * Zhangjiajie (Hunan, China). On-slide text is short; the speaker notes are
 * the oral script, written the way it should be spoken. Prepositions are
 * detected automatically and highlighted in the script.
 *
 * Facts come from the sources listed in docs/15-presentation-guide.md
 * (Guinness World Records, Wikipedia, UNESCO, operator and travel guides).
 */

export type SlideLayout = 'cover' | 'photo' | 'compare' | 'map' | 'locator' | 'tiles' | 'end';

export interface Pronunciation {
  /** Name as written on the slide. */
  term: string;
  /** Text read by the native voice (Chinese characters for Chinese names). */
  native: string;
  /** BCP-47 language of the native voice. */
  lang: string;
  /** Romanization with tones, when it exists. */
  pinyin?: string;
  /** How to say it, written for a Portuguese speaker. */
  hint: string;
}

export interface Slide {
  id: string;
  layout: SlideLayout;
  kicker: string;
  title: string;
  subtitle?: string;
  photoId?: string;
  bullets?: string[];
  /** Big numbers for the cover. */
  stats?: { value: number; suffix?: string; label: string }[];
  /** Two photos side by side (compare layout). */
  pair?: { photoId: string; caption: string }[];
  /** Icons for the tiles layout. */
  iconSet?: 'route' | 'activities';
  /** Names with an audio button. */
  say?: string[];
  funFact?: string;
  /** Oral script, written the way it should be spoken. */
  notes: string;
  /** Delivery tip, in Portuguese, for the speaker only. */
  tip?: string;
}

/** Pronunciation dictionary, keyed by term. */
export const PRONUNCIATIONS: Record<string, Pronunciation> = {
  Zhangjiajie: { term: 'Zhangjiajie', native: '张家界', lang: 'zh-CN', pinyin: 'Zhāngjiājiè', hint: 'djang-djia-djiê' },
  Hunan: { term: 'Hunan', native: '湖南', lang: 'zh-CN', pinyin: 'Húnán', hint: 'rú-nan (o "h" soa como o "r" de "rato")' },
  Wulingyuan: { term: 'Wulingyuan', native: '武陵源', lang: 'zh-CN', pinyin: 'Wǔlíngyuán', hint: 'u-lin-iuén' },
  Yuanjiajie: { term: 'Yuanjiajie', native: '袁家界', lang: 'zh-CN', pinyin: 'Yuánjiājiè', hint: 'iuén-djia-djiê' },
  Bailong: { term: 'Bailong', native: '百龙', lang: 'zh-CN', pinyin: 'Bǎilóng', hint: 'bai-lóng' },
  'Tianmen Mountain': { term: 'Tianmen Mountain', native: '天门山', lang: 'zh-CN', pinyin: 'Tiānmén Shān', hint: 'tién-mên shan (em chinês); "mauntin" em inglês' },
  Changsha: { term: 'Changsha', native: '长沙', lang: 'zh-CN', pinyin: 'Chángshā', hint: 'tchang-shá' },
  Chongqing: { term: 'Chongqing', native: '重庆', lang: 'zh-CN', pinyin: 'Chóngqìng', hint: 'tchóng-tchíng' },
  Furong: { term: 'Furong', native: '芙蓉', lang: 'zh-CN', pinyin: 'Fúróng', hint: 'fu-róng' },
  "Heaven's Gate": { term: "Heaven's Gate", native: "Heaven's Gate", lang: 'en-US', hint: 'RÉ-vens gueit' },
  'Hallelujah Mountain': { term: 'Hallelujah Mountain', native: 'Hallelujah Mountain', lang: 'en-US', hint: 'ré-le-LÚ-ia MAUN-tin' },
  'Golden Whip Stream': { term: 'Golden Whip Stream', native: 'Golden Whip Stream', lang: 'en-US', hint: 'GÔL-den uíp strím' },
};

export const SLIDES: Slide[] = [
  {
    id: 'intro', layout: 'map', kicker: '', title: 'My Dream Asian Adventure',
    subtitle: '45 days · 4 countries · 1 favourite place',
    say: ['Zhangjiajie'],
    notes: 'My dream trip is 45 days in Asia. On this map, you can see my route. It starts in Thailand, in South-East Asia. Then it goes to Japan and South Korea, and it finishes in China. There are many stops on the route, but this presentation is about only one place: Zhangjiajie. It is in the middle of China, and it is my favourite place of the whole trip, because it looks like a different planet.',
    tip: 'Aponte para o mapa enquanto fala os países. Faça uma pausa antes de dizer "Zhangjiajie" para criar expectativa.',
  },
  {
    id: 'cover', layout: 'cover', kicker: '', title: 'Zhangjiajie', subtitle: 'The "Avatar Mountains" · Hunan, China', photoId: 'tianzi',
    stats: [{ value: 3000, suffix: '+', label: 'stone pillars' }, { value: 326, suffix: ' m', label: 'glass elevator' }, { value: 999, label: 'steps to Heaven' }],
    say: ['Zhangjiajie', 'Hunan'],
    notes: 'This is Zhangjiajie. It is a city and a famous natural area in Hunan Province, in China. It is famous for its giant stone pillars: there are more than 3,000 of them in the area. Many people say these mountains inspired the floating mountains in the movie Avatar. The area is a UNESCO World Heritage Site, so the nature here is protected.',
    tip: 'Leia os três números do slide em voz alta: "three thousand pillars, three hundred and twenty-six metres, nine hundred and ninety-nine steps".',
  },
  {
    id: 'where', layout: 'locator', kicker: '', title: 'Where is it?',
    bullets: ['In Hunan Province, in south-central China', 'Between Chongqing and Changsha', 'Wulingyuan: north of the city', 'Tianmen Mountain: near the city centre'],
    say: ['Hunan', 'Chongqing', 'Changsha', 'Wulingyuan'],
    notes: 'Zhangjiajie is in Hunan Province, in the south-central part of China. On the map, Zhangjiajie is between Chongqing and Changsha. Chongqing is to the west, and Changsha, the capital of Hunan, is to the east. The famous national park, in the Wulingyuan area, is north of the city, about one hour by bus. Tianmen Mountain is very near the city centre, and you can see it from the streets of the city.',
    tip: 'Mostre com o dedo: oeste (Chongqing), leste (Changsha), Zhangjiajie no meio. "Between" é a preposição principal deste slide.',
  },
  {
    id: 'landscape', layout: 'photo', kicker: '', title: 'A forest of stone pillars', photoId: 'huangshizhai',
    bullets: ['Pillars among the clouds', 'Trees on top of the pillars', 'Streams at the bottom of the valleys', 'Mist between the mountains'],
    say: ['Wulingyuan', 'Hallelujah Mountain'],
    funFact: 'Many pillars are more than 200 metres tall, taller than a 60-floor building.',
    notes: 'In Wulingyuan, there are thousands of tall stone pillars. Many of them are over 200 metres high. On top of the pillars, there are trees and small plants. Between the pillars, there are deep valleys, and at the bottom of the valleys, there are streams and waterfalls. Behind the first pillars, there are more pillars, and behind those, even more. On many days, there is mist among the mountains, so the tops of the pillars look like they are floating above the clouds. One of them is now called Avatar Hallelujah Mountain.',
    tip: 'Descreva a foto de cima para baixo: "on top of" (árvores), "between" (vales), "at the bottom of" (riachos).',
  },
  {
    id: 'avatar', layout: 'compare', kicker: '', title: 'Welcome to the real Pandora',
    pair: [
      { photoId: 'zhangjiajie', caption: 'Yuanjiajie: the pillars that people compare to the Hallelujah Mountains' },
      { photoId: 'tianzi', caption: 'Tianzi Mountain: peaks above the clouds' },
    ],
    bullets: ['Floating mountains → pillars above the clouds', 'Flying between the mountains → cable cars between the pillars', 'A jungle → trees on top of the pillars'],
    say: ['Hallelujah Mountain', 'Yuanjiajie'],
    funFact: 'In 2010, a pillar called the Southern Sky Column was renamed Avatar Hallelujah Mountain.',
    notes: 'In the movie Avatar, there are floating mountains in the sky of Pandora. In Zhangjiajie, the pillars are not floating, but when the clouds are below the tops, the mountains look like they are floating above the clouds. In the movie, the characters fly between the mountains on flying animals. Here, you can fly between the pillars too, but in a cable car. In the movie, there is a jungle on the mountains, and here there are trees on top of the pillars. In 2010, one pillar at Yuanjiajie got a new name: Avatar Hallelujah Mountain. To visit Pandora, you don’t need a spaceship, only a plane to China.',
    tip: 'Aponte uma foto de cada vez. Faça a comparação "In the movie... Here..." três vezes, sempre com o mesmo ritmo.',
  },
  {
    id: 'bailong', layout: 'photo', kicker: '', title: 'The Bailong Elevator: a lift on a cliff', photoId: 'huangshizhai',
    bullets: ['On the side of a huge cliff', 'Part inside the mountain, part outside', 'From the valley to the top: 1.5 minutes', 'The world’s tallest outdoor elevator'],
    say: ['Bailong', 'Yuanjiajie'],
    funFact: 'Without the elevator, the walk up takes about two hours.',
    notes: 'The Bailong Elevator is one of the most amazing things in the park. It is the tallest outdoor elevator in the world: 326 metres high. The elevator is built on the side of a huge cliff. The lower part is inside the mountain, and the upper part is outside, in front of the cliff, and it is made of glass. You get in at the bottom, near the valley, and in about one and a half minutes you arrive at the top, at Yuanjiajie. Through the glass walls, you can see the pillars below you. In Avatar, the characters fly up the mountains. Here, you go up in a glass box.',
    tip: 'Contraste "inside the mountain" com "outside". Este é o "elevador suspenso" de que você lembrou.',
  },
  {
    id: 'cablecar', layout: 'photo', kicker: '', title: 'Up the mountain by cable car', photoId: 'tianmen-lift',
    bullets: ['From the city centre to the top', 'Over houses, roads and forests', 'More than 7 km, about 30 minutes', 'A road with 99 bends below'],
    say: ['Tianmen Mountain'],
    funFact: 'The Tianmen cable car is often called the longest mountain cable car in the world.',
    notes: 'Tianmen Mountain means Heaven’s Gate Mountain. It is near the centre of Zhangjiajie city. To go up, you can take a very long cable car. It starts in the city, goes over houses, roads and forests, and arrives at the top of the mountain. The ride is more than 7 kilometres long, and it takes about 30 minutes. Below the cable car, there is a crazy road with 99 bends going up the mountain.',
    tip: 'Faça um gesto de subida com a mão no "goes over... and arrives at the top".',
  },
  {
    id: 'heavensgate', layout: 'compare', kicker: '', title: "Heaven's Gate & the Stairway to Heaven", photoId: 'tianmen-arch',
    pair: [
      { photoId: 'tianmen-arch', caption: "Heaven's Gate, with the 999 steps in front of it" },
      { photoId: 'tianmen-road', caption: 'The road with 99 bends, seen from the cable car' },
    ],
    bullets: ['A giant natural hole in the mountain', '999 steps in front of the cave', 'Escalators inside the mountain', 'Glass skywalks along the cliff'],
    say: ["Heaven's Gate"],
    funFact: 'Nine is a special number in Chinese culture. It represents a long life and eternity.',
    notes: 'In the middle of the mountain, there is a giant natural hole: Heaven’s Gate. It is about 130 metres high. In front of the cave, there is a stairway with 999 steps, called the Stairway to Heaven. You can climb up the steps, or you can go up through the mountain, on escalators inside it. Near the top, there are glass skywalks along the edge of the cliff, about 1,400 metres above sea level. You walk on glass, and under your feet, there is only air. It really feels like a door to the sky.',
    tip: 'Fale "nine hundred and ninety-nine" devagar. Na frase final, olhe para a turma: é o momento de impacto.',
  },
  {
    id: 'extreme', layout: 'photo', kicker: '', title: 'Tianmen Mountain, the extreme side', photoId: 'tianmen-arch',
    bullets: ['Wingsuit pilots flying through Heaven’s Gate', 'Wooden paths fixed on the side of the cliff', 'A glass walkway above the 99-bend road', 'A car that climbed the 999 steps'],
    say: ['Tianmen Mountain', "Heaven's Gate"],
    funFact: 'The World Wingsuit League held its first championships here, with pilots flying through the cave.',
    notes: 'Tianmen Mountain is also a place for extreme adventures. Pilots in wingsuits jump from above the mountain and fly through Heaven’s Gate, the hole in the middle of the mountain. Small planes have also flown through it. For visitors, there are wooden paths fixed on the side of the cliff, and a glass walkway called Coiled Dragon Cliff, above the road with 99 bends. And one day, a car went up the 999 steps of the Stairway to Heaven to the cave. It is the perfect place for people who love adrenaline.',
  },
  {
    id: 'glassbridge', layout: 'photo', kicker: '', title: 'The Glass Bridge', photoId: 'glassbridge',
    bullets: ['Across the canyon, from cliff to cliff', '430 metres long', 'About 300 metres above the canyon floor', 'Bungee jumping from the middle'],
    funFact: 'The bridge has a bungee jump that was called the highest in the world.',
    notes: 'Another amazing place is the Glass Bridge. It is in the Zhangjiajie Grand Canyon, about 40 minutes by car from the national park. The bridge goes across the canyon, from one cliff to the opposite cliff. It is 430 metres long, and it is about 300 metres above the bottom of the canyon. The floor is made of glass, so you can look down between your feet and see the trees below you. In the middle of the bridge, very brave people do a bungee jump.',
    tip: 'Use as mãos para mostrar "from one cliff to the opposite cliff". "Across" e "opposite" são as estrelas aqui.',
  },
  {
    id: 'getthere', layout: 'tiles', kicker: '', title: 'How can you get there?', photoId: 'tianzi', iconSet: 'route',
    bullets: ['By fast train from Chongqing: 2–3 hours', 'By bus from the city to Wulingyuan: about 1 hour', 'Inside the park: eco-buses, elevator, cable cars', 'Tianmen cable car: from the city centre'],
    say: ['Chongqing', 'Wulingyuan', 'Furong'],
    notes: 'On my trip, I will arrive by train from Chongqing. The fast train takes about two to three hours to Zhangjiajie West Station. From the bus station in the city, the bus to Wulingyuan takes about 45 minutes to one hour. Inside the park, you move around by eco-bus, by elevator and by cable car. To go up Tianmen Mountain, you take the cable car from the city centre. After Zhangjiajie, I will take a short train to Furong Ancient Town, a village next to a waterfall.',
    tip: 'Siga a ordem dos quatro cartões. "From... to..." e "by train / by bus" também são preposições.',
  },
  {
    id: 'activities', layout: 'tiles', kicker: '', title: 'What can you do there?', photoId: 'huangshizhai', iconSet: 'activities',
    bullets: ['Hike along the Golden Whip Stream', 'Walk across the glass bridge and skywalks', 'Go up by elevator and cable car', 'Watch the clouds around the mountains'],
    say: ['Golden Whip Stream', 'Yuanjiajie'],
    notes: 'First, you can hike along the Golden Whip Stream, a quiet path at the bottom of the valley, under the giant pillars. You can walk across the glass bridge and along the glass skywalks, if you are not afraid of heights. You can go up the mountains by elevator and by cable car. You can also stand at a viewpoint early in the morning and watch the clouds around the mountains. For me, the best activity is taking photos at Yuanjiajie, in front of Avatar Hallelujah Mountain.',
    tip: 'Termine com sua opinião pessoal ("For me, the best activity is...") e sorria.',
  },
  {
    id: 'end', layout: 'end', kicker: 'Prepositions of place', title: 'Thank you!',
    notes: 'These are the prepositions of place in this presentation: in, on, at, between, among, next to, near, behind, in front of, inside, outside, on top of, at the bottom of, above, below, under, over, across, along, through, around and opposite. Zhangjiajie is a great place to practise them, because there is always something above you, below you or between the mountains. Thank you!',
    tip: 'Pode ler a lista apontando para cada preposição na tela. Depois diga "Thank you" com calma e espere as perguntas.',
  },
];

/**
 * Prepositions of place, longest first so multi-word ones win when
 * highlighting. `pt` and `example` feed the study page.
 */
export const PREPOSITIONS: { en: string; pt: string; example: string }[] = [
  { en: 'at the bottom of', pt: 'no fundo de, na base de', example: 'There are streams at the bottom of the valleys.' },
  { en: 'in front of', pt: 'na frente de', example: 'There is a stairway in front of the cave.' },
  { en: 'on top of', pt: 'em cima de, no topo de', example: 'There are trees on top of the pillars.' },
  { en: 'next to', pt: 'ao lado de', example: 'Furong is a village next to a waterfall.' },
  { en: 'between', pt: 'entre (dois)', example: 'Zhangjiajie is between Chongqing and Changsha.' },
  { en: 'among', pt: 'entre, no meio de (vários)', example: 'There is mist among the mountains.' },
  { en: 'behind', pt: 'atrás de', example: 'Behind the first pillars, there are more pillars.' },
  { en: 'opposite', pt: 'do lado oposto, em frente (do outro lado)', example: 'The bridge goes to the opposite cliff.' },
  { en: 'inside', pt: 'dentro de', example: 'The lower part is inside the mountain.' },
  { en: 'outside', pt: 'fora de', example: 'The upper part is outside.' },
  { en: 'above', pt: 'acima de', example: 'The pillars look like they are floating above the clouds.' },
  { en: 'below', pt: 'abaixo de', example: 'You can see the pillars below you.' },
  { en: 'under', pt: 'embaixo de, sob', example: 'Under your feet, there is only air.' },
  { en: 'over', pt: 'por cima de, sobre', example: 'The cable car goes over houses and forests.' },
  { en: 'across', pt: 'através de, de um lado ao outro', example: 'The bridge goes across the canyon.' },
  { en: 'along', pt: 'ao longo de', example: 'There are glass skywalks along the cliff.' },
  { en: 'through', pt: 'através de, por dentro de', example: 'You can see the pillars through the glass.' },
  { en: 'around', pt: 'ao redor de, em volta de', example: 'You can watch the clouds around the mountains.' },
  { en: 'near', pt: 'perto de', example: 'Tianmen Mountain is near the city centre.' },
  { en: 'in', pt: 'em, dentro de', example: 'Zhangjiajie is in Hunan Province.' },
  { en: 'on', pt: 'em, sobre (superfície)', example: 'The elevator is on the side of a cliff.' },
  { en: 'at', pt: 'em (ponto específico)', example: 'You arrive at the top, at Yuanjiajie.' },
];

/** Uses of in/on/at that are about time or manner, not place. */
const NOT_PLACE: Record<string, string> = {
  in: '(?!\\s+(?:about|\\d|one|two|the morning|the movie|the world|the middle of the night))',
  on: '(?!\\s+(?:many days|my trip|glass\\b))',
  at: '(?!\\s+(?:least|a time|the same time))',
};
const PREP_RE = new RegExp(`\\b(${PREPOSITIONS.map((p) => p.en.replace(/ /g, '\\s+') + (NOT_PLACE[p.en] ?? '')).join('|')})\\b`, 'gi');

/** Splits a text into plain parts and preposition parts (odd indexes). */
export function splitPrepositions(text: string): string[] {
  return text.split(PREP_RE);
}

/** Prepositions found in a text, in canonical order (multi-word ones first). */
export function prepositionsIn(text: string): string[] {
  const found = new Set((text.match(PREP_RE) ?? []).map((m) => m.toLowerCase().replace(/\s+/g, ' ')));
  return PREPOSITIONS.map((p) => p.en).filter((p) => found.has(p));
}

/**
 * Private note for the speaker: NOT part of the homework. Shown only in the
 * study kit ("Só pra mim" tab), never on slides or in the printed version.
 */
export const BEHIND_THE_SCENES = {
  title: 'Se a professora perguntar como eu fiz',
  pt: 'Não faz parte da apresentação. Só use se alguém perguntar.',
  en: 'I built this presentation as a website. It is part of a personal app called Life Atlas, which I use to plan my life and my travels. I used React and TypeScript, the code is on GitHub, and the site is published with GitHub Pages. I used AI as an assistant to write code and to research, but I checked the sources and made the decisions.',
};

export const USEFUL_PHRASES = [
  'Today I am going to talk about…',
  'It is in… / It is between… and…',
  'There is… / There are…',
  'On top of… / At the bottom of…',
  'You can see… / You can go up…',
  'How can you get there?',
  'What can you do there?',
  'For me, the best activity is…',
];
