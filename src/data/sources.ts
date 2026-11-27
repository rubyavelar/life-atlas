import type { Source } from '../types';
import { RATE_SOURCES } from './rates';

/**
 * Every factual claim in the demo trip (durations, fares, entry rules) points
 * to one of these sources. All were consulted on 2026-11-27. Schedules and
 * prices change — re-check before booking.
 */
const A = '2026-11-27';

export const SOURCES: Source[] = [
  // Entry requirements
  { id: 'visa-th', title: 'Rio Times: Brazil keeps 90-day visa exemption for Thailand; digital arrival card mandatory', url: 'https://www.riotimesonline.com/thailand-visa-exemption-latin-america-2026/', accessed: A },
  { id: 'tdac', title: 'Royal Thai Embassy Helsinki: TDAC must be submitted within 3 days before arrival', url: 'https://helsinki.thaiembassy.org/en/publicservice/updated-tourist-visa-exemption-scheme-30-days-effective-15-september-2', accessed: A },
  { id: 'yf-th', title: 'Melhores Destinos: Documentos para a Tailândia (passaporte, TDAC, CIVP)', url: 'https://guia.melhoresdestinos.com.br/documentos-tailandia.html', accessed: A },
  { id: 'visa-jp', title: 'JETRO: Japan–Brazil short-stay visa waiver extended to 29 Sep 2029', url: 'https://www.jetro.go.jp/biznews/2026/08/72156cc956e6f82f.html', accessed: A },
  { id: 'visa-kr', title: 'visa-requirements.io: Brazilian citizens need a K-ETA (KRW 10,000) for South Korea', url: 'https://www.visa-requirements.io/visa-requirements/south-korea/from/brazilian-passport-holders/', accessed: A },
  { id: 'keta-ext', title: 'MOFA Korea: K-ETA temporary exemption (selected countries) until 31 Dec 2026', url: 'https://overseas.mofa.go.kr/us-en/brd/m_4500/view.do?seq=761106', accessed: A },
  { id: 'visa-cn', title: 'Bernama: China visa exemption for Brazilian ordinary passports (≤30 days) valid until 31 Dec 2026', url: 'https://bernama.com/en/news.php?id=2554382', accessed: A },

  { id: 'vjw', title: 'Digital Agency (Japan): Visit Japan Web: free online immigration and customs declaration', url: 'https://www.vjw.digital.go.jp/', accessed: A },
  { id: 'keta-official', title: 'K-ETA official website (Ministry of Justice, Korea)', url: 'https://www.k-eta.go.kr/', accessed: A },
  { id: 'kr-arrival', title: 'MOFA Korea: K-ETA holders do not need to submit an arrival card', url: 'https://mofa.go.kr/be-en/brd/m_7440/view.do?seq=748985', accessed: A },
  { id: 'cn-arrival', title: 'Beijing Foreign Affairs Office / NIA: online Arrival Card for foreigners since 20 Nov 2025 (official site s.nia.gov.cn)', url: 'https://wb.beijing.gov.cn/en/express/202511/t20251124_4301521.html', accessed: A },
  { id: 'cn-arrival-fraud', title: 'NIA: beware of fraudulent paid websites for arrival card filling (the official service is free)', url: 'https://en.nia.gov.cn/n147418/n147463/c191530/content.html', accessed: A },
  { id: 'br-edbv', title: 'gov.br: e-DBV (Declaração Eletrônica de Bens do Viajante): bens acima da cota e dinheiro acima de US$ 10.000', url: 'https://www.gov.br/pt-br/servicos/declarar-bens-para-viagem-internacional-dbv', accessed: A },
  { id: 'br-quota', title: 'Receita Federal: cartilha: cota de US$ 1.000 (via aérea) e dinheiro acima de US$ 10.000', url: 'https://www.gov.br/receitafederal/pt-br/assuntos/aduana-e-comercio-exterior/viagens-internacionais/guia-do-viajante/entrada-no-brasil/cartilha-regras-para-declaracao-30052023.pdf', accessed: A },
  { id: 'cdc-th', title: 'CDC Yellow Book 2026: Thailand: routine vaccines; hepatitis A, hepatitis B and typhoid strongly recommended; JE depending on risk', url: 'https://www.cdc.gov/yellow-book/hcp/asia/thailand.html', accessed: A },
  { id: 'flights-gru-bkk', title: 'KAYAK: São Paulo (GRU) → Bangkok: average round trip ≈ R$ 7.474; typical November R$ 6.331–7.975', url: 'https://www.kayak.com.br/voos/Sao-Paulo-Guarulhos-GRU/Bangkok-Suvarnabhumi-e-outros-aeroportos-BKK', accessed: A },
  { id: 'insurance-asia', title: 'Seguros Promo: seguro viagem Ásia: preço médio diário R$ 12–24 (plano com US$ 30.000 de despesa médica)', url: 'https://www.segurospromo.com.br/seguro-viagem/asia/', accessed: A },
  { id: 'insurance-asia-2', title: 'Real Seguro Viagem: média por dia, destino Mundo (Ásia) ≈ R$ 12,32', url: 'https://www.seguroviagem.srv.br/produtos/asia/33b19d4df41604408743/', accessed: A },

  // Thailand transport
  { id: 'bkk-cnx', title: 'KhaosanRoad.com: Bangkok to Chiang Mai: flight 1h10–1h25; night train 10h30–13h', url: 'https://www.khaosanroad.com/articles/bangkok-to-chiang-mai-the-best-ways-to-travel-2026-05-15', accessed: A },
  { id: 'cnx-bkk-price', title: 'Visit Thailand Today: Chiang Mai ↔ Bangkok flights US$30–75', url: 'https://www.visitthailandtoday.com/guides/chiang-mai-to-bangkok', accessed: A },
  { id: 'cnx-hkt', title: 'FlightConnections: Chiang Mai to Phuket nonstop ≈ 2h05', url: 'https://www.flightconnections.com/flights-from-cnx-to-hkt', accessed: A },
  { id: 'cnx-hkt-price', title: 'Omio: Chiang Mai to Phuket flights, cheapest about US$52–71', url: 'https://omio.com/flights/chiang-mai/phuket-87bqn', accessed: A },
  { id: 'ppi-kbv', title: 'Phuket Ferry: Koh Phi Phi to Krabi: crossing 1h–3h30, from 480 THB', url: 'https://phuketferry.com/koh-phi-phi-to-krabi', accessed: A },
  { id: 'aonang-ppi', title: 'Phuket Ferry: Ao Nang ↔ Phi Phi: crossing 50m–2h, from 615 THB', url: 'https://phuketferry.com/ao-nang-to-koh-phi-phi-ferry', accessed: A },
  { id: 'kbv-tyo', title: 'Rome2Rio: Krabi to Tokyo flights via Bangkok (avg. ~9h16 incl. connection)', url: 'https://www.rome2rio.com/s/Krabi/Tokyo', accessed: A },
  { id: 'kbv-tyo-price', title: 'Booking.com: Krabi to Tokyo: average round-trip ≈ US$750', url: 'https://www.booking.com/flights/route/city-to-city/th-krabi-to-jp-tokyo.html', accessed: A },

  // Japan transport
  { id: 'shinjuku-kwg', title: 'Japan Travel Kit: Shinjuku → Kawaguchiko highway bus ≈ 1h45, ¥2,200', url: 'https://www.japan-travel-kit.com/guides/attractions/kawaguchiko-day-trip-from-tokyo', accessed: A },
  { id: 'kwg-mishima', title: 'MATCHA: Kawaguchiko ↔ Mishima express bus ≈ 1h30, ¥2,500', url: 'https://matcha-jp.com/en/24809', accessed: A },
  { id: 'mishima-kyoto', title: 'Ekitan: Mishima → Kyoto Tokaido Shinkansen (Hikari/Kodama), reserved ¥11,310, ≈1h51', url: 'https://ekitan.com/en/article/mishima-to-kyoto-shinkansen', accessed: A },
  { id: 'kwg-kyoto-route', title: 'Japan Uncharted: Kyoto ↔ Kawaguchiko via Mishima ≈ 4 hours', url: 'https://japanuncharted.com/yamanashi/route/kyoto-to-mount-fuji-train', accessed: A },

  // Korea transport
  { id: 'ktx', title: 'Asia Economy: KTX Seoul–Busan fare 59,800 won', url: 'https://www.asiae.co.kr/en/article/2025102112570543076', accessed: A },
  { id: 'ktx-time', title: 'Trip.com: Seoul to Busan KTX average 2h18m', url: 'https://www.trip.com/t/0BT4ZOiIDW2', accessed: A },

  // China transport
  { id: 'pek-sha', title: 'China for Travelers: Beijing → Shanghai high-speed rail, fastest 4h18', url: 'https://chinafortravelers.com/tools/rail-map/beijing-to-shanghai/', accessed: A },
  { id: 'pek-sha-price', title: 'Travel China Guide: Beijing–Shanghai G trains, 2nd class CNY 553–673', url: 'https://www.travelchinaguide.com/china-trains/beijing-shanghai-highspeed.htm', accessed: A },
  { id: 'sha-ckg-train', title: 'Klook: Shanghai → Chongqing trains: fastest 8h59, most 12h+', url: 'https://www.klook.com/en-AU/china-high-speed-rail/59-shanghai/187-chongqing', accessed: A },
  { id: 'sha-ckg-flight', title: 'Trip.com: Shanghai → Chongqing: flights avg. journey 4h35 vs trains 13h01', url: 'https://ca.trip.com/transport/city/sha-ckg/', accessed: A },
  { id: 'ckg-zjj', title: 'China for Travelers: Chongqing East → Zhangjiajie West ≈ 2h02, 2nd class ¥191–261', url: 'https://chinafortravelers.com/guides/chongqing-to-zhangjiajie/', accessed: A },
  { id: 'zjj-furong', title: 'China Xian Tour: Zhangjiajie West → Furongzhen ≈ 23–30 min, ~¥30–40', url: 'https://www.chinaxiantour.com/zhangjiajie-travel-guide/plan-zhangjiajie-furong-trip', accessed: A },
  { id: 'changsha-furong', title: 'Rome2Rio: Changsha ↔ Furongzhen by train via Zhangjiajie West ≈ 3h30, ¥187–203', url: 'https://www.rome2rio.com/s/Changsha/Furongzhen', accessed: A },

  // Daily budgets
  { id: 'cost-th-cn', title: 'Trip.com: China vs Thailand travel cost 2026: mid-range US$50–80/day (TH), US$70–120/day (CN)', url: 'https://www.trip.com/guide/info/china-vs-thailand-travel-cost.html', accessed: A },
  { id: 'cost-east-asia', title: 'Travel Budget: East Asia mid-range US$126–141/day average; Tokyo US$176/day', url: 'https://travel-budget-bx6.pages.dev/region/east-asia', accessed: A },
  { id: 'cost-kr', title: 'Autopilot: Daily travel budget by country: South Korea US$55–75/day', url: 'https://withautopilot.com/blog/daily-travel-budget-by-country', accessed: A },
  { id: 'cost-kr-2', title: 'Hostelz: South Korea backpacker budget ≈ US$91/day', url: 'https://www.hostelz.com/en/backpacker-budget/Central---East-Asia', accessed: A },

  ...RATE_SOURCES,
];

export const sourceById = (id: string): Source | undefined => SOURCES.find((s) => s.id === id);
