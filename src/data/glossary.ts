export interface GlossaryEntry {
  term: string;
  pt: string;
  example: string;
  category: 'Travel' | 'Landscapes' | 'Location' | 'Technology';
}

/** English → Portuguese vocabulary for the presentation (A2–B1). */
export const GLOSSARY: GlossaryEntry[] = [
  // Travel
  { term: 'journey', pt: 'jornada, viagem (o percurso)', example: 'The journey takes 45 days.', category: 'Travel' },
  { term: 'itinerary', pt: 'roteiro', example: 'My itinerary has 16 stops.', category: 'Travel' },
  { term: 'flight', pt: 'voo', example: 'The flight to Chiang Mai is short.', category: 'Travel' },
  { term: 'bullet train', pt: 'trem-bala', example: 'I will take a bullet train to Kyoto.', category: 'Travel' },
  { term: 'ferry', pt: 'balsa, barco de travessia', example: 'We take a ferry to the islands.', category: 'Travel' },
  { term: 'luggage', pt: 'bagagem', example: 'I leave my luggage at the hotel.', category: 'Travel' },
  { term: 'passport', pt: 'passaporte', example: 'My passport must be valid.', category: 'Travel' },
  { term: 'visa', pt: 'visto', example: 'Brazilians do not need a visa for Japan.', category: 'Travel' },
  { term: 'budget', pt: 'orçamento', example: 'I created a budget for each country.', category: 'Travel' },
  { term: 'to save money', pt: 'economizar dinheiro', example: 'I save money every month.', category: 'Travel' },
  { term: 'booking', pt: 'reserva', example: 'I have no bookings yet.', category: 'Travel' },
  { term: 'street food', pt: 'comida de rua', example: 'Bangkok is famous for street food.', category: 'Travel' },
  { term: 'sightseeing', pt: 'passeio turístico', example: 'Day 2 is for sightseeing.', category: 'Travel' },
  // Landscapes
  { term: 'temple', pt: 'templo', example: 'There are many temples in Kyoto.', category: 'Landscapes' },
  { term: 'palace', pt: 'palácio', example: 'Gyeongbokgung is a royal palace.', category: 'Landscapes' },
  { term: 'island', pt: 'ilha', example: 'Phi Phi is a group of islands.', category: 'Landscapes' },
  { term: 'bay', pt: 'baía', example: 'Maya Bay has clear water.', category: 'Landscapes' },
  { term: 'cliff', pt: 'penhasco, falésia', example: 'Railay has huge limestone cliffs.', category: 'Landscapes' },
  { term: 'waterfall', pt: 'cachoeira, cascata', example: 'Furong has a waterfall in the town.', category: 'Landscapes' },
  { term: 'skyline', pt: 'silhueta dos prédios da cidade', example: 'The Pudong skyline is amazing at night.', category: 'Landscapes' },
  { term: 'skyscraper', pt: 'arranha-céu', example: 'Shanghai has many skyscrapers.', category: 'Landscapes' },
  { term: 'viewpoint', pt: 'mirante', example: 'We watch the sunset from a viewpoint.', category: 'Landscapes' },
  { term: 'bamboo forest', pt: 'floresta de bambu', example: 'Arashiyama has a bamboo forest.', category: 'Landscapes' },
  { term: 'stone pillar', pt: 'pilar de pedra', example: 'Zhangjiajie has thousands of stone pillars.', category: 'Landscapes' },
  // Location
  { term: 'capital', pt: 'capital', example: 'Seoul is the capital of South Korea.', category: 'Location' },
  { term: 'north / south', pt: 'norte / sul', example: 'Chiang Mai is in the north of Thailand.', category: 'Location' },
  { term: 'next to', pt: 'ao lado de', example: 'The temple is next to the ocean.', category: 'Location' },
  { term: 'across', pt: 'através de, do outro lado', example: 'The trip goes across Asia.', category: 'Location' },
  { term: 'by the sea', pt: 'à beira-mar', example: 'Busan is a city by the sea.', category: 'Location' },
  { term: 'neighbourhood', pt: 'bairro', example: 'Gamcheon is a colourful neighbourhood.', category: 'Location' },
  { term: 'route', pt: 'rota', example: 'This is my route on the map.', category: 'Location' },
  // Technology
  { term: 'web application', pt: 'aplicação web', example: 'Life Atlas is a web application.', category: 'Technology' },
  { term: 'repository', pt: 'repositório', example: 'The code is in a GitHub repository.', category: 'Technology' },
  { term: 'to deploy', pt: 'publicar (colocar no ar)', example: 'I deploy the site with GitHub Pages.', category: 'Technology' },
  { term: 'commit', pt: 'registro de alteração no Git', example: 'Each commit describes a change.', category: 'Technology' },
  { term: 'artificial intelligence (AI)', pt: 'inteligência artificial (IA)', example: 'I used AI as an assistant.', category: 'Technology' },
  { term: 'source', pt: 'fonte', example: 'I checked the sources of the information.', category: 'Technology' },
  { term: 'to build', pt: 'construir, desenvolver', example: 'I built this project with React.', category: 'Technology' },
];
