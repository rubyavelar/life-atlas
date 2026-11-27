/**
 * Presentation Mode content — English homework.
 * Language level: A2–B1. Short on-slide text; the speaker notes are the oral
 * script to study. Target length ≈ 30–60 seconds per slide.
 */

export type SlideLayout = 'cover' | 'photo' | 'map' | 'split' | 'plan' | 'tech' | 'end';

export interface Slide {
  id: string;
  layout: SlideLayout;
  kicker: string;
  title: string;
  subtitle?: string;
  photoId?: string;
  flag?: string;
  bullets?: string[];
  /** Useful phrase highlighted on the slide. */
  phrase?: string;
  funFact?: string;
  cityIds?: string[];
  notes: string;
}

export const SLIDES: Slide[] = [
  {
    id: 'cover', layout: 'cover', kicker: 'English presentation', title: 'My Dream Asian Adventure', subtitle: '45 days · 4 countries · 16 stops', photoId: 'cover',
    notes: 'Good morning, everyone. Today I would like to present my dream trip. It is called "My Dream Asian Adventure". I am planning to travel for forty-five days across four countries: Thailand, Japan, South Korea and China. I also built this presentation as a website, so I will show you how I made it at the end.',
  },
  {
    id: 'why', layout: 'split', kicker: 'Introduction', title: 'Why I want to visit Asia', photoId: 'fushimi',
    bullets: ['Ancient temples and modern cities', 'Amazing food: street food, ramen, hot pot', 'Beautiful nature: islands and mountains', 'Different cultures and languages'],
    phrase: 'My dream is to…',
    notes: 'Why Asia? My dream is to see places that are very different from Brazil. In Asia, there are ancient temples next to very modern cities. I love food, and I would love to try Thai street food, Japanese ramen and Chinese hot pot. There are also incredible landscapes, like tropical islands and giant mountains. Finally, I want to learn about new cultures and maybe a few words in other languages.',
  },
  {
    id: 'route', layout: 'map', kicker: 'The journey', title: 'The 45-day route',
    bullets: ['Thailand · 15 days', 'Japan · 10 days', 'South Korea · 5 days', 'China · 15 days'],
    phrase: 'First… After that… Finally…',
    notes: 'This is my route. First, I want to spend fifteen days in Thailand. After that, I would like to fly to Japan for ten days. Then I will visit South Korea for five days. Finally, I plan to finish my trip in China, with fifteen days there. I will travel by plane, by train, by bus and by boat. You can click on each city on the map.',
  },
  {
    id: 'bangkok', layout: 'photo', kicker: 'Thailand · Days 1–7', title: 'Bangkok & Chiang Mai', flag: '🇹🇭', photoId: 'watarun', cityIds: ['bkk', 'cnx'],
    bullets: ['Grand Palace, Wat Pho & Wat Arun', 'Floating markets and Chinatown', 'Temples and mountains in Chiang Mai'],
    phrase: 'This place is famous for…',
    funFact: 'Bangkok’s full ceremonial name is one of the longest place names in the world.',
    notes: 'My adventure starts in Bangkok, the capital of Thailand. This place is famous for its beautiful temples. I would love to see the Grand Palace, Wat Pho and Wat Arun, the Temple of Dawn. I also want to visit a floating market and eat street food in Chinatown. After that, I will fly north to Chiang Mai. There are many historic temples there, and I want to see Doi Inthanon, the highest mountain in Thailand.',
  },
  {
    id: 'islands', layout: 'photo', kicker: 'Thailand · Days 8–15', title: 'Tropical islands', flag: '🇹🇭', photoId: 'mayabay', cityIds: ['hkt', 'ppi', 'kbv'],
    bullets: ['Phuket Old Town & Phang Nga Bay', 'Maya Bay and snorkeling on Phi Phi', 'Railay Beach and limestone cliffs in Krabi'],
    phrase: 'There are…',
    funFact: 'Maya Bay was closed for years so the coral and the beach could recover.',
    notes: 'Then I will go to the south of Thailand. There are beautiful islands with clear water. In Phuket, I want to walk in the colourful Old Town and take a boat tour in Phang Nga Bay. Next, I will take a ferry to the Phi Phi Islands to see Maya Bay and go snorkeling. Finally, I will relax in Krabi, at Railay Beach. There are huge limestone cliffs there. It looks like paradise.',
  },
  {
    id: 'tokyo', layout: 'photo', kicker: 'Japan · Days 16–19', title: 'Tokyo, the modern city', flag: '🇯🇵', photoId: 'shibuya', cityIds: ['tyo'],
    bullets: ['Shibuya Crossing and Shinjuku', 'Akihabara: anime and games', 'Asakusa and the Senso-ji Temple'],
    phrase: 'I would like to visit…',
    funFact: 'At busy times, thousands of people can cross Shibuya Crossing at the same time.',
    notes: 'After Thailand, I would like to visit Japan. My first stop is Tokyo. Tokyo is huge, modern and very organized. I want to see Shibuya Crossing, the most famous crossing in the world. I would also like to visit Akihabara, the area for anime, games and electronics. But Tokyo is also traditional: in Asakusa there is the Senso-ji Temple, which is very old.',
  },
  {
    id: 'fuji-kyoto', layout: 'photo', kicker: 'Japan · Days 20–25', title: 'Mount Fuji, Kyoto & Osaka', flag: '🇯🇵', photoId: 'fuji', cityIds: ['kwg', 'kyo', 'osa'],
    bullets: ['Mount Fuji from Lake Kawaguchi', 'Fushimi Inari and the bamboo forest in Kyoto', 'Street food in Osaka'],
    phrase: 'I would love to see…',
    funFact: 'Fushimi Inari has thousands of red torii gates on the mountain.',
    notes: 'Next, I will take a bus to Lake Kawaguchi. I would love to see Mount Fuji reflected in the lake. Then I plan to go to Kyoto by bullet train. Kyoto is the city of traditions. I want to walk through the red gates of Fushimi Inari and the Arashiyama Bamboo Forest. Finally, I will visit Osaka. It is famous for street food, like takoyaki.',
  },
  {
    id: 'seoul', layout: 'photo', kicker: 'South Korea · Days 26–28', title: 'Seoul, K-pop & culture', flag: '🇰🇷', photoId: 'gyeongbokgung', cityIds: ['sel'],
    bullets: ['Gyeongbokgung Palace and Bukchon Hanok Village', 'N Seoul Tower at night', 'Gangnam, Hongdae and K-pop'],
    phrase: 'I am planning to…',
    funFact: 'You can visit Gyeongbokgung Palace wearing a hanbok, the traditional Korean dress.',
    notes: 'Then I am planning to fly to Seoul, the capital of South Korea. I want to visit Gyeongbokgung Palace and Bukchon Hanok Village, with its traditional houses. At night, I would like to see the city from N Seoul Tower. I am a big fan of K-pop, especially BLACKPINK, so I want to explore Gangnam and Hongdae, visit K-pop stores and maybe take a dance class.',
  },
  {
    id: 'busan', layout: 'photo', kicker: 'South Korea · Days 29–30', title: 'Busan by the sea', flag: '🇰🇷', photoId: 'gamcheon', cityIds: ['pus'],
    bullets: ['Gamcheon Culture Village', 'Haeundae Beach', 'Haedong Yonggungsa, a temple by the sea'],
    phrase: 'There is…',
    funFact: 'The KTX bullet train connects Seoul and Busan in less than three hours.',
    notes: 'After Seoul, I will take the KTX, a fast train, to Busan. Busan is a city by the sea. There is a very colourful neighbourhood called Gamcheon Culture Village. There is also a famous beach, Haeundae. My favourite place is Haedong Yonggungsa, a Buddhist temple built on the rocks next to the ocean.',
  },
  {
    id: 'beijing-shanghai', layout: 'split', kicker: 'China · Days 31–36', title: 'Beijing & Shanghai', flag: '🇨🇳', photoId: 'greatwall', cityIds: ['pek', 'sha'],
    bullets: ['The Great Wall of China', 'The Forbidden City', 'The Bund and the Pudong skyline', 'Yu Garden'],
    phrase: 'This place is famous for…',
    funFact: 'The bullet train from Beijing to Shanghai can do the trip in about 4 hours and 18 minutes.',
    notes: 'The last country of my trip is China. First, I want to visit Beijing. I would love to walk on the Great Wall of China and visit the Forbidden City, the old palace of the emperors. After that, I will take a bullet train to Shanghai. Shanghai is famous for the Bund, an old street by the river, and for the modern skyscrapers of Pudong. I also want to visit Yu Garden.',
  },
  {
    id: 'chongqing', layout: 'photo', kicker: 'China · Days 37–39', title: 'Chongqing, the futuristic city', flag: '🇨🇳', photoId: 'hongyadong', cityIds: ['ckg'],
    bullets: ['Hongyadong lit up at night', 'Liziba: a train through a building', 'Spicy Chongqing hot pot'],
    phrase: 'It looks like…',
    funFact: 'At Liziba Station, a monorail train passes through the middle of an apartment building!',
    notes: 'Then I will fly to Chongqing. Chongqing looks like a city from a science fiction movie. It is built on mountains, and there are bridges and buildings everywhere. At night, Hongyadong is full of lights. At Liziba Station, a train goes through a building! I also want to try Chongqing hot pot, but not too spicy!',
  },
  {
    id: 'zhangjiajie', layout: 'photo', kicker: 'China · Days 40–43', title: 'Zhangjiajie & the Avatar Mountains', flag: '🇨🇳', photoId: 'zhangjiajie', cityIds: ['zjj'],
    bullets: ['Yuanjiajie and Tianzi Mountain', "Tianmen Mountain and Heaven's Gate", 'The Glass Bridge'],
    phrase: 'I would love to see…',
    funFact: 'Zhangjiajie became China’s first national forest park in 1982.',
    notes: 'This is my favourite part of the trip: Zhangjiajie. There are thousands of tall stone pillars, and people say they inspired the floating mountains in the movie Avatar. I would love to see Yuanjiajie and Tianzi Mountain. I also want to visit Tianmen Mountain and Heaven’s Gate, a giant natural hole in the mountain. And if I am brave, I will walk on the Glass Bridge!',
  },
  {
    id: 'furong', layout: 'photo', kicker: 'China · Days 44–45', title: 'Furong Ancient Town', flag: '🇨🇳', photoId: 'furong', cityIds: ['frz', 'csx'],
    bullets: ['A waterfall in the middle of the town', 'Old wooden houses', 'Beautiful at night'],
    phrase: 'Finally, I plan to…',
    funFact: 'Furong Ancient Town is built on a cliff, right next to a big waterfall.',
    notes: 'Finally, I plan to visit Furong Ancient Town. It is a small, historic town built on a cliff, and there is a big waterfall right in the town. The old wooden houses and the lights at night are beautiful. On the last day, I will take a train to Changsha and fly back home.',
  },
  {
    id: 'plan', layout: 'plan', kicker: 'Making it real', title: 'How I plan to make this dream possible', photoId: 'gamcheon',
    bullets: ['Save money every month with a clear goal', 'Compare prices and buy tickets early', 'Prepare documents: passport, visas, insurance', 'Study English to communicate on the trip'],
    phrase: 'I am planning to…',
    notes: 'A trip like this is expensive, so I need a plan. I am planning to save money every month, and I created a savings goal in my app. I will compare prices and buy tickets early. I also need to prepare documents, like my passport and travel insurance. And of course, I will keep studying English, because English helps me communicate in every country.',
  },
  {
    id: 'tech', layout: 'tech', kicker: 'Behind the project', title: 'How I built this project',
    bullets: ['React + TypeScript web app', 'Code on GitHub, website on GitHub Pages', 'AI-assisted development', 'Research with real sources'],
    phrase: 'I used… to…',
    notes: 'Finally, I want to tell you how I built this project. This presentation is part of a web application called Life Atlas, which I use to organize my life and my travels. I used React and TypeScript to build it. The code is on GitHub, and the website is published with GitHub Pages. I used artificial intelligence as an assistant to write code and research information, but I checked the sources and made the decisions. Thank you for listening! Do you have any questions?',
  },
];

export const USEFUL_PHRASES = [
  'I would like to visit…',
  'I am planning to…',
  'There is… / There are…',
  'This place is famous for…',
  'I would love to see…',
  'My dream is to…',
  'First, I want to…',
  'After that, I would like to…',
  'Finally, I plan to…',
];
