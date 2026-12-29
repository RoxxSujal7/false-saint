export interface ArtistEntry {
  id: string;
  night: 'friday' | 'saturday';
  dayShort: 'Fri' | 'Sat';
  time: string;
  name: string;
  room: 'Nave' | 'Crypt';
  bpm: number;
  live?: boolean;
  style: 'dub' | 'hypnotic' | 'industrial' | 'acid' | 'breaks' | 'electro' | 'modular' | 'deep' | 'hard' | 'closing';
  rootHz: number;
  pattern: number[];
  hatPattern: number[];
}

export interface TimetableSlot {
  time: string;
  label: string;
  resident: boolean;
  live?: boolean;
  featured?: boolean;
  artistId?: string;
}

export interface RoomSchedule {
  id: 'nave' | 'crypt';
  name: string;
  desc: string;
  image: string;
  alt: string;
  slots: TimetableSlot[];
}

export interface HallMilestone {
  year: string;
  title: string;
  body: string;
  highlight: ('nave' | 'crypt' | 'courtyard' | 'entrance')[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const CROSS_PATH =
  'M0.0,-50.0L0.9,-47.3L1.9,-44.6L3.0,-42.0L4.2,-39.3L5.4,-36.7L6.8,-34.2L8.2,-31.6L7.0,-29.4L5.6,-27.1L4.2,-24.8L2.7,-22.4L1.1,-19.9L3.5,-21.0L5.9,-22.3L8.3,-23.6L10.7,-25.1L13.1,-26.7L15.4,-25.2L17.8,-23.9L20.3,-22.6L23.0,-21.5L25.7,-20.4L28.5,-19.4L31.5,-18.6L28.5,-17.8L25.7,-16.8L23.0,-15.7L20.3,-14.6L17.8,-13.3L15.4,-12.0L13.1,-10.5L10.7,-12.1L8.3,-13.6L5.9,-14.9L3.5,-16.2L1.1,-17.3L2.8,-14.8L4.5,-12.2L6.2,-9.6L8.0,-6.8L9.8,-4.0L8.8,-1.2L7.8,1.9L6.9,5.4L6.0,9.1L5.1,13.1L4.3,17.4L3.5,22.1L2.7,27.0L2.0,32.3L1.3,37.8L0.6,43.6L0.0,49.8L-0.6,43.6L-1.3,37.8L-2.0,32.3L-2.7,27.0L-3.5,22.1L-4.3,17.4L-5.1,13.1L-6.0,9.1L-6.9,5.4L-7.8,1.9L-8.8,-1.2L-9.8,-4.0L-8.0,-6.8L-6.2,-9.6L-4.5,-12.2L-2.8,-14.8L-1.1,-17.3L-3.5,-16.2L-5.9,-14.9L-8.3,-13.6L-10.7,-12.1L-13.1,-10.5L-15.4,-12.0L-17.8,-13.3L-20.3,-14.6L-23.0,-15.7L-25.7,-16.8L-28.5,-17.8L-31.5,-18.6L-28.5,-19.4L-25.7,-20.4L-23.0,-21.5L-20.3,-22.6L-17.8,-23.9L-15.4,-25.2L-13.1,-26.7L-10.7,-25.1L-8.3,-23.6L-5.9,-22.3L-3.5,-21.0L-1.1,-19.9L-2.7,-22.4L-4.2,-24.8L-5.6,-27.1L-7.0,-29.4L-8.2,-31.6L-6.8,-34.2L-5.4,-36.7L-4.2,-39.3L-3.0,-42.0L-1.9,-44.6L-0.9,-47.3Z';

export const ARTISTS: ArtistEntry[] = [
  {
    id: 'odile-varga',
    night: 'friday',
    dayShort: 'Fri',
    time: '22:00',
    name: 'Odile Varga',
    room: 'Crypt',
    bpm: 112,
    style: 'dub',
    rootHz: 55,
    pattern: [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 1],
    hatPattern: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0],
  },
  {
    id: 'ilse-brandt',
    night: 'friday',
    dayShort: 'Fri',
    time: '23:30',
    name: 'Ilse Brandt',
    room: 'Nave',
    bpm: 128,
    style: 'hypnotic',
    rootHz: 49,
    pattern: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0],
    hatPattern: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 1],
  },
  {
    id: 'okonek',
    night: 'friday',
    dayShort: 'Fri',
    time: '01:00',
    name: 'Okonek',
    room: 'Nave',
    bpm: 134,
    style: 'industrial',
    rootHz: 43.65,
    pattern: [1, 0, 0, 1, 1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0],
    hatPattern: [0, 1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 1],
  },
  {
    id: 'voss-senn',
    night: 'friday',
    dayShort: 'Fri',
    time: '02:30',
    name: 'Voss b2b Senn',
    room: 'Nave',
    bpm: 146,
    style: 'hard',
    rootHz: 41.2,
    pattern: [1, 0, 1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 1, 0, 1, 0],
    hatPattern: [0, 1, 1, 1, 0, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 1],
  },
  {
    id: 'kessler-dray',
    night: 'friday',
    dayShort: 'Fri',
    time: '04:00',
    name: 'Kessler Dray',
    room: 'Crypt',
    bpm: 138,
    live: true,
    style: 'modular',
    rootHz: 46.25,
    pattern: [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 0, 1, 1, 0, 0],
    hatPattern: [1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 0, 1, 1, 0],
  },
  {
    id: 'room-31',
    night: 'saturday',
    dayShort: 'Sat',
    time: '22:00',
    name: 'Room 31',
    room: 'Nave',
    bpm: 124,
    style: 'deep',
    rootHz: 51.91,
    pattern: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0],
    hatPattern: [0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0],
  },
  {
    id: 'ansa-wiik',
    night: 'saturday',
    dayShort: 'Sat',
    time: '23:30',
    name: 'Ansa Wiik',
    room: 'Crypt',
    bpm: 132,
    live: true,
    style: 'electro',
    rootHz: 55,
    pattern: [1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0],
    hatPattern: [1, 0, 1, 1, 0, 0, 1, 0, 1, 0, 1, 1, 0, 0, 1, 0],
  },
  {
    id: 'mr-halden',
    night: 'saturday',
    dayShort: 'Sat',
    time: '01:00',
    name: 'M.R. Halden',
    room: 'Nave',
    bpm: 140,
    style: 'acid',
    rootHz: 43.65,
    pattern: [1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 0, 1],
    hatPattern: [0, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 0, 0, 1, 1, 0],
  },
  {
    id: 'mirek-oda',
    night: 'saturday',
    dayShort: 'Sat',
    time: '02:30',
    name: 'Mirek & Oda',
    room: 'Crypt',
    bpm: 150,
    style: 'breaks',
    rootHz: 38.89,
    pattern: [1, 0, 0, 1, 1, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 0],
    hatPattern: [1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1],
  },
  {
    id: 'tomas-vey',
    night: 'saturday',
    dayShort: 'Sat',
    time: '04:00',
    name: 'Tomas Vey',
    room: 'Nave',
    bpm: 120,
    style: 'closing',
    rootHz: 58.27,
    pattern: [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0, 0, 0],
    hatPattern: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0],
  },
];

export const TIMETABLE: Record<'friday' | 'saturday', RoomSchedule[]> = {
  friday: [
    {
      id: 'nave',
      name: 'Nave',
      desc: 'The main room.',
      image: './assets/img/g_room_nave-863da0.jpg',
      alt: 'The Nave main room lit in red beams with a crowd facing the stage',
      slots: [
        { time: '22:00', label: 'Residents', resident: true },
        { time: '23:30', label: 'Ilse Brandt', resident: false, artistId: 'ilse-brandt' },
        { time: '01:00', label: 'Okonek', resident: false, artistId: 'okonek' },
        { time: '02:30', label: 'Voss b2b Senn', resident: false, artistId: 'voss-senn' },
        { time: '04:00', label: 'Residents', resident: true },
        { time: '05:30', label: 'Residents', resident: true },
      ],
    },
    {
      id: 'crypt',
      name: 'Crypt',
      desc: 'The basement room.',
      image: './assets/img/g_room_crypt-62eb12.jpg',
      alt: 'The Crypt basement brick vault glowing with red lamps',
      slots: [
        { time: '22:00', label: 'Odile Varga', resident: false, artistId: 'odile-varga' },
        { time: '23:30', label: 'Residents', resident: true },
        { time: '01:00', label: 'Residents', resident: true },
        { time: '02:30', label: 'Residents', resident: true },
        { time: '04:00', label: 'Kessler Dray', resident: false, live: true, featured: true, artistId: 'kessler-dray' },
        { time: '05:30', label: 'Residents', resident: true },
      ],
    },
  ],
  saturday: [
    {
      id: 'nave',
      name: 'Nave',
      desc: 'The main room.',
      image: './assets/img/g_room_nave-863da0.jpg',
      alt: 'The Nave main room lit in red beams with a crowd facing the stage',
      slots: [
        { time: '22:00', label: 'Room 31', resident: false, artistId: 'room-31' },
        { time: '23:30', label: 'Residents', resident: true },
        { time: '01:00', label: 'M.R. Halden', resident: false, artistId: 'mr-halden' },
        { time: '02:30', label: 'Residents', resident: true },
        { time: '04:00', label: 'Tomas Vey', resident: false, artistId: 'tomas-vey' },
        { time: '05:30', label: 'Residents', resident: true },
      ],
    },
    {
      id: 'crypt',
      name: 'Crypt',
      desc: 'The basement room.',
      image: './assets/img/g_room_crypt-62eb12.jpg',
      alt: 'The Crypt basement brick vault glowing with red lamps',
      slots: [
        { time: '22:00', label: 'Residents', resident: true },
        { time: '23:30', label: 'Ansa Wiik', resident: false, live: true, featured: true, artistId: 'ansa-wiik' },
        { time: '01:00', label: 'Residents', resident: true },
        { time: '02:30', label: 'Mirek & Oda', resident: false, artistId: 'mirek-oda' },
        { time: '04:00', label: 'Residents', resident: true },
        { time: '05:30', label: 'Residents', resident: true },
      ],
    },
  ],
};

export const HALL_MILESTONES: HallMilestone[] = [
  {
    year: '1884',
    title: 'Built to burn',
    body: 'A brickworks opens on the edge of town: kilns on the lower floor, drying rooms above, one chimney over the site.',
    highlight: ['nave'],
  },
  {
    year: '1974',
    title: 'The last firing',
    body: 'After ninety years the factory closes. The kilns are shut down and the building stands empty.',
    highlight: ['crypt'],
  },
  {
    year: '1994',
    title: 'After hours',
    body: 'The empty factory starts hosting unofficial parties. DJs bring their own equipment, and news spreads by word of mouth.',
    highlight: ['courtyard'],
  },
  {
    year: 'NOW',
    title: 'Same floor, front door',
    body: 'The building has reopened as a venue. This August, False Saint takes over both rooms and the courtyard for two nights.',
    highlight: ['nave', 'crypt', 'courtyard', 'entrance'],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'an0',
    question: 'Can I leave and come back?',
    answer: 'Weekend passes allow re-entry on both nights until 02:00. One-night tickets are single entry.',
  },
  {
    id: 'an1',
    question: 'How loud is it?',
    answer: 'Loud. Free earplugs at every bar.',
  },
  {
    id: 'an2',
    question: 'Is there a cloakroom?',
    answer: 'Yes, next to the main entrance. €3 per item.',
  },
  {
    id: 'an3',
    question: 'Is the venue accessible?',
    answer: 'The Nave is step-free. A lift near the cloakroom connects it to the Crypt.',
  },
  {
    id: 'an4',
    question: 'What if I need help?',
    answer: 'Speak to any member of staff or come to the welfare room near the entrance. Someone is there all night.',
  },
  {
    id: 'an5',
    question: 'Can I buy tickets at the door?',
    answer: 'Only if the night has not sold out. Door tickets are sold at the Final release price, card only.',
  },
];

export const MENU_LINKS = [
  { id: 'lineup', label: 'Lineup', preview: './assets/img/ph_wall3-f8581a.webp' },
  { id: 'nights2', label: 'Timetable', preview: './assets/img/hall_base4-08b3e4.webp' },
  { id: 'hall', label: 'The hall', preview: './assets/img/ph_booth2-46e7a9.webp' },
  { id: 'tickets', label: 'Tickets', preview: './assets/img/ph_crowd2-c27bfd.webp' },
  { id: 'faq', label: 'Questions', preview: './assets/img/st_front-7fa3ad.webp' },
];
