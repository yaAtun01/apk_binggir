// ===== Data konten pembelajaran (demo, bisa diganti dengan AI) =====

// Anti-Gravity: setiap baris punya 3 level kompleksitas.
// level 3 = native/berat, 2 = menengah, 1 = ringan.
export const conversations = [
  {
    id: 'cafe',
    title: 'Memesan di Kafe',
    scene: '☕',
    lines: [
      {
        npc: [
          "Hey there! What can I get started for you this morning?",
          'Hi! What would you like to order?',
          'Hi! What do you want?',
        ],
        id: 'Hai! Mau pesan apa pagi ini?',
        options: [
          { text: "I'll grab a large oat latte, please.", ok: true },
          { text: 'I am grab coffee yesterday.', ok: false },
          { text: 'Where is the train station?', ok: false },
        ],
      },
      {
        npc: [
          "Sure thing. Is that for here or to go?",
          'Okay. Do you want to drink it here or take it away?',
          'Drink here or take away?',
        ],
        id: 'Baik. Diminum di sini atau dibawa pulang?',
        options: [
          { text: 'To go, please.', ok: true },
          { text: 'Yes, I go.', ok: false },
          { text: 'It is very hot weather.', ok: false },
        ],
      },
      {
        npc: [
          "Awesome — that'll be five fifty. Tap whenever you're ready.",
          'Great. It costs five dollars and fifty cents. You can pay by card.',
          'It is 5.50 dollars. Pay with card.',
        ],
        id: 'Oke — totalnya 5,50 dolar. Silakan tap kartunya.',
        options: [
          { text: 'Here you go. Thanks!', ok: true },
          { text: 'I am fifty five years.', ok: false },
          { text: 'No, I not have.', ok: false },
        ],
      },
    ],
  },
  {
    id: 'airport',
    title: 'Check-in Bandara',
    scene: '✈️',
    lines: [
      {
        npc: [
          "Morning! Could I see your passport, and are you checking any bags today?",
          'Good morning. May I see your passport? Do you have bags to check in?',
          'Passport, please. Any bags?',
        ],
        id: 'Pagi! Boleh lihat paspor Anda, dan ada bagasi yang mau dimasukkan?',
        options: [
          { text: "Here's my passport. Just one suitcase.", ok: true },
          { text: 'I am passport.', ok: false },
          { text: 'One coffee, please.', ok: false },
        ],
      },
      {
        npc: [
          "Would you prefer a window or an aisle seat?",
          'Do you want a seat by the window or by the aisle?',
          'Window seat or aisle seat?',
        ],
        id: 'Mau kursi dekat jendela atau lorong?',
        options: [
          { text: 'A window seat would be great.', ok: true },
          { text: 'I seat the window.', ok: false },
          { text: 'Tomorrow at night.', ok: false },
        ],
      },
      {
        npc: [
          "You're all set. Boarding kicks off at gate 12 around 9:40.",
          'Everything is ready. Boarding starts at gate 12 at 9:40.',
          'Go to gate 12. Time: 9:40.',
        ],
        id: 'Semua beres. Boarding mulai di gate 12 sekitar 09.40.',
        options: [
          { text: 'Perfect, thank you so much!', ok: true },
          { text: 'Gate is very delicious.', ok: false },
          { text: 'I twelve years.', ok: false },
        ],
      },
    ],
  },
];

// Karakter native speaker di VR Language Space
export const spaces = [
  {
    id: 'london',
    name: 'Kafe London',
    flag: '🇬🇧',
    sky: ['#1b1440', '#3a2a6b'],
    characters: [
      { name: 'Oliver', emoji: '🧑🏼‍🍳', role: 'Barista', accent: 'en-GB',
        lines: ["Alright? Fancy a cuppa?", "We've got lovely scones today, mate.", "Cheers! Mind how you go."] },
      { name: 'Emma', emoji: '👩🏻‍💼', role: 'Pelanggan', accent: 'en-GB',
        lines: ["Is this seat taken?", "The weather's been dreadful lately, hasn't it?", "Lovely chatting with you!"] },
    ],
  },
  {
    id: 'nyc',
    name: 'Jalanan New York',
    flag: '🇺🇸',
    sky: ['#0d1b3d', '#1f4a7a'],
    characters: [
      { name: 'Marcus', emoji: '🧔🏾', role: 'Penjual Hot Dog', accent: 'en-US',
        lines: ["Hey! What'll it be?", "You want mustard on that?", "Have a good one!"] },
      { name: 'Sophie', emoji: '👩🏼', role: 'Turis', accent: 'en-US',
        lines: ["Excuse me, do you know where Central Park is?", "Is it walking distance?", "Thanks a bunch!"] },
    ],
  },
  {
    id: 'sydney',
    name: 'Pantai Sydney',
    flag: '🇦🇺',
    sky: ['#13264a', '#2b6a8a'],
    characters: [
      { name: 'Jack', emoji: '🏄🏼‍♂️', role: 'Peselancar', accent: 'en-AU',
        lines: ["G'day! Keen for a surf?", "The waves are pumping this arvo.", "No worries, catch ya later!"] },
    ],
  },
];

// Frasa untuk Speech Gravity Simulator
export const phrases = [
  { text: 'Nice to meet you', id: 'Senang bertemu denganmu', tip: 'Gabungkan "meet you" → "mee-chu".', weight: 1 },
  { text: 'Could you say that again', id: 'Bisa ulangi lagi?', tip: '"Could you" sering diucapkan "cud-ju".', weight: 2 },
  { text: 'I would like a glass of water', id: 'Saya mau segelas air', tip: '"water" (US) → "wa-der".', weight: 2 },
  { text: 'The weather is beautiful today', id: 'Cuacanya indah hari ini', tip: 'Bunyi "th" — lidah di antara gigi.', weight: 3 },
  { text: 'I thought this through thoroughly', id: 'Saya sudah memikirkannya matang-matang', tip: 'Latihan berat bunyi "th"!', weight: 4 },
];

// Cultural Gravity Map — koordinat dalam persen pada peta
export const regions = [
  { id: 'uk', name: 'Inggris Raya', x: 47, y: 27, flag: '🇬🇧', speakers: '67 jt',
    culture: 'Budaya antre (queueing) sangat dihargai. Basa-basi soal cuaca adalah pembuka percakapan klasik.',
    idiom: { en: "It's raining cats and dogs", id: 'Hujan sangat deras' },
    words: ['flat (apartemen)', 'lift (elevator)', 'queue (antrean)'], links: ['us', 'au', 'in', 'ca'] },
  { id: 'us', name: 'Amerika Serikat', x: 22, y: 36, flag: '🇺🇸', speakers: '310 jt',
    culture: 'Gaya bicara cenderung langsung & ramah. Tip 15–20% di restoran adalah norma.',
    idiom: { en: 'Break a leg', id: 'Semoga sukses (untuk pertunjukan)' },
    words: ['apartment', 'elevator', 'line (antrean)'], links: ['ca', 'uk'] },
  { id: 'ca', name: 'Kanada', x: 20, y: 22, flag: '🇨🇦', speakers: '30 jt',
    culture: 'Terkenal sopan — "sorry" diucapkan sangat sering. Bilingual Inggris–Prancis.',
    idiom: { en: 'Double-double', id: 'Kopi dengan 2 gula & 2 krim' },
    words: ['toque (kupluk)', 'washroom (toilet)', 'eh?'], links: ['us', 'uk'] },
  { id: 'au', name: 'Australia', x: 84, y: 72, flag: '🇦🇺', speakers: '25 jt',
    culture: 'Santai & suka menyingkat kata: "arvo" (afternoon), "brekkie" (breakfast).',
    idiom: { en: "No worries, mate", id: 'Tidak masalah, kawan' },
    words: ['arvo', 'brekkie', 'thongs (sandal jepit)'], links: ['uk', 'nz'] },
  { id: 'nz', name: 'Selandia Baru', x: 93, y: 82, flag: '🇳🇿', speakers: '5 jt',
    culture: 'Bahasa Māori memengaruhi bahasa Inggris lokal, mis. "kia ora" (halo).',
    idiom: { en: 'Sweet as', id: 'Mantap / oke banget' },
    words: ['kia ora', 'jandals (sandal)', 'chilly bin (cooler)'], links: ['au'] },
  { id: 'in', name: 'India', x: 68, y: 46, flag: '🇮🇳', speakers: '265 jt (L2)',
    culture: 'Bahasa Inggris India kaya akan ungkapan unik dan menjadi bahasa bisnis utama.',
    idiom: { en: 'Do the needful', id: 'Lakukan yang diperlukan' },
    words: ['prepone (memajukan jadwal)', 'cousin-brother', 'timepass'], links: ['uk', 'sg'] },
  { id: 'sg', name: 'Singapura', x: 75, y: 57, flag: '🇸🇬', speakers: '4 jt',
    culture: '"Singlish" mencampur Inggris dengan Melayu, Hokkien, dan Tamil — dekat dengan kita!',
    idiom: { en: 'Can or not?', id: 'Bisa atau tidak?' },
    words: ['lah', 'shiok (enak sekali)', 'makan'], links: ['in', 'au'] },
  { id: 'za', name: 'Afrika Selatan', x: 53, y: 72, flag: '🇿🇦', speakers: '5 jt (L1)',
    culture: 'Salah satu dari 11 bahasa resmi; banyak pengaruh Afrikaans.',
    idiom: { en: 'Just now', id: 'Nanti (bukan "sekarang")!' },
    words: ['robot (lampu lalu lintas)', 'braai (BBQ)', 'lekker (enak)'], links: ['uk'] },
];

// Item yang bisa dibuka dengan Gravity Points
export const shopItems = [
  { id: 'scene-sydney', name: 'Ruang VR: Pantai Sydney', cost: 150, icon: '🏖️' },
  { id: 'pack-business', name: 'Paket Bahasa Inggris Bisnis', cost: 300, icon: '💼' },
  { id: 'theme-nebula', name: 'Tema Nebula', cost: 120, icon: '🌌' },
  { id: 'streak-shield', name: 'Pelindung Streak (1 hari)', cost: 80, icon: '🛡️' },
  { id: 'native-session', name: 'Sesi 15 menit dengan Native Speaker', cost: 600, icon: '🎙️' },
];

export const dailyChallenges = [
  { title: 'Ucapkan 3 frasa dengan skor ≥ 70%', target: 3, type: 'speech' },
  { title: 'Selesaikan 2 percakapan Anti-Gravity', target: 2, type: 'convo' },
  { title: 'Jelajahi 3 wilayah di Cultural Map', target: 3, type: 'map' },
  { title: 'Ngobrol dengan 2 karakter di VR Space', target: 2, type: 'vr' },
];

export const leaderboard = [
  { name: 'Rina S.', pts: 2840, avatar: '🦊' },
  { name: 'Dimas P.', pts: 2410, avatar: '🐼' },
  { name: 'Ayu K.', pts: 1985, avatar: '🦉' },
  { name: 'Bagus W.', pts: 1520, avatar: '🐯' },
];

export const studyRooms = [
  { name: 'Speaking Club Pagi', members: 12, level: 'Pemula', live: true },
  { name: 'IELTS Warriors', members: 34, level: 'Intermediate', live: true },
  { name: 'Ngobrol Santai Film', members: 8, level: 'Semua level', live: false },
];
