// Dati del sito. Le foto delle camere sono ancora quelle di locandaelisa.it (OLD):
// quando arrivano quelle nuove vanno messe in src/assets/img/ e aggiornati i percorsi qui.
export const PUBLIC_URL = (process.env.SITE || 'https://garnidellalocanda.it').replace(/\/$/, '') + '/';
// In modalità "in arrivo" il sito completo vive in /anteprima/
export const SITE_URL = process.env.COMING_SOON ? `${PUBLIC_URL}anteprima/` : PUBLIC_URL;
export const REQUEST_EMAIL = 'info@locandaelisa.it';
export const PHONE = '+39 377 3591831';
export const PHONE_HREF = 'tel:+393773591831';
// Scheda Google Business "Hotel Diffuso - Garnì della Locanda Elisa" (recensioni, foto, indicazioni)
export const GOOGLE_URL = 'https://www.google.com/search?q=Hotel+Diffuso+-+Garn%C3%AC+della+Locanda+Elisa&hl=it';
// Booking engine RoomCloud (lo stesso usato da locandaelisa.it). Lingue supportate dal motore: it, en, de;
// per le altre (pl) si apre in inglese.
export const BOOKING_URL = 'https://booking.roomcloud.net/be/se2/hotel.jsp?hotel=16315';
export const bookingHref = (lang) => `${BOOKING_URL}&lang=${['it', 'en', 'de'].includes(lang) ? lang : 'en'}`;
export const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Piazza+Centrale+11+38025+Dimaro+Folgarida+TN';

export const LANGS = [
  { code: 'it', path: '', label: 'IT' },
  { code: 'en', path: 'en/', label: 'EN' },
  { code: 'de', path: 'de/', label: 'DE' },
  { code: 'pl', path: 'pl/', label: 'PL' },
];

const OLD = 'https://locandaelisa.it/wp-content/uploads/';

// Foto: percorsi locali (assets/...) o indirizzi completi
export const IMG = {
  // Foto home: facciata di notte ritoccata (insegne nuove, auto tolte tranne quella davanti al bar), Andrei 2026-12-22
  hero: 'assets/img/facciata-notte-garni-v3.webp',
  // Sfondo sfocato ai lati della foto home (la foto si vede intera, non tagliata: Andrei 2026-12-22)
  heroFade: 'assets/img/facciata-notte-garni-sfumata.webp', // stessa foto con bordi sfumati (trasparenti)
  heroBlur: 'assets/img/facciata-notte-sfondo.webp',
  breakfast: 'assets/img/sala-colazione.webp',
  croissant: 'assets/img/colazione-croissant.webp',
  // Sala con tavola lunga apparecchiata (foto di Andrei, persona sullo sfondo tolta ritagliando il bordo destro)
  table: 'assets/img/sala-tavola-apparecchiata.webp',
  bar: 'assets/img/ingresso-bottega-moderna.webp',
  // Foto principale pagina camere: camera doppia (Andrei 2026-12-22, prima era il bagno 072)
  rooms: OLD + '2024/01/063-Locanda-Elisa-Dic-2023-1-jpg.webp',
  view: OLD + '2024/01/076-Locanda-Elisa-Dic-2023-jpg.webp',
};

// Le camere (key = chiave dei testi in rooms.types)
export const ROOMS = [
  { slug: 'doppia', key: 'double', size: 17, beds: 2,
    photos: [OLD + '2024/01/063-Locanda-Elisa-Dic-2023-1-jpg.webp', OLD + '2024/01/065-Locanda-Elisa-Dic-2023-jpg.webp', OLD + '2024/03/074-Locanda-Elisa-Dic-2023-jpg.webp', OLD + '2024/01/066-Locanda-Elisa-Dic-2023-jpg.webp'] },
  { slug: 'tripla', key: 'triple', size: 23, beds: 3,
    photos: [OLD + '2024/03/057-Locanda-Elisa-Dic-2023-jpg.webp', OLD + '2024/01/072-Locanda-Elisa-Dic-2023-jpg.webp', OLD + '2024/03/074-Locanda-Elisa-Dic-2023-jpg.webp', OLD + '2024/01/076-Locanda-Elisa-Dic-2023-jpg.webp'] },
  // Quadrupla: superficie da confermare (size: null = non mostrata); foto di Andrei del 2026-12-21
  { slug: 'quadrupla', key: 'quad', size: null, beds: 4,
    photos: ['assets/img/quadrupla-camera.webp', 'assets/img/quadrupla-letto-matrimoniale.webp', 'assets/img/quadrupla-letto-a-castello.webp', 'assets/img/quadrupla-bagno.webp', 'assets/img/quadrupla-bagno-2.webp'] },
];

// Orari del bar Bottega Moderna (tutti i giorni, aperto anche al pubblico)
export const BAR_HOURS = [['07:30', '22:00']];

// Pagine: chiave -> percorso (uguale in tutte le lingue)
export const PAGES = {
  home: '',
  rooms: 'camere/',
  bar: 'bar/',
  valdisole: 'val-di-sole/',
  request: 'richiesta/',
};
