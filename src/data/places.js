import { asset } from '../lib/base';
// Places to visit around IISER Bhopal.
//
// Places, approximate road distances and driving times from IISER Bhopal, and
// the "more information" links are taken from the ACES 2026 sightseeing page
// (https://conf.iiserb.ac.in/ACES2026/sightseeing.html). Distances and times
// are approximate and depend on route and traffic.
//
// Photos are from Wikimedia Commons, resized to 1200 px wide (plus a 640 px
// `-sm` copy for thumbnails). Each `photo` entry records the Commons file page,
// author and licence for the credit line.
//
// `tagline`, `blurb` and `badge` are written from the pages listed in each
// place's `sources` (Wikipedia, UNESCO World Heritage Centre, MP Tourism).

const directions = (destination) =>
  `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent('IISER Bhopal, Bhauri, Bhopal, Madhya Pradesh')}` +
  `&destination=${encodeURIComponent(destination)}&travelmode=driving`;

const BY_SA_3 = { license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' };
const BY_SA_4 = { license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };
const BY_SA_2 = { license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/' };
const BY_3 = { license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0/' };
const BY_4 = { license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' };
const CC0 = { license: 'CC0 1.0 (public domain dedication)', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/' };

const commons = (file) => `https://commons.wikimedia.org/wiki/File:${file}`;
const WP = (page) => `https://en.wikipedia.org/wiki/${page}`;
const UNESCO_SANCHI = 'https://whc.unesco.org/en/list/524/';
const UNESCO_BHIMBETKA = 'https://whc.unesco.org/en/list/925/';

// Small (640 px) version of an image path: '/x/y.jpg' -> '/x/y-sm.jpg'.
const sm = (src) => src.replace(/\.jpg$/, '-sm.jpg');

export const placeGroups = [
  {
    id: 'in-bhopal',
    title: 'In Bhopal',
    intro: 'Places in the city, about 10 to 22 km from the campus (25 to 40 minutes by road).',
  },
  {
    id: 'day-trips',
    title: 'Day trips from Bhopal',
    intro: 'Sites about 28 to 65 km from the campus (45 minutes to 1 hour 30 minutes by road).',
  },
  {
    id: 'further-afield',
    title: 'Further afield',
    intro: 'Destinations about 190 to 250 km from the campus (3 hours 45 minutes to 5 hours by road).',
  },
];

export const places = [
  // ---- In Bhopal ----
  {
    slug: 'upper-lake',
    group: 'in-bhopal',
    name: 'Upper Lake',
    location: 'Bhopal',
    distance: 'approx. 10 km',
    time: 'about 25 min',
    info: 'https://www.mptourism.com/destination-bhopal.php',
    directions: directions('Upper Lake, Bhopal, Madhya Pradesh'),
    imageAlt: 'A sailing dinghy on the Upper Lake (Bhojtal), Bhopal, with Manuabhan Tekri hill in the background',
    photo: { file: 'https://commons.wikimedia.org/wiki/File:Bhojtal_with_Manuabhan_tekri_in_the_background.jpg', author: 'Vedantraj', ...BY_SA_4 },
    tagline: 'The great lake at the heart of Bhopal',
    badge: 'Ramsar wetland',
    blurb:
      'Bhojtal, long known as the Upper Lake or Bada Talab, is said to have been built by the Paramara king Raja Bhoj in the 11th century, and it still supplies drinking water to about 40% of the city. Together with the Lower Lake it forms the Bhoj Wetland, a Ramsar site. A statue of Raja Bhoj stands on a pillar at one corner of the lake, and the Boat Club on its eastern shore offers kayaking, canoeing and other water sports.',
    sources: [WP('Upper_Lake_(Bhopal)')],
    gallery: [
      {
        src: '/assets/img/places/upper-lake-2.jpg',
        alt: 'Sunset over the Upper Lake, Bhopal',
        photo: { file: commons('View_of_Sunset_from_Upper_lake,_Bhopal,_India.jpg'), author: 'Kuldeep ra1', ...BY_SA_4 },
      },
      {
        src: '/assets/img/places/upper-lake-3.jpg',
        alt: 'The Upper Lake and the road along it lit up on an evening celebration, Bhopal',
        photo: { file: commons('Lovely_evening_Bhopal.JPG'), author: 'Deepak sankat', ...BY_SA_4 },
      },
    ],
  },
  {
    slug: 'van-vihar',
    group: 'in-bhopal',
    name: 'Van Vihar National Park',
    location: 'Bhopal',
    distance: 'approx. 12 km',
    time: 'about 25 min',
    info: 'https://www.mptourism.com/destination-bhopal.php',
    directions: directions('Van Vihar National Park, Bhopal, Madhya Pradesh'),
    imageAlt: 'A blackbuck in Van Vihar National Park, Bhopal',
    photo: { file: 'https://commons.wikimedia.org/wiki/File:Blackbuck_in_Van_Vihar_National_Park_Bhopal_(2).jpg', author: 'Suyash Dwivedi', ...BY_SA_4 },
    tagline: 'Wildlife in near-natural habitats by the lake',
    badge: 'National Park',
    blurb:
      'Van Vihar keeps its animals in near-natural habitats: most are orphaned animals brought from elsewhere in Madhya Pradesh or exchanged with other zoos, and none is deliberately captured from the forest. Visitors can see chital, sambar, blackbuck and nilgai, and about 200 species of birds have been recorded in the park. Note that Van Vihar is closed on Fridays.',
    sources: [WP('Van_Vihar_National_Park')],
    gallery: [
      {
        src: '/assets/img/places/van-vihar-2.jpg',
        alt: 'A peacock perched on a bare tree branch at Van Vihar, Bhopal',
        photo: { file: commons('Majestic_-Van_Vihar,_Bhopal.jpg'), author: 'Arpitargal1996', ...BY_4 },
      },
      {
        src: '/assets/img/places/van-vihar-3.jpg',
        alt: 'A sambar stag drinking from a pond, with ducks behind, at Van Vihar National Park',
        photo: { file: commons('Sambar_pk.jpg'), author: 'PurvyK', ...BY_SA_4 },
      },
    ],
  },
  {
    slug: 'tribal-museum',
    group: 'in-bhopal',
    name: 'Madhya Pradesh Tribal Museum',
    location: 'Bhopal',
    distance: 'approx. 20 km',
    time: 'about 35 min',
    info: 'https://www.mptourism.com/tribal-museum.html',
    directions: directions('Madhya Pradesh Tribal Museum, Bhopal'),
    imageAlt: 'A painted house exhibit inside the Madhya Pradesh Tribal Museum, Bhopal',
    photo: { file: 'https://commons.wikimedia.org/wiki/File:Tribal_Museum_Bhopal_1.jpg', author: 'NAZAARAEY', ...BY_SA_4 },
    tagline: 'The tribal worlds of Madhya Pradesh under one roof',
    blurb:
      'Inaugurated on 6 June 2013, the Tribal Museum in the Shymala Hills celebrates the ways of life of the seven major tribes of Madhya Pradesh: the Gond, Bhil, Baiga, Korku, Bharia, Sahariya and Kol. Its six colourful galleries, in a building designed by the architect Revathi Kamath, recreate tribal homes, weddings and festivals, traditional games and Devlok, a world of myths and beliefs about nature and worship.',
    sources: [WP('Tribal_Museum_Bhopal'), 'https://www.mptourism.com/tribal-museum.html'],
    gallery: [
      {
        src: '/assets/img/places/tribal-museum-2.jpg',
        alt: 'A brightly lit installation of tribal art inside the Tribal Museum, Bhopal',
        photo: { file: commons('Tribal_Museum_Bhopal_3.jpg'), author: 'NAZAARAEY', ...BY_SA_4 },
      },
      {
        src: '/assets/img/places/tribal-museum-3.jpg',
        alt: 'A painted wall and a wooden cart in the Tribal Museum, Bhopal',
        photo: { file: commons('Tribal_Museum20.jpg'), author: 'Rohixtx', ...BY_SA_4 },
      },
    ],
  },
  {
    slug: 'manav-sangrahalaya',
    group: 'in-bhopal',
    name: 'Indira Gandhi Rashtriya Manav Sangrahalaya',
    location: 'Bhopal',
    distance: 'approx. 22 km',
    time: 'about 40 min',
    info: 'https://www.mptourism.com/indira-gandhi-rashtriya-manav-sangrahalaya.html',
    directions: directions('Indira Gandhi Rashtriya Manav Sangrahalaya, Bhopal'),
    imageAlt: 'Veethi Sankul building at the Indira Gandhi Rashtriya Manav Sangrahalaya, Bhopal',
    photo: { file: 'https://commons.wikimedia.org/wiki/File:Veethi_Sankul_at_Indira_Gandhi_Rashtriya_Manav_Sangrahalaya.jpg', author: 'Mujeebcpy', ...BY_SA_4 },
    tagline: 'A 200-acre open-air museum of humankind',
    blurb:
      "Spread over about 200 acres of the Shymala Hills beside the Upper Lake, the Museum of Mankind is an anthropological museum of India's peoples and cultures. Its open-air exhibitions include a Tribal Habitat, Coastal, Desert and Himalayan villages, a Rock Art Heritage area and a Mythological Trail, alongside indoor galleries such as Veethi Sankul.",
    sources: [WP('Indira_Gandhi_Rashtriya_Manav_Sangrahalaya')],
    gallery: [
      {
        src: '/assets/img/places/manav-sangrahalaya-2.jpg',
        alt: 'Rows of terracotta horse figures at the Manav Sangrahalaya, Bhopal',
        photo: { file: commons('Museum_of_Mankind,_Bhopal,_Madhya_Pradesh.jpg'), author: 'J P Dutt', ...BY_SA_4 },
      },
      {
        src: '/assets/img/places/manav-sangrahalaya-3.jpg',
        alt: 'A traditional raised house with a thatched roof in the open-air exhibition, Manav Sangrahalaya',
        photo: { file: commons('Tree_house_From_Bhpal_indiragandhi_Museum.jpg'), author: 'Mujeebcpy', ...BY_SA_4 },
      },
    ],
  },

  // ---- Day trips ----
  {
    slug: 'bhojpur',
    group: 'day-trips',
    name: 'Bhojpur',
    location: 'Bhojeshwar Temple, Bhojpur',
    distance: 'approx. 28 km',
    time: 'about 45 min',
    info: 'https://www.mptourism.com/destination-bhopal.php',
    directions: directions('Bhojeshwar Temple, Bhojpur, Madhya Pradesh'),
    imageAlt: 'The Bhojeshwar (Shiva) Temple at Bhojpur',
    photo: { file: 'https://commons.wikimedia.org/wiki/File:Shiva_Temple,_Bhojpur_01.jpg', author: 'Bernard Gagnon', ...BY_SA_3 },
    tagline: 'An unfinished 11th-century temple and its giant lingam',
    badge: 'Monument of National Importance',
    blurb:
      'The Bhojeshwar Temple is believed to have been built by the Paramara king Bhoja in the 11th century, and its construction stopped abruptly for reasons that are not known. Inside stands a lingam 7.5 feet (2.3 m) high on a massive platform, while architectural plans for the finished temple are engraved on the rocks of the surrounding quarries. The temple is protected by the Archaeological Survey of India.',
    sources: [WP('Bhojeshwar_Temple')],
    gallery: [
      {
        src: '/assets/img/places/bhojpur-2.jpg',
        alt: 'The massive stone lingam inside the Bhojeshwar Temple, Bhojpur',
        photo: { file: commons('Lingam_of_Bhojpur_temple,_Raisen_district,_MP,_India.jpg'), author: 'Yann Forget / Wikimedia Commons', ...BY_SA_4 },
      },
      {
        src: '/assets/img/places/bhojpur-3.jpg',
        alt: 'The Bhojeshwar Temple rising above trees and rocks at Bhojpur',
        photo: { file: commons('Temple_of_Bhojpur,_MP.jpg'), author: 'Yann Forget / Wikimedia Commons', ...BY_SA_4 },
      },
    ],
  },
  {
    slug: 'sanchi-stupa',
    group: 'day-trips',
    name: 'Sanchi Stupa',
    location: 'Sanchi',
    distance: 'approx. 60 km',
    time: 'about 1 hr 20 min',
    info: 'https://www.mptourism.com/destination-sanchi.php',
    directions: directions('Sanchi Stupa, Madhya Pradesh'),
    imageAlt: 'The Great Stupa (Stupa 1) at Sanchi with its west gateway',
    photo: { file: 'https://commons.wikimedia.org/wiki/File:Stupa_1,_Sanchi_02.jpg', author: 'Bernard Gagnon', ...BY_SA_3 },
    tagline: 'One of the oldest stone structures in India',
    badge: 'UNESCO World Heritage Site',
    blurb:
      'The Great Stupa at Sanchi was commissioned by the emperor Ashoka in the 3rd century BCE, and four elaborately carved gateways (toranas) were added around it in the 1st century BCE. UNESCO describes Sanchi as the oldest Buddhist sanctuary in existence; it was a major Buddhist centre in India until the 12th century CE and was inscribed as a World Heritage Site in 1989.',
    sources: [WP('Sanchi'), UNESCO_SANCHI],
    gallery: [
      {
        src: '/assets/img/places/sanchi-stupa-2.jpg',
        alt: 'Carved panels and elephant figures on the North Gateway (torana) of the Great Stupa, Sanchi',
        photo: { file: commons('North_Torana,_Sanchi_04.jpg'), author: 'Bernard Gagnon', ...BY_SA_3 },
      },
      {
        src: '/assets/img/places/sanchi-stupa-3.jpg',
        alt: 'Stupa No. 3 at Sanchi with its single carved gateway',
        photo: { file: commons('Sanchi_Stupa_No_3.jpg'), author: 'Suyash Dwivedi', ...BY_SA_4 },
      },
    ],
  },
  {
    slug: 'udayagiri-caves',
    group: 'day-trips',
    name: 'Udayagiri Caves',
    location: 'Vidisha',
    distance: 'approx. 60 km',
    time: 'about 1 hr 20 min',
    info: 'https://www.mptourism.com/destination-sanchi.php',
    directions: directions('Udayagiri Caves, Vidisha, Madhya Pradesh'),
    imageAlt: 'Rock-cut relief panel at the Udayagiri Caves, Vidisha',
    photo: { file: 'https://commons.wikimedia.org/wiki/File:Udayagiri_cave_vidisha_Madhya_Pradesh1.jpg', author: 'Sunilidamana', ...BY_SA_4 },
    tagline: 'Gupta-era rock-cut caves of the early 5th century',
    blurb:
      'Cut into a sandstone hill near Vidisha, the twenty Udayagiri caves contain some of the oldest surviving Hindu temples and iconography in India, with inscriptions dating to 401 CE. The most famous panel shows Vishnu as the boar Varaha rescuing the earth goddess Bhudevi, who clings to his tusk, and an inscription names the Gupta king Chandragupta II. The site is protected by the Archaeological Survey of India and lies about 11 km from Sanchi.',
    sources: [WP('Udayagiri_Caves')],
    gallery: [
      {
        src: '/assets/img/places/udayagiri-caves-2.jpg',
        alt: 'Rock-cut cave entrances along the sandstone hill at Udayagiri',
        photo: { file: commons('Udayagiri_cave_vidisha_Madhya_Pradesh10.jpg'), author: 'Sunilidamana', ...BY_SA_4 },
      },
      {
        src: '/assets/img/places/udayagiri-caves-3.jpg',
        alt: 'Relief of Vishnu reclining on the serpent Ananta in Cave 13, Udayagiri',
        photo: { file: commons('Udayagiri_cave_vidisha_Madhya_Pradesh9.jpg'), author: 'Sunilidamana', ...BY_SA_4 },
      },
    ],
  },
  {
    slug: 'bhimbetka',
    group: 'day-trips',
    name: 'Bhimbetka Rock Shelters',
    location: 'Bhimbetka',
    distance: 'approx. 65 km',
    time: 'about 1 hr 30 min',
    info: 'https://www.mptourism.com/destination-bhimbetka.php',
    directions: directions('Bhimbetka Rock Shelters, Madhya Pradesh'),
    imageAlt: 'Paintings on the rock face of Rock Shelter 8, Bhimbetka',
    photo: { file: 'https://commons.wikimedia.org/wiki/File:Rock_Shelter_8,_Bhimbetka_02.jpg', author: 'Bernard Gagnon', ...BY_SA_3 },
    tagline: 'Prehistoric rock art in the Vindhyan foothills',
    badge: 'UNESCO World Heritage Site',
    blurb:
      "In the foothills of the Vindhyan Mountains, five clusters of natural sandstone rock shelters hold paintings that, in UNESCO's words, appear to date from the Mesolithic Period right through to the historical period. The site exhibits the earliest traces of human life in India and lies inside the Ratapani Wildlife Sanctuary. Its name links it to Bhima of the Mahabharata, who according to local belief rested here.",
    sources: [UNESCO_BHIMBETKA, WP('Bhimbetka_rock_shelters')],
    gallery: [
      {
        src: '/assets/img/places/bhimbetka-2.jpg',
        alt: 'Mesolithic rock painting of a rider and an elephant, Bhimbetka',
        photo: { file: commons('Rock_painting,_Bhimbetka,_Raisen_district,_MP.jpg'), author: 'Yann Forget / Wikimedia Commons', ...BY_SA_4 },
      },
      {
        src: '/assets/img/places/bhimbetka-3.jpg',
        alt: 'A massive overhanging sandstone rock shelter at Bhimbetka',
        photo: { file: commons('Bhimbetka_rock_shelters_(9971021543).jpg'), author: 'Dinesh Valke from Thane, India', ...BY_SA_2 },
      },
    ],
  },

  // ---- Further afield ----
  {
    slug: 'mahakaleshwar',
    group: 'further-afield',
    name: 'Mahakaleshwar Temple',
    location: 'Ujjain',
    distance: 'approx. 190 km',
    time: 'about 3 hr 45 min',
    info: 'https://www.mptourism.com/destination-ujjain.php',
    directions: directions('Mahakaleshwar Jyotirlinga, Ujjain, Madhya Pradesh'),
    imageAlt: 'The Mahakaleshwar Temple, Ujjain, lit up at night',
    photo: { file: 'https://commons.wikimedia.org/wiki/File:Mahakaleshwar_Temple,_Ujjain.jpg', author: 'Ashverse', ...BY_SA_4 },
    tagline: 'One of the twelve Jyotirlingas of Shiva',
    badge: 'Jyotirlinga',
    blurb:
      'On the banks of the holy river Shipra in Ujjain, Mahakaleshwar is one of the twelve Jyotirlingas, said to be the most sacred abodes of Shiva. Its lingam is believed to be swayambhu (self-manifested) and faces south, and the temple rises over five levels, one of them underground.',
    sources: [WP('Mahakaleshwar_Jyotirlinga')],
    gallery: [
      {
        src: '/assets/img/places/mahakaleshwar-2.jpg',
        alt: 'The carved spire (shikhara) of the Mahakaleshwar Temple against a blue sky, Ujjain',
        photo: { file: commons('Shri_Mahakaleshwar_Temple_Ujjain_-_panoramio_(4).jpg'), author: 'Gyanendra_Singh_Chau… (Panoramio)', ...BY_3 },
      },
      {
        src: '/assets/img/places/mahakaleshwar-3.jpg',
        alt: 'Sculpture of a horse-drawn chariot in the Mahakal Lok corridor, Ujjain',
        photo: { file: commons('Ujjain_Mahakal_Temple_04.jpg'), author: 'Nilimajhapate', ...BY_SA_4 },
      },
    ],
  },
  {
    slug: 'pachmarhi',
    group: 'further-afield',
    name: 'Pachmarhi',
    location: 'Pachmarhi',
    distance: 'approx. 210 km',
    time: 'about 4 hr 30 min',
    info: 'https://www.mptourism.com/destination-panchmarhi.php/top-things-to-do-in-pachmarhi-madhya-pradesh.html',
    directions: directions('Pachmarhi, Madhya Pradesh'),
    imageAlt: 'Forested valley and cliffs at Pachmarhi',
    photo: { file: 'https://commons.wikimedia.org/wiki/File:Pachmarhi_valley_Madhya_Pradesh_INDIA.jpg', author: 'Abhayashok', ...BY_SA_3 },
    tagline: 'Satpura ki Rani, the queen of the Satpuras',
    badge: 'Hill station',
    blurb:
      'At about 1,067 m in the Satpura Range, Pachmarhi is a hill station widely known as Satpura ki Rani. Nearby Dhupgarh is the highest peak of the Satpuras and of Madhya Pradesh, and in 2009 UNESCO added the Pachmarhi area to its list of biosphere reserves. Its sights include Bee Falls, Rajat Prapat (Silver Falls) and the Pandava caves.',
    sources: [WP('Pachmarhi')],
    gallery: [
      {
        src: '/assets/img/places/pachmarhi-2.jpg',
        alt: 'Forested hills under low cloud on the trek to Chauragarh, Pachmarhi',
        photo: { file: commons('Chauragarh.jpg'), author: 'Sherlockisagirlsname', ...CC0 },
      },
      {
        src: '/assets/img/places/pachmarhi-3.jpg',
        alt: 'A deep forested gorge in the hills of Pachmarhi',
        photo: { file: commons('Mountains_of_pachmarhi_01.jpg'), author: 'Twinkle Bhaisare', ...BY_SA_4 },
      },
    ],
  },
  {
    slug: 'omkareshwar',
    group: 'further-afield',
    name: 'Omkareshwar',
    location: 'Omkareshwar',
    distance: 'approx. 250 km',
    time: 'about 5 hr',
    info: 'https://www.mptourism.com/destination-omkareshwar.php',
    directions: directions('Omkareshwar, Madhya Pradesh'),
    imageAlt: 'The Omkareshwar Mahadev Temple above the river at Omkareshwar',
    photo: { file: 'https://commons.wikimedia.org/wiki/File:Omkareshwar_Temple_02.jpg', author: 'Bernard Gagnon', ...BY_SA_3 },
    tagline: 'A Jyotirlinga on an island in the Narmada',
    badge: 'Jyotirlinga',
    blurb:
      'The Omkareshwar temple stands on Mandhata, an island in the Narmada River whose shape is said to resemble the sacred Om symbol. It is one of the 12 Jyotirlinga shrines of Shiva, and a second major Shiva temple, Mamleshwar, stands on the southern bank of the river on the mainland.',
    sources: [WP('Omkareshwar_Temple')],
    gallery: [
      {
        src: '/assets/img/places/omkareshwar-2.jpg',
        alt: 'Boats on the Narmada River beside the ghats and bridge at Omkareshwar',
        photo: { file: commons('Narmada_in_Omkareshwar.jpg'), author: 'Bernard Gagnon', ...BY_SA_3 },
      },
      {
        src: '/assets/img/places/omkareshwar-3.jpg',
        alt: 'A suspension bridge over the Narmada at sunset, Omkareshwar',
        photo: { file: commons('Omkareshwar_bridge.jpg'), author: 'Krishnakant', ...BY_SA_4 },
      },
    ],
  },
].map((p) => ({
  ...p,
  image: asset(`/assets/img/places/${p.slug}.jpg`),
  imageSm: asset(`/assets/img/places/${p.slug}-sm.jpg`),
  gallery: p.gallery.map((g) => ({ ...g, src: asset(g.src), srcSm: asset(sm(g.src)) })),
}));

// Wide photos (1800 x 1000) for a mosaic hero at the top of the page.
export const heroImages = [
  {
    src: '/assets/img/places/hero-1.jpg',
    alt: 'The sun setting over the Upper Lake, Bhopal, beside a small wooded island',
    caption: 'Upper Lake, Bhopal',
    photo: { file: commons('Sunset_in_Upper_lake,_Bhopal.jpg'), author: 'SUBHASH E', ...BY_SA_4 },
  },
  {
    src: '/assets/img/places/hero-2.jpg',
    alt: 'The Omkareshwar temple and ghats rising above the Narmada River, with a suspension bridge behind',
    caption: 'Omkareshwar',
    photo: { file: commons('Omkareshwar_Temple_06.jpg'), author: 'Bernard Gagnon', ...BY_SA_3 },
  },
  {
    src: '/assets/img/places/hero-3.jpg',
    alt: 'The carved Eastern Gateway in front of the Great Stupa, Sanchi',
    caption: 'Sanchi Stupa',
    photo: { file: commons('Eastern_Gateway_of_The_Great_stupa,_Sanchi_02.jpg'), author: 'Rohit Sharma', ...BY_SA_4 },
  },
  {
    src: '/assets/img/places/hero-4.jpg',
    alt: 'Sunset over layered hills and valleys at Pachmarhi',
    caption: 'Pachmarhi',
    photo: { file: commons('Pachmarhi_Senset.jpg'), author: 'GHOSTED GOD', ...BY_SA_4 },
  },
].map((h) => ({ ...h, src: asset(h.src) }));

// Short, sourced "why visit" highlights.
export const bhopalHighlights = [
  {
    title: 'The oldest Buddhist sanctuary in existence',
    text: 'Sanchi, a UNESCO World Heritage Site since 1989, sits on a hill overlooking the plain about 40 km from Bhopal. Most of its monuments date back to the 2nd and 1st centuries BC.',
    source: UNESCO_SANCHI,
  },
  {
    title: 'Prehistoric art, a day trip away',
    text: 'The Rock Shelters of Bhimbetka, a UNESCO World Heritage Site since 2003, hold paintings that appear to date from the Mesolithic Period right through to the historical period.',
    source: UNESCO_BHIMBETKA,
  },
  {
    title: 'The City of Lakes',
    text: 'Bhopal is known as the City of Lakes for the natural and artificial lakes near the city, and is described as one of the greenest cities in India.',
    source: WP('Bhopal'),
  },
  {
    title: 'Arrive with the monsoon',
    text: "Bhopal's monsoon starts in late June and ends in late September, so the conference falls at the start of the rainy season. Pack an umbrella.",
    source: WP('Bhopal'),
  },
];
