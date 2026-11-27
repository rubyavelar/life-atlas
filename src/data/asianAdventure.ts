import { guideFor } from './activityGuide';
import type { Activity, ActivityType, ChecklistItem, ItineraryDay, Transfer, Trip, TripCountry } from '../types';
import { buildBudgetLines } from './costEstimates';

/**
 * DEMO TRIP — "My Dream Asian Adventure: 45 Days Across Asia".
 * Fictional plan for portfolio/demo purposes: no real bookings, no confirmed
 * prices, no real schedules. Times are approximate slots for planning only.
 * Transfer durations reference src/data/sources.ts; legs without a source are
 * marked "unverified" in their note.
 */

export const DEMO_TRIP_ID = 'trip_asian_adventure';

const countries: TripCountry[] = [
  {
    code: 'TH', name: 'Thailand', flag: '🇹🇭', days: 15, currency: 'THB',
    cities: [
      { id: 'bkk', name: 'Bangkok', countryCode: 'TH', lat: 13.7563, lng: 100.5018, days: 4, highlights: ['Grand Palace', 'Wat Arun', 'Wat Pho', 'Chinatown', 'Floating markets', 'Thai street food'] },
      { id: 'cnx', name: 'Chiang Mai', countryCode: 'TH', lat: 18.7883, lng: 98.9853, days: 3, highlights: ['Historic temples', 'Doi Inthanon National Park', 'Mountain landscapes', 'Night markets'] },
      { id: 'hkt', name: 'Phuket', countryCode: 'TH', lat: 7.8804, lng: 98.3923, days: 3, highlights: ['Old Town', 'Beaches', 'Phang Nga Bay'] },
      { id: 'ppi', name: 'Phi Phi Islands', countryCode: 'TH', lat: 7.7407, lng: 98.7784, days: 2, highlights: ['Maya Bay', 'Snorkeling', 'Island viewpoints'] },
      { id: 'kbv', name: 'Krabi', countryCode: 'TH', lat: 8.0363, lng: 98.8363, days: 3, highlights: ['Railay Beach', 'Limestone cliffs', 'Island hopping', 'Relaxation'] },
    ],
  },
  {
    code: 'JP', name: 'Japan', flag: '🇯🇵', days: 10, currency: 'JPY',
    cities: [
      { id: 'tyo', name: 'Tokyo', countryCode: 'JP', lat: 35.6762, lng: 139.6503, days: 4, highlights: ['Shibuya Crossing', 'Shinjuku', 'Akihabara', 'Asakusa', 'Japanese food and culture'] },
      { id: 'kwg', name: 'Kawaguchiko', countryCode: 'JP', lat: 35.5171, lng: 138.7519, days: 1, highlights: ['Mount Fuji', 'Lakes and scenic viewpoints'] },
      { id: 'kyo', name: 'Kyoto', countryCode: 'JP', lat: 35.0116, lng: 135.7681, days: 3, highlights: ['Fushimi Inari Shrine', 'Arashiyama Bamboo Forest', 'Traditional streets and temples'] },
      { id: 'osa', name: 'Osaka', countryCode: 'JP', lat: 34.6937, lng: 135.5023, days: 2, highlights: ['Dotonbori', 'Osaka Castle', 'Japanese street food'] },
    ],
  },
  {
    code: 'KR', name: 'South Korea', flag: '🇰🇷', days: 5, currency: 'KRW',
    cities: [
      { id: 'sel', name: 'Seoul', countryCode: 'KR', lat: 37.5665, lng: 126.978, days: 3, highlights: ['Gyeongbokgung Palace', 'Bukchon Hanok Village', 'Gangnam', 'Hongdae', 'N Seoul Tower', 'K-pop culture'] },
      { id: 'pus', name: 'Busan', countryCode: 'KR', lat: 35.1796, lng: 129.0756, days: 2, highlights: ['Gamcheon Culture Village', 'Haeundae Beach', 'Haedong Yonggungsa Temple'] },
    ],
  },
  {
    code: 'CN', name: 'China', flag: '🇨🇳', days: 15, currency: 'CNY',
    cities: [
      { id: 'pek', name: 'Beijing', countryCode: 'CN', lat: 39.9042, lng: 116.4074, days: 3, highlights: ['Great Wall of China', 'Forbidden City', 'Traditional Chinese architecture'] },
      { id: 'sha', name: 'Shanghai', countryCode: 'CN', lat: 31.2304, lng: 121.4737, days: 3, highlights: ['The Bund', 'Pudong skyline', 'Yu Garden'] },
      { id: 'ckg', name: 'Chongqing', countryCode: 'CN', lat: 29.563, lng: 106.5516, days: 3, highlights: ['Hongyadong', 'Liziba Station', 'Futuristic urban landscapes', 'Chongqing hot pot', 'Night photography'] },
      { id: 'zjj', name: 'Zhangjiajie', countryCode: 'CN', lat: 29.117, lng: 110.4792, days: 4, highlights: ['Zhangjiajie National Forest Park', 'Yuanjiajie (Avatar Mountains)', 'Tianzi Mountain', 'Tianmen Mountain', "Heaven's Gate", 'Glass Bridge'] },
      { id: 'frz', name: 'Furong Ancient Town', countryCode: 'CN', lat: 28.7451, lng: 109.9406, days: 1, highlights: ['Waterfalls', 'Historic architecture', 'Night scenery'] },
      { id: 'csx', name: 'Changsha (departure)', countryCode: 'CN', lat: 28.2282, lng: 112.9388, days: 1, highlights: ['Final travel and departure'] },
    ],
  },
];

let n = 0;
const a = (time: string, title: string, type: ActivityType, notes?: string): Activity => ({ id: `act_${++n}`, time, title, type, notes, ...guideFor(title) });
const t = (mode: Transfer['mode'], from: string, to: string, duration: string, sourceIds: string[], note?: string): Transfer => ({ mode, from, to, duration, sourceIds, note });

const days: ItineraryDay[] = [
  // ------------------------------------------------------------ THAILAND
  { day: 1, cityId: 'bkk', title: 'Arrival in Bangkok, slow start',
    transfer: t('flight', 'Brazil', 'Bangkok (BKK)', 'Long-haul, 1+ connections', [], 'International flight not estimated, price and schedule depend on dates. Plan to arrive in the morning if possible.'),
    activities: [a('14:00', 'Check in and rest (jet lag recovery)', 'rest'), a('17:30', 'Sunset walk by the Chao Phraya River', 'sight'), a('19:30', 'First Thai street food dinner, keep it light', 'food')] },
  { day: 2, cityId: 'bkk', title: 'Royal Bangkok: Grand Palace, Wat Pho & Wat Arun',
    activities: [a('08:30', 'Grand Palace & Wat Phra Kaew (shoulders and knees covered)', 'sight', 'Go early to avoid heat and crowds.'), a('11:30', 'Wat Pho, the Reclining Buddha', 'sight'), a('13:00', 'Lunch near Tha Tien pier', 'food'), a('15:30', 'Cross-river ferry to Wat Arun (Temple of Dawn)', 'sight'), a('19:30', 'Dinner and early night', 'rest')] },
  { day: 3, cityId: 'bkk', title: 'Floating market morning & Chinatown night',
    activities: [a('06:30', 'Half-day trip to a floating market (e.g. Damnoen Saduak)', 'experience', 'Road trip of roughly 1.5–2h each way (estimate), book a tour or private transfer.'), a('14:00', 'Back to the hotel, rest', 'rest'), a('18:00', 'Chinatown (Yaowarat) street food walk', 'food')] },
  { day: 4, cityId: 'bkk', title: 'Thai culture & cooking',
    activities: [a('09:00', 'Thai cooking class with a market visit', 'experience'), a('14:00', 'Free time / pool', 'rest'), a('17:00', 'Lumphini Park evening walk', 'nature'), a('19:30', 'Pack for Chiang Mai', 'rest')] },
  { day: 5, cityId: 'cnx', title: 'Fly north to Chiang Mai',
    transfer: t('flight', 'Bangkok', 'Chiang Mai (CNX)', '~1h10–1h25 flight (plan 3–4h door to door)', ['bkk-cnx'], 'Alternative: overnight sleeper train (10h30–13h).'),
    activities: [a('09:00', 'Flight to Chiang Mai', 'transport'), a('13:00', 'Check in inside the Old City', 'rest'), a('15:00', 'Wat Phra Singh & Wat Chedi Luang', 'sight'), a('18:30', 'Night Bazaar', 'food')] },
  { day: 6, cityId: 'cnx', title: 'Doi Inthanon, the roof of Thailand',
    activities: [a('07:00', 'Day trip to Doi Inthanon National Park', 'nature', 'Mountain road, expect around 2h each way (estimate). Bring a jacket: the summit is cool.'), a('10:00', 'Twin royal pagodas and summit trail', 'sight'), a('13:00', 'Waterfalls and mountain landscapes', 'nature'), a('18:30', 'Return to Chiang Mai, rest', 'rest')] },
  { day: 7, cityId: 'cnx', title: 'Temples on the mountain',
    activities: [a('08:00', 'Wat Phra That Doi Suthep (mountain temple)', 'sight'), a('12:30', 'Lunch: khao soi (northern curry noodles)', 'food'), a('15:00', 'Nimman cafés, slow afternoon', 'rest'), a('18:00', 'Night market', 'food')] },
  { day: 8, cityId: 'hkt', title: 'To the Andaman coast: Phuket',
    transfer: t('flight', 'Chiang Mai', 'Phuket (HKT)', '~2h05 nonstop', ['cnx-hkt']),
    activities: [a('10:00', 'Flight to Phuket', 'transport'), a('14:30', 'Check in', 'rest'), a('16:30', 'Phuket Old Town, colourful Sino-Portuguese streets', 'sight'), a('19:00', 'Dinner in the Old Town', 'food')] },
  { day: 9, cityId: 'hkt', title: 'Phang Nga Bay by boat',
    activities: [a('07:30', 'Phang Nga Bay boat tour, limestone islands and sea caves', 'nature'), a('17:30', 'Back to Phuket, rest', 'rest')] },
  { day: 10, cityId: 'hkt', title: 'Beach & rest day',
    activities: [a('09:30', 'Beach morning (Kata or Karon)', 'nature'), a('13:00', 'Long lunch + rest', 'rest'), a('17:30', 'Sunset at Promthep Cape viewpoint', 'sight')] },
  { day: 11, cityId: 'ppi', title: 'Ferry to the Phi Phi Islands',
    transfer: t('ferry', 'Phuket', 'Koh Phi Phi (Tonsai Pier)', '~2h (estimate)', [], 'Unverified estimate, check current ferry operators and sea conditions.'),
    activities: [a('09:00', 'Ferry to Phi Phi', 'transport'), a('12:00', 'Check in', 'rest'), a('16:00', 'Hike to the Phi Phi viewpoint', 'nature'), a('18:00', 'Sunset from the viewpoint', 'sight')] },
  { day: 12, cityId: 'ppi', title: 'Maya Bay & snorkeling',
    activities: [a('07:00', 'Early boat tour to Maya Bay', 'nature', 'Follow national park rules, access and swimming have been restricted in recent years to protect the bay. Check current notices.'), a('10:00', 'Snorkeling stops around Phi Phi Leh', 'nature'), a('15:00', 'Rest at the beach', 'rest')] },
  { day: 13, cityId: 'kbv', title: 'Ferry to Krabi (Ao Nang)',
    transfer: t('ferry', 'Koh Phi Phi', 'Krabi / Ao Nang', '1h–3h30 depending on boat', ['ppi-kbv', 'aonang-ppi']),
    activities: [a('10:00', 'Ferry to Krabi', 'transport'), a('14:00', 'Check in at Ao Nang', 'rest'), a('17:30', 'Sunset on Ao Nang beach', 'nature')] },
  { day: 14, cityId: 'kbv', title: 'Railay Beach & limestone cliffs',
    activities: [a('08:30', 'Longtail boat to Railay Beach', 'transport'), a('09:30', 'Phra Nang Cave Beach and limestone cliffs', 'nature'), a('16:00', 'Return to Ao Nang', 'rest')] },
  { day: 15, cityId: 'kbv', title: 'Island hopping & relaxation',
    activities: [a('08:30', 'Island-hopping tour (e.g. 4 Islands)', 'nature'), a('15:00', 'Relax, massage or pool', 'rest'), a('20:00', 'Pack, overnight/early flight to Japan', 'rest')] },

  // ------------------------------------------------------------ JAPAN
  { day: 16, cityId: 'tyo', title: 'Welcome to Tokyo',
    transfer: t('flight', 'Krabi', 'Tokyo (HND/NRT)', '~9h–14h with a connection (usually Bangkok)', ['kbv-tyo']),
    activities: [a('12:00', 'Arrive and leave bags at the hotel (Shinjuku)', 'rest'), a('15:30', 'Shinjuku walk and city views', 'sight'), a('18:30', 'Ramen dinner, early night', 'food')] },
  { day: 17, cityId: 'tyo', title: 'Old Tokyo & electric Tokyo',
    activities: [a('08:30', 'Asakusa, Senso-ji Temple and Nakamise street', 'sight'), a('12:00', 'Lunch in Asakusa', 'food'), a('14:00', 'Akihabara, anime, games and electronics', 'experience'), a('19:00', 'Dinner', 'food')] },
  { day: 18, cityId: 'tyo', title: 'Harajuku & Shibuya Crossing',
    activities: [a('09:00', 'Meiji Jingu shrine and Harajuku', 'sight'), a('13:00', 'Lunch', 'food'), a('16:00', 'Shibuya Crossing + sunset view from above', 'sight', 'Observation decks often need advance tickets for sunset slots.'), a('19:30', 'Izakaya dinner', 'food')] },
  { day: 19, cityId: 'tyo', title: 'Japanese food & culture',
    activities: [a('07:30', 'Breakfast at Tsukiji Outer Market', 'food'), a('10:30', 'Ueno Park and museums', 'sight'), a('15:00', 'Rest & laundry day', 'rest'), a('18:30', 'Omoide Yokocho alleys in Shinjuku', 'food')] },
  { day: 20, cityId: 'kwg', title: 'Mount Fuji & Lake Kawaguchi',
    transfer: t('bus', 'Shinjuku (Busta)', 'Kawaguchiko Station', '~1h45', ['shinjuku-kwg']),
    activities: [a('08:00', 'Highway bus to Kawaguchiko', 'transport'), a('10:30', 'Leave bags at the inn', 'rest'), a('11:30', 'Chureito Pagoda viewpoint (Fuji + pagoda)', 'sight'), a('14:30', 'Lake Kawaguchi north shore walk', 'nature'), a('19:00', 'Hoto noodles dinner, overnight by the lake', 'food')] },
  { day: 21, cityId: 'kyo', title: 'Fuji sunrise → Kyoto',
    transfer: t('train', 'Kawaguchiko', 'Kyoto (bus to Mishima + Shinkansen)', '~4h total (bus ~1h30 + Hikari ~1h51)', ['kwg-mishima', 'mishima-kyoto', 'kwg-kyoto-route'], 'Not all Shinkansen stop at Mishima, choose a Hikari or Kodama.'),
    activities: [a('06:00', 'Sunrise Fuji view (weather permitting)', 'nature'), a('09:00', 'Bus to Mishima, then Shinkansen to Kyoto', 'transport'), a('14:30', 'Check in in Kyoto', 'rest'), a('17:00', 'Evening walk in Gion and Hanamikoji', 'sight')] },
  { day: 22, cityId: 'kyo', title: 'Fushimi Inari & Higashiyama',
    activities: [a('07:00', 'Fushimi Inari Shrine, thousands of torii gates', 'sight', 'Early morning is calmer.'), a('11:30', 'Lunch', 'food'), a('13:30', 'Kiyomizu-dera and the Sannenzaka/Ninenzaka streets', 'sight'), a('18:30', 'Dinner in Pontocho', 'food')] },
  { day: 23, cityId: 'kyo', title: 'Arashiyama Bamboo Forest',
    activities: [a('07:30', 'Arashiyama Bamboo Forest + Tenryu-ji', 'nature'), a('12:30', 'Lunch in Arashiyama', 'food'), a('14:30', 'Kinkaku-ji (Golden Pavilion)', 'sight'), a('18:00', 'Rest', 'rest')] },
  { day: 24, cityId: 'osa', title: 'Osaka Castle & Dotonbori',
    transfer: t('train', 'Kyoto', 'Osaka', 'Short train ride (estimate)', [], 'Unverified estimate, several JR and private lines connect the two cities.'),
    activities: [a('10:00', 'Train to Osaka', 'transport'), a('12:30', 'Osaka Castle and park', 'sight'), a('18:00', 'Dotonbori street food: takoyaki & okonomiyaki', 'food')] },
  { day: 25, cityId: 'osa', title: 'Osaka food day',
    activities: [a('10:00', 'Kuromon Market', 'food'), a('13:30', 'Shinsekai retro district', 'sight'), a('16:00', 'Rest and pack', 'rest'), a('19:00', 'Dotonbori night photos', 'experience')] },

  // ------------------------------------------------------------ SOUTH KOREA
  { day: 26, cityId: 'sel', title: 'Hello, Seoul',
    transfer: t('flight', 'Osaka (KIX)', 'Seoul (ICN)', 'Short flight (estimate ~2h)', [], 'Unverified estimate, check airlines for schedules.'),
    activities: [a('09:00', 'Flight to Seoul', 'transport'), a('14:30', 'Check in (Hongdae area)', 'rest'), a('17:30', 'Hongdae street performances and cafés', 'experience')] },
  { day: 27, cityId: 'sel', title: 'Palaces, hanok & the tower',
    activities: [a('09:00', 'Gyeongbokgung Palace (guard ceremony, check times)', 'sight'), a('12:00', 'Bukchon Hanok Village, quiet: people live here', 'sight'), a('15:00', 'Insadong traditional street', 'sight'), a('19:00', 'N Seoul Tower night view', 'sight')] },
  { day: 28, cityId: 'sel', title: 'Gangnam & K-pop day',
    activities: [a('10:00', 'Gangnam and COEX (Starfield Library)', 'sight'), a('14:00', 'K-pop shops and a K-pop dance class', 'experience', 'BLACKPINK fans: visit official stores/pop-ups; respect artists’ privacy and company buildings.'), a('19:00', 'Korean BBQ dinner', 'food')] },
  { day: 29, cityId: 'pus', title: 'KTX to Busan',
    transfer: t('train', 'Seoul Station', 'Busan Station (KTX)', '~2h18–2h40', ['ktx-time', 'ktx']),
    activities: [a('08:00', 'KTX high-speed train to Busan', 'transport'), a('11:30', 'Check in near Haeundae', 'rest'), a('13:30', 'Gamcheon Culture Village', 'sight'), a('18:00', 'Jagalchi Fish Market dinner', 'food')] },
  { day: 30, cityId: 'pus', title: 'Temple by the sea',
    activities: [a('07:30', 'Haedong Yonggungsa Temple (seaside temple)', 'sight'), a('11:00', 'Haeundae Beach', 'nature'), a('18:30', 'Gwangalli Bridge lights', 'sight'), a('21:00', 'Pack for China', 'rest')] },

  // ------------------------------------------------------------ CHINA
  { day: 31, cityId: 'pek', title: 'Beijing arrival & Peking duck',
    transfer: t('flight', 'Busan (PUS)', 'Beijing (PEK/PKX)', 'Short flight (estimate ~2–2.5h)', [], 'Unverified, direct options vary; alternative: connect via Seoul Incheon.'),
    activities: [a('10:00', 'Flight to Beijing', 'transport'), a('14:30', 'Check in (Dongcheng)', 'rest'), a('16:30', 'Jingshan Park, view over the Forbidden City roofs', 'sight'), a('19:00', 'Peking duck dinner', 'food')] },
  { day: 32, cityId: 'pek', title: 'The Great Wall',
    activities: [a('07:00', 'Day trip to the Great Wall at Mutianyu', 'sight', 'Roughly 1.5–2h each way by car (estimate). Cable car available.'), a('17:30', 'Back to Beijing, rest', 'rest')] },
  { day: 33, cityId: 'pek', title: 'Forbidden City & hutongs',
    activities: [a('08:30', 'Forbidden City (Palace Museum)', 'sight', 'Book in advance with your passport; usually closed on Mondays.'), a('13:00', 'Lunch', 'food'), a('14:30', 'Hutongs and traditional architecture', 'sight'), a('17:00', 'Temple of Heaven park', 'sight')] },
  { day: 34, cityId: 'sha', title: 'Bullet train to Shanghai',
    transfer: t('train', 'Beijing South', 'Shanghai Hongqiao', '4h18–6h', ['pek-sha', 'pek-sha-price']),
    activities: [a('08:00', 'High-speed train to Shanghai', 'transport'), a('14:00', 'Check in', 'rest'), a('16:00', 'Nanjing Road', 'sight'), a('18:30', 'The Bund at night', 'sight')] },
  { day: 35, cityId: 'sha', title: 'Yu Garden & Pudong skyline',
    activities: [a('09:00', 'Yu Garden and the old town', 'sight'), a('12:30', 'Xiaolongbao (soup dumplings) lunch', 'food'), a('15:00', 'Former French Concession walk', 'sight'), a('19:00', 'Pudong skyline from an observation deck', 'sight')] },
  { day: 36, cityId: 'sha', title: 'Museums & river cruise',
    activities: [a('10:00', 'Shanghai Museum', 'sight'), a('14:00', 'Rest and pack', 'rest'), a('19:00', 'Huangpu River night cruise', 'experience')] },
  { day: 37, cityId: 'ckg', title: 'Fly to Chongqing (route adjustment)',
    transfer: t('flight', 'Shanghai', 'Chongqing (CKG)', '~4h35 average door-to-door journey', ['sha-ckg-flight', 'sha-ckg-train'], 'ADJUSTED: the train takes 9–13h+, so a domestic flight saves most of a day.'),
    activities: [a('09:00', 'Flight to Chongqing', 'transport'), a('14:00', 'Check in near Jiefangbei', 'rest'), a('16:00', 'Jiefangbei pedestrian area', 'sight'), a('19:30', 'Hongyadong lit up at night', 'sight')] },
  { day: 38, cityId: 'ckg', title: 'Monorails & mountain city',
    activities: [a('09:30', 'Liziba Station, the train that goes through a building', 'sight'), a('11:30', 'Eling Park viewpoint', 'sight'), a('14:00', 'Yangtze River Cableway', 'experience'), a('19:00', 'Chongqing hot pot (ask for mild spice)', 'food')] },
  { day: 39, cityId: 'ckg', title: 'Futuristic city & night photography',
    activities: [a('10:00', 'Raffles City and the river confluence', 'sight'), a('14:00', 'Ciqikou Ancient Town', 'sight'), a('18:30', 'Night photography from Nanshan viewpoints', 'experience')] },
  { day: 40, cityId: 'zjj', title: 'Train to Zhangjiajie + Tianmen Mountain',
    transfer: t('train', 'Chongqing East', 'Zhangjiajie West', '~2h02–2h53', ['ckg-zjj']),
    activities: [a('08:00', 'High-speed train to Zhangjiajie', 'transport'), a('12:30', "Tianmen Mountain cableway and Heaven's Gate", 'nature', 'If tired after the train, move Tianmen to Day 43 afternoon.'), a('18:30', 'Transfer to Wulingyuan (~40 min), check in', 'rest')] },
  { day: 41, cityId: 'zjj', title: 'Yuanjiajie, the Avatar Mountains',
    activities: [a('07:30', 'Zhangjiajie National Forest Park, Yuanjiajie area', 'nature'), a('10:30', 'Sandstone pillars ("Avatar Hallelujah Mountain")', 'nature'), a('17:00', 'Back to Wulingyuan, rest', 'rest')] },
  { day: 42, cityId: 'zjj', title: 'Tianzi Mountain',
    activities: [a('07:30', 'Tianzi Mountain, sea of peaks', 'nature'), a('13:00', 'Ten-Mile Gallery', 'nature'), a('17:00', 'Rest', 'rest')] },
  { day: 43, cityId: 'zjj', title: 'Glass Bridge & recovery',
    activities: [a('08:00', 'Zhangjiajie Grand Canyon Glass Bridge', 'experience'), a('13:00', 'Lunch and rest', 'rest'), a('16:00', 'Optional: Tianmen (if skipped on Day 40)', 'nature')] },
  { day: 44, cityId: 'frz', title: 'Furong Ancient Town, waterfall village',
    transfer: t('train', 'Zhangjiajie West', 'Furongzhen', '~23–30 min', ['zjj-furong'], 'The station is about 6 km from the old town.'),
    activities: [a('09:00', 'Short high-speed train to Furongzhen', 'transport'), a('11:00', 'Historic stilt houses and stone streets', 'sight'), a('15:00', 'The waterfall through the town', 'nature'), a('19:30', 'Night scenery, the town lit up', 'sight')] },
  { day: 45, cityId: 'csx', title: 'Final travel & departure',
    transfer: t('train', 'Furongzhen', 'Changsha (via Zhangjiajie West)', '~3h30', ['changsha-furong'], 'Then the international flight home (not estimated).'),
    activities: [a('08:00', 'Train to Changsha', 'transport'), a('12:00', 'Airport, flight home with connections', 'transport'), a('-', 'Write a travel diary on the plane ✍️', 'rest')] },
];

const ck = (id: string, group: ChecklistItem['group'], label: string, note?: string, sourceIds?: string[]): ChecklistItem => ({ id, group, label, done: false, note, sourceIds });

const checklist: ChecklistItem[] = [
  ck('ck_passport', 'documents', 'Passport valid for 6+ months after return', 'Common requirement for Thailand and recommended for all four countries.'),
  ck('ck_th', 'documents', 'Thailand: no visa for Brazilians (up to 90 days), complete the TDAC online within 3 days before arrival', undefined, ['visa-th', 'tdac']),
  ck('ck_jp', 'documents', 'Japan: visa waiver for Brazilians (up to 90 days, extended to Sep 2029), biometric (IC) passport', undefined, ['visa-jp']),
  ck('ck_kr', 'documents', 'South Korea: apply for the K-ETA (≈ KRW 10,000) at least 72h before the flight', 'Brazil was not on the 2026 temporary K-ETA exemption list, confirm on the official K-ETA site.', ['visa-kr', 'keta-ext']),
  ck('ck_cn', 'documents', 'China: visa-free entry for Brazilians up to 30 days, policy valid until 31 Dec 2026', 'If the trip happens in 2027 or later, check whether the policy was extended.', ['visa-cn']),
  ck('ck_onward', 'documents', 'Proof of onward travel for every border (Thailand often checks)'),
  ck('ck_vjw', 'documents', 'Japan: Visit Japan Web (free, optional) for a faster immigration and customs check', undefined, ['vjw']),
  ck('ck_cnarrival', 'documents', 'China: online Arrival Card on the official NIA site (free, beware of paid fake sites)', undefined, ['cn-arrival', 'cn-arrival-fraud']),
  ck('ck_edbv', 'documents', 'Return to Brazil: e-DBV if purchases exceed the US$ 1,000 quota', undefined, ['br-edbv', 'br-quota']),
  ck('ck_travelclinic', 'health', 'Travel medicine appointment 4–8 weeks before (hepatitis A/B, typhoid, Japanese encephalitis?)', undefined, ['cdc-th']),
  ck('ck_insurance', 'health', 'Travel insurance with medical coverage for 45 days'),
  ck('ck_yf', 'health', 'International Certificate of Vaccination (yellow fever), Thailand may ask travellers from Brazil', undefined, ['yf-th']),
  ck('ck_meds', 'health', 'Personal medicines + prescriptions (keep in hand luggage)'),
  ck('ck_cards', 'money', 'International card with low FX fees + backup card'),
  ck('ck_cnpay', 'money', 'Set up a mobile payment app that works in China before arrival'),
  ck('ck_cash', 'money', 'Small amount of local cash for markets and ferries'),
  ck('ck_esim', 'tech', 'eSIM / SIM plan for each country'),
  ck('ck_offline', 'tech', 'Offline maps + translation app downloaded'),
  ck('ck_cnapps', 'tech', 'Check which apps work in mainland China (many Google services do not)'),
  ck('ck_adapter', 'packing', 'Universal plug adapter (four countries, different plug types)'),
  ck('ck_temple', 'packing', 'Light clothes that cover shoulders and knees (temples & palaces)'),
  ck('ck_rain', 'packing', 'Light rain jacket + quick-dry clothes'),
  ck('ck_shoes', 'packing', 'Comfortable walking shoes (Zhangjiajie has many stairs)'),
  ck('ck_snorkel', 'packing', 'Swimwear, reef-safe sunscreen, dry bag'),
];

const now = '2026-11-27T12:00:00.000Z';

export function createDemoTrip(): Trip {
  return {
    id: DEMO_TRIP_ID,
    name: 'My Dream Asian Adventure',
    subtitle: '45 Days Across Asia',
    startDate: null,
    coverPhotoId: 'zhangjiajie',
    countries: structuredClone(countries),
    days: structuredClone(days),
    bookings: [],
    checklist: structuredClone(checklist),
    budget: buildBudgetLines(),
    links: [
      { id: 'lnk_tdac', label: 'Thailand Digital Arrival Card (official)', url: 'https://tdac.immigration.go.th/arrival-card/#/home' },
      { id: 'lnk_keta', label: 'K-ETA (official)', url: 'https://www.k-eta.go.kr' },
      { id: 'lnk_osm', label: 'OpenStreetMap', url: 'https://www.openstreetmap.org' },
    ],
    notes: 'Plan in progress. No bookings yet and no confirmed prices: durations and fares are researched estimates, see Sources.',
    adjustments: [
      'Shanghai → Chongqing changed from train to a domestic flight: trains take 9–13h+, the flight saves most of a day.',
      'Kawaguchiko "1 day" means one night by the lake: Day 20 Tokyo → Kawaguchiko; Day 21 morning bus to Mishima + Shinkansen to Kyoto (~4h). The first Kyoto day starts in the afternoon.',
      'Tianmen Mountain is close to Zhangjiajie West station, so it fits the arrival afternoon (Day 40); the Glass Bridge (Grand Canyon) is a separate area and gets its own morning (Day 43).',
      'Final day departs from Changsha, reached by train from Furongzhen via Zhangjiajie West (~3h30).',
      'Krabi → Tokyo usually needs a connection (often Bangkok): plan an overnight or very early flight on Day 15/16.',
      'Legs without a reliable source (Phuket → Phi Phi ferry, Kyoto → Osaka, Osaka → Seoul, Busan → Beijing, Shanghai → Chongqing fare) are marked "unverified".',
    ],
    isDemo: true,
    createdAt: now,
    updatedAt: now,
  };
}

export const DEMO_COUNTRIES = countries;
