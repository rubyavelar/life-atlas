/**
 * Practical guide for the main activities: what I need to go there and a
 * Plan B. Matched by the start of the activity title. General planning advice
 * only: opening hours and prices are NOT stated because they change; check the
 * official site the week before.
 */
export interface ActivityGuide { needs: string; backup: string; }

export const ACTIVITY_GUIDE: Record<string, ActivityGuide> = {
  // Thailand
  'Sunset walk by the Chao Phraya': { needs: 'Comfortable shoes, water, mosquito repellent.', backup: 'Too tired: watch the river from the hotel area or a riverside café.' },
  'Grand Palace & Wat Phra Kaew': { needs: 'Ticket at the entrance or online. Long trousers or skirt and covered shoulders (no ripped jeans). Grab/taxi or the river boat to Tha Chang pier.', backup: 'Closed for a ceremony or long queue: start with Wat Pho and return later, or visit the National Museum nearby.' },
  'Wat Pho': { needs: 'Entrance ticket, covered shoulders and knees, remove shoes inside the halls.', backup: 'Very crowded: visit Wat Saket (Golden Mount) in the afternoon.' },
  'Cross-river ferry to Wat Arun': { needs: 'Small change in baht for the ferry, entrance ticket, same dress code as the palace.', backup: 'Ferry not running: take a taxi over the bridge, or see Wat Arun lit up from the riverside at night.' },
  'Half-day trip to a floating market': { needs: 'Book a tour or private transfer the day before; leave early; cash for boat ride and snacks.', backup: 'Not worth the drive that day: visit a closer market inside Bangkok or go to Chatuchak (weekends).' },
  'Chinatown (Yaowarat) street food walk': { needs: 'Cash in small notes, hand sanitizer, MRT to Wat Mangkon station.', backup: 'Rain: indoor food court in a big mall (e.g. Siam area).' },
  'Thai cooking class': { needs: 'Book online in advance; tell the school about food restrictions.', backup: 'Class full: Thai massage course or a food tour.' },
  'Wat Phra Singh & Wat Chedi Luang': { needs: 'Temple clothes, small cash for entrance and donations.', backup: 'Too hot: visit in the late afternoon, rest at the hotel first.' },
  'Day trip to Doi Inthanon': { needs: 'Book a tour or a driver; national park entrance fee; jacket for the summit; motion-sickness pill for the mountain road.', backup: 'Bad weather or closed road: Doi Suthep and a waterfall closer to the city, or an elephant sanctuary (ethical, no riding).' },
  'Wat Phra That Doi Suthep': { needs: 'Grab or red truck (songthaew) up the mountain; stairs or cable car at the top; temple clothes.', backup: 'Fog with no view: Wat Umong (forest temple) in the city.' },
  'Night market': { needs: 'Cash, a light bag, bargain politely.', backup: 'Closed that day: Night Bazaar is open every evening.' },
  'Phuket Old Town': { needs: 'Grab/taxi from the hotel; sunscreen; it is a walking area.', backup: 'Rain: cafés and small museums inside the Old Town.' },
  'Phang Nga Bay boat tour': { needs: 'Book a licensed tour the day before (hotel pickup); swimwear, dry bag, sunscreen; passport copy sometimes requested.', backup: 'Sea too rough (tours are cancelled in bad weather): Big Buddha and Karon viewpoint, or a spa afternoon.' },
  'Sunset at Promthep Cape': { needs: 'Taxi or scooter (only with an international license); arrive 40 min before sunset.', backup: 'Cloudy: Karon viewpoint or dinner by the beach.' },
  'Ferry to Phi Phi': { needs: 'Ticket booked a day ahead, passport, small cash for the island entry fee charged at the pier.', backup: 'Ferry cancelled: stay one more night in Phuket and take the next boat; shorten Phi Phi to 1 day.' },
  'Hike to the Phi Phi viewpoint': { needs: 'Water, good shoes, small fee at the viewpoint, go before sunset.', backup: 'Too hot or rainy: beach time at Loh Dalum.' },
  'Early boat tour to Maya Bay': { needs: 'Book a longtail or speedboat tour with national park fee; swimwear, reef-safe sunscreen, waterproof phone case.', backup: 'Maya Bay closed (it closes for nature recovery at times): Bamboo Island or Monkey Beach snorkeling tour.' },
  'Ferry to Krabi': { needs: 'Ferry ticket, passport, luggage tag; arrange transfer from the pier to Ao Nang.', backup: 'No direct boat: ferry to Krabi town pier and a taxi to Ao Nang.' },
  'Longtail boat to Railay': { needs: 'Buy the ticket at Ao Nang beach (boats leave when full); wear shoes you can get wet.', backup: 'High waves: spend the day at Ao Nang and Nopparat Thara beach.' },
  'Island-hopping tour': { needs: 'Book the day before, swimwear, cash for the park fee if not included.', backup: 'Cancelled for weather: Tiger Cave Temple or a kayak trip in the mangroves.' },

  // Japan
  'Shinjuku walk and city views': { needs: 'Suica/PASMO card on the phone or physical; free observatory at the Tokyo Metropolitan Government Building (check hours).', backup: 'Jet lag: rest and walk only around the hotel.' },
  'Asakusa, Senso-ji': { needs: 'Metro to Asakusa station; go early for photos; cash for small temple stalls.', backup: 'Rain: Tokyo National Museum in Ueno.' },
  'Akihabara': { needs: 'Passport for tax-free shopping; budget limit for figures and games.', backup: 'Not interested that day: Nakano Broadway (similar, calmer).' },
  'Meiji Jingu shrine and Harajuku': { needs: 'JR to Harajuku station; free shrine; Takeshita Street is very crowded on weekends.', backup: 'Too crowded: Omotesando and Yoyogi Park.' },
  'Shibuya Crossing + sunset view': { needs: 'Buy the observation deck ticket online (sunset times sell out).', backup: 'Sold out or cloudy: free view from a café or the Shibuya Hikarie sky lobby.' },
  'Breakfast at Tsukiji Outer Market': { needs: 'Go before 9:00, cash, eat standing at the stalls.', backup: 'Closed day (some shops close on Sundays/holidays): Ueno Ameyoko market.' },
  'Highway bus to Kawaguchiko': { needs: 'Reserve the bus seat online in advance (it sells out); suitcase in the luggage hold.', backup: 'Sold out: Fuji Excursion limited express train from Shinjuku.' },
  'Chureito Pagoda viewpoint': { needs: 'Local train or bus to Shimoyoshida; about 400 steps; go in the morning for clear Fuji views.', backup: 'Fuji hidden by clouds: Oshino Hakkai ponds or the Kachi Kachi Ropeway later.' },
  'Sunrise Fuji view': { needs: 'Check the weather the night before; stay near the north shore of the lake.', backup: 'Cloudy: sleep more and enjoy the onsen.' },
  'Bus to Mishima, then Shinkansen': { needs: 'Book the bus and a reserved Shinkansen seat (Hikari or Kodama that stops at Mishima); keep 30+ min between them.', backup: 'Bus delayed: take the next Kodama; or go back via Tokyo and take the Shinkansen from there.' },
  'Evening walk in Gion': { needs: 'Respect private streets: no photos of geiko/maiko without permission.', backup: 'Rain: Nishiki Market (covered).' },
  'Fushimi Inari Shrine': { needs: 'JR Nara line to Inari station; free; good shoes; water for the climb.', backup: 'Too crowded: walk only to the Yotsutsuji viewpoint, or go very early next day.' },
  'Kiyomizu-dera': { needs: 'Entrance ticket; bus or taxi; slopes with many steps.', backup: 'Too tired: Yasaka Shrine and Maruyama Park (flat).' },
  'Arashiyama Bamboo Forest': { needs: 'JR Sagano line early (before 8:00); free path; Tenryu-ji has a ticket.', backup: 'Crowded: Okochi Sanso garden or a boat on the Hozu River.' },
  'Kinkaku-ji': { needs: 'Entrance ticket; bus or taxi from Arashiyama.', backup: 'Long queue: Ryoan-ji rock garden nearby.' },
  'Osaka Castle and park': { needs: 'Ticket for the museum inside the castle; JR loop line to Osakajokoen.', backup: 'Rain: Osaka Museum of History next door.' },
  'Dotonbori street food': { needs: 'Cash and an empty stomach; Namba station.', backup: 'Too crowded: Shinsekai district.' },
  'Kuromon Market': { needs: 'Go before lunch; cash; prices are tourist level.', backup: 'Closed or expensive: Osaka department store food halls (depachika).' },

  // South Korea
  'Hongdae street performances': { needs: 'T-money card; metro to Hongik University station.', backup: 'Rain: Hongdae cafés and K-pop shops indoors.' },
  'Gyeongbokgung Palace': { needs: 'Entrance ticket (entry is free when wearing hanbok); metro to Gyeongbokgung station; it is closed one day a week, so check before.', backup: 'Closed that day: Changdeokgung Palace and its Secret Garden tour (book ahead).' },
  'Bukchon Hanok Village': { needs: 'Visit within the allowed tourist hours; keep quiet, residents live there.', backup: 'Restricted hours or crowds: Ikseon-dong hanok alleys.' },
  'N Seoul Tower night view': { needs: 'Namsan cable car or bus; observatory ticket.', backup: 'Bad visibility: Lotte World Tower or a night walk by the Cheonggyecheon stream.' },
  'Gangnam and COEX': { needs: 'Metro line 2 to Samseong; free library.', backup: 'Too busy: Garosu-gil street in Sinsa.' },
  'K-pop shops and a K-pop dance class': { needs: 'Book the dance class online; check official stores and pop-ups that week.', backup: 'Class full: K-Star Road in Cheongdam or HiKR Ground (free K-culture center, check hours).' },
  'KTX high-speed train to Busan': { needs: 'Book the seat on the official Korail site or app; luggage space at the end of each car.', backup: 'Sold out: SRT from Suseo station or the next KTX.' },
  'Gamcheon Culture Village': { needs: 'Bus from Toseong station; map stamp book is optional; hills and steps.', backup: 'Rain: Busan Museum of Contemporary Art or Shinsegae Centum City.' },
  'Haedong Yonggungsa Temple': { needs: 'Bus or taxi from Haeundae; free; go early.', backup: 'Too crowded: Haeundae Blueline Park beach train.' },

  // China
  'Jingshan Park': { needs: 'Small entrance fee; passport may be checked; WeChat/Alipay or cash.', backup: 'Closed or late: walk around the Forbidden City moat.' },
  'Day trip to the Great Wall at Mutianyu': { needs: 'Book a tour, a driver or the official bus; buy the Mutianyu ticket and cable car online with your passport.', backup: 'Bad weather: Summer Palace in Beijing.' },
  'Forbidden City (Palace Museum)': { needs: 'Reserve online with your passport some days before (daily limit); bring the same passport; closed on most Mondays.', backup: 'No tickets left: Temple of Heaven and the hutongs, and try again another day.' },
  'High-speed train to Shanghai': { needs: 'Buy on 12306 (official) or a trusted agency with your passport; arrive 45 min early for security.', backup: 'Sold out: a later G train or a domestic flight.' },
  'The Bund at night': { needs: 'Metro to East Nanjing Road; lights are on in the evening.', backup: 'Rain: river view from a café or the Pudong side.' },
  'Yu Garden': { needs: 'Entrance ticket for the garden; go in the morning; passport may be asked.', backup: 'Crowded: Guyi Garden or the Old Street around Yu Garden only.' },
  'Pudong skyline from an observation deck': { needs: 'Ticket for Shanghai Tower or Oriental Pearl; passport for some ticket purchases.', backup: 'Fog: see the skyline from the Bund instead.' },
  'Flight to Chongqing': { needs: 'Book a domestic flight; passport at check-in; 20 kg luggage rules vary by airline.', backup: 'Flight problem: overnight or day high-speed train (9–13h).' },
  'Hongyadong lit up at night': { needs: 'Metro to Xiaoshizi; go after dark; very crowded on holidays.', backup: 'Too crowded: view from Qiansimen Bridge.' },
  'Liziba Station': { needs: 'Metro Line 2 to Liziba; free viewing platform below the station.', backup: 'Crowded: ride Line 2 across the city for great views.' },
  'Yangtze River Cableway': { needs: 'Ticket at the station; long queues in the evening, go early.', backup: 'Closed or long queue: ferry across the river.' },
  'Chongqing hot pot': { needs: 'Ask for "wei la" (a little spicy) or a split pot; translation app.', backup: 'Too spicy: Sichuan noodles or dumplings.' },
  'High-speed train to Zhangjiajie': { needs: 'Train ticket with passport; station is Zhangjiajie West.', backup: 'Sold out: a later train or a domestic flight.' },
  "Tianmen Mountain cableway and Heaven's Gate": { needs: 'Buy the ticket online with passport (choose the cableway route); arrive early; 999 steps to the gate (escalators exist).', backup: 'Fog or closed: move to Day 43 afternoon.' },
  'Zhangjiajie National Forest Park': { needs: 'Multi-day park ticket with passport (keep it for every entry); the Bailong Elevator ticket is separate; bring snacks and rain jacket.', backup: 'Heavy rain: Golden Whip Stream walk (in the valley, safer in bad weather).' },
  'Tianzi Mountain': { needs: 'Same park ticket; cable car ticket is separate; layers of clothes.', backup: 'No view in fog: Ten-Mile Gallery mini train.' },
  'Zhangjiajie Grand Canyon Glass Bridge': { needs: 'Book online with passport (daily limit); shoe covers given at the bridge; no big bags.', backup: 'Closed for weather: Baofeng Lake boat ride.' },
  'Short high-speed train to Furongzhen': { needs: 'Train ticket with passport; taxi or bus from Furongzhen station to the old town (about 6 km).', backup: 'Sold out: hire a car from Zhangjiajie.' },
  'The waterfall through the town': { needs: 'Entrance ticket to the scenic area; slippery stone steps.', backup: 'Too crowded: viewpoint across the river.' },
  'Train to Changsha': { needs: 'Train ticket with passport; plan at least 3h between arrival and the international flight.', backup: 'Delay: fly from Zhangjiajie to Shanghai and connect there (book a flexible ticket).' },
  // Extra sights (added)
  'Night Bazaar': { needs: 'Cash in small notes; walk or Grab from the Old City.', backup: 'Too crowded: a smaller weekend walking street market.' },
  'Twin royal pagodas': { needs: 'Part of the Doi Inthanon trip; separate entry fee at the pagodas; jacket.', backup: 'Fog: skip the pagodas and stay longer at the waterfalls.' },
  'Snorkeling stops around Phi Phi Leh': { needs: 'Included in most Maya Bay tours; mask can be rented on the boat; reef-safe sunscreen.', backup: 'Rough sea: snorkel from the beach at Long Beach.' },
  'Phra Nang Cave Beach': { needs: 'Walk from Railay East (about 15 min); water and sunscreen.', backup: 'Too crowded: Railay West beach or the viewpoint trail (only when dry).' },
  'Ueno Park and museums': { needs: 'JR or metro to Ueno; museum tickets at the entrance; most museums close one day a week.', backup: 'Museum closed: Ameyoko market next to the park.' },
  'Lake Kawaguchi north shore walk': { needs: 'Retro bus around the lake (day pass); check the Fuji forecast the night before.', backup: 'Fuji hidden by clouds: Oishi Park flowers or the ropeway, and try again at sunrise.' },
  'Shinsekai retro district': { needs: 'Metro to Ebisucho or Dobutsuen-mae; cash for kushikatsu stalls.', backup: 'Rain: Kuromon Market (covered).' },
  'Dotonbori night photos': { needs: 'Metro to Namba; charge the phone; keep the bag in front in crowds.', backup: 'Too tired: Namba Parks rooftop garden nearby.' },
  'Insadong traditional street': { needs: 'Metro to Anguk; cash for small shops and tea houses.', backup: 'Closed shops (Monday mornings): Ssamziegil courtyard or Bukchon walk.' },
  'Haeundae Beach': { needs: 'Metro line 2 to Haeundae; sunscreen and a towel.', backup: 'Cold or windy: Blueline Park sky capsule along the coast (book ahead).' },
  'Gwangalli Bridge lights': { needs: 'Metro to Gwangan; go after sunset.', backup: 'Rain: see the bridge from a café by the beach.' },
  'Hutongs and traditional architecture': { needs: 'Walk or rent a bike near Nanluoguxiang; passport for some sites.', backup: 'Too hot: rickshaw tour with an agreed price.' },
  'Temple of Heaven park': { needs: 'Book the ticket online with passport (all-inclusive ticket for the halls); metro to Tiantan East Gate.', backup: 'Sold out: Jingshan Park for the view over the Forbidden City.' },
  'Nanjing Road': { needs: 'Metro to East Nanjing Road; walk to the Bund in the evening.', backup: 'Too crowded: walk along the Suzhou Creek.' },
  'Former French Concession walk': { needs: 'Metro to South Shaanxi Road; comfortable shoes.', backup: 'Rain: Wukang Mansion area cafés, or Tianzifang covered alleys.' },
  'Shanghai Museum': { needs: 'Free ticket booked online with passport (often required); closed on some Mondays.', backup: 'No ticket available: Shanghai Urban Planning Exhibition Center.' },
  'Huangpu River night cruise': { needs: 'Buy at the Bund piers or online; passport; go after 19:00.', backup: 'Cancelled: the ferry from the Bund to Lujiazui for the same view.' },
  'Eling Park viewpoint': { needs: 'Metro to Eling; stairs up the hill.', backup: 'Fog (common in Chongqing): visit Liziba station instead.' },
  'Ciqikou Ancient Town': { needs: 'Metro line 1 to Ciqikou; go early to avoid crowds.', backup: 'Too crowded: Shibati old street in the city centre.' },
  'Ten-Mile Gallery': { needs: 'Inside the park (same ticket); the mini train is a separate ticket.', backup: 'Long queue for the train: walk the flat path.' },
  'Sandstone pillars': { needs: 'Same park ticket; Bailong Elevator or eco-bus to Yuanjiajie; rain jacket.', backup: 'Thick fog: come back early the next morning.' },
  'Historic stilt houses': { needs: 'Comfortable shoes; the stone streets are steep and slippery.', backup: 'Rain: the riverside viewpoint and local museums.' },
};

export function guideFor(title: string): ActivityGuide | undefined {
  const key = Object.keys(ACTIVITY_GUIDE).find((k) => title.startsWith(k));
  return key ? ACTIVITY_GUIDE[key] : undefined;
}
