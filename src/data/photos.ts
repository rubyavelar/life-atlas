/**
 * Photo credits. All images are hosted on Wikimedia Commons, which only
 * accepts freely licensed or public-domain media. Images are loaded at
 * runtime via Special:FilePath with a width parameter so Wikimedia serves a
 * resized thumbnail (fast loading, no copies stored in this repo).
 *
 * `license` is filled where we could read it; otherwise it says
 * "Free license — confirm on file page" (the page could not be fetched from
 * the build environment). See docs/13-photo-credits.md.
 */
export interface Photo {
  id: string;
  attraction: string;
  location: string;
  file: string;
  author: string;
  license: string;
  licenseVerified: boolean;
}

export const PHOTOS: Photo[] = [
  { id: 'cover', attraction: 'Mount Fuji above Lake Kawaguchi', location: 'Kawaguchiko, Japan', file: 'Fuji_Kawaguchi_465.JPG', author: 'Marion & Christoph Aistleitner', license: 'Free license: confirm on file page', licenseVerified: false },
  { id: 'watarun', attraction: 'Wat Arun at night', location: 'Bangkok, Thailand', file: 'Wat_arun_at_night_in_Bangkok,_Thailand.jpg', author: 'Preecha.MJ', license: 'Free license: confirm on file page', licenseVerified: false },
  { id: 'doiinthanon', attraction: 'Twin Pagodas of Doi Inthanon', location: 'Chiang Mai Province, Thailand', file: 'Twin_Pagodas_of_Doi_Inthanon.JPG', author: 'ElliotJW', license: 'Free license: confirm on file page', licenseVerified: false },
  { id: 'mayabay', attraction: 'Maya Bay, Phi Phi Leh', location: 'Krabi Province, Thailand', file: 'A_View_from_Maya_Bay,_Phi_Phi_Le.jpg', author: 'Puripant', license: 'CC BY-SA 4.0', licenseVerified: true },
  { id: 'shibuya', attraction: 'Shibuya Crossing at night', location: 'Tokyo, Japan', file: '2025_Shibuya_Crossing_at_night.jpg', author: 'Kakidai', license: 'Free license: confirm on file page', licenseVerified: false },
  { id: 'fuji', attraction: 'Mount Fuji from Lake Kawaguchi', location: 'Kawaguchiko, Japan', file: 'Fuji_Kawaguchi_357.JPG', author: 'Marion & Christoph Aistleitner', license: 'Free license: confirm on file page', licenseVerified: false },
  { id: 'fushimi', attraction: 'Torii gates, Fushimi Inari-taisha', location: 'Kyoto, Japan', file: 'Torii,_Fushimi_Inari-Taisha.jpg', author: 'Marco Almbauer', license: 'Free license: confirm on file page', licenseVerified: false },
  { id: 'gyeongbokgung', attraction: 'Geunjeongjeon, Gyeongbokgung Palace', location: 'Seoul, South Korea', file: 'Geunjeongjeon_Seoul.jpg', author: 'kallerna', license: 'Free license: confirm on file page', licenseVerified: false },
  { id: 'gamcheon', attraction: 'Gamcheon Culture Village', location: 'Busan, South Korea', file: 'Gamcheon_Culture_Village.jpg', author: 'Bernard Gagnon', license: 'Free license: confirm on file page', licenseVerified: false },
  { id: 'greatwall', attraction: 'The Great Wall at Mutianyu', location: 'Beijing, China', file: 'The_Mutianyu_section_of_the_Great_Wall_of_China.jpg', author: 'Lloyd Tudor', license: 'Free license: confirm on file page', licenseVerified: false },
  { id: 'bund', attraction: 'The Bund at night', location: 'Shanghai, China', file: 'Shanghai_-_Bund_at_Night.jpg', author: 'Urashimataro', license: 'Free license: confirm on file page', licenseVerified: false },
  { id: 'hongyadong', attraction: 'Hongya Cave (Hongyadong) at night', location: 'Chongqing, China', file: '202308_Hongya_Cave_at_night_from_Qiansimen_Bridge.jpg', author: 'Jonashtand', license: 'Free license: confirm on file page', licenseVerified: false },
  { id: 'zhangjiajie', attraction: 'Zhangjiajie National Forest Park (Yuanjiajie pillars)', location: 'Hunan, China', file: 'ZhangjiajieNP1.jpg', author: 'severin.stalder', license: 'Free license: confirm on file page', licenseVerified: false },
  { id: 'furong', attraction: 'Waterfall of Furong Ancient Town', location: 'Yongshun, Hunan, China', file: '1_furong_panorama_2012.jpg', author: 'See file page', license: 'Free license: confirm on file page', licenseVerified: false },
  { id: 'tianzi', attraction: 'Tianzi Mountain pillars, Wulingyuan', location: 'Zhangjiajie, Hunan, China', file: '1_tianzishan_wulingyuan_zhangjiajie_2012.jpg', author: 'Chensiyuan', license: 'Free license: confirm on file page', licenseVerified: false },
  { id: 'huangshizhai', attraction: 'Huangshizhai panorama, Wulingyuan', location: 'Zhangjiajie, Hunan, China', file: '1_zhangjiajie_huangshizhai_wulingyuan_panorama_2012.jpg', author: 'Chensiyuan', license: 'Free license: confirm on file page', licenseVerified: false },
  { id: 'tianmen-lift', attraction: 'View from the Tianmen Mountain cable car', location: 'Tianmen Mountain, Zhangjiajie, China', file: 'C39-110.jpg', author: 'See file page', license: 'Free license: confirm on file page', licenseVerified: false },
  { id: 'tianmen-road', attraction: 'Heaven-Linking Avenue seen from the Tianmen cable car', location: 'Tianmen Mountain, Zhangjiajie, China', file: 'Tianmen_Mountain_38183-Zhangjiajie_(48757755237).jpg', author: 'See file page (Flickr upload)', license: 'Free license: confirm on file page', licenseVerified: false },
  { id: 'tianmen-arch', attraction: "Heaven's Gate and the 999-step stairway", location: 'Tianmen Mountain, Zhangjiajie, China', file: 'Tianmen_Mountain_38303-Zhangjiajie_(48757565201).jpg', author: 'See file page (Flickr upload)', license: 'Free license: confirm on file page', licenseVerified: false },
  { id: 'glassbridge', attraction: 'Zhangjiajie Grand Canyon Glass Bridge', location: 'Zhangjiajie, Hunan, China', file: 'ZhangjiajieGlassByHighestBridges.jpg', author: 'HighestBridges', license: 'CC BY-SA 4.0 (confirm on file page)', licenseVerified: false },
];

export const photoById = (id?: string) => PHOTOS.find((p) => p.id === id);

export function photoUrl(photo: Photo, width = 1600): string {
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(photo.file)}?width=${width}`;
}

export function photoPage(photo: Photo): string {
  return `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(photo.file)}`;
}
