// One entry per artwork: its URL slug and images. The texts are in
// content/<language>/artists/<slug>.md.
const img = (src, width, height) => ({ src, width, height });

const ENTRIES = [
  {
    slug: 'asacederqvist',
    card: img('/images/artists/asacederqvist.webp', 1121, 1121),
    artwork: img('/images/artworks/asacederqvist-gigaannum.webp', 1843, 1036),
  },
  {
    slug: 'jameswebb',
    card: img('/images/artists/jameswebb.webp', 1280, 720),
    artwork: img('/images/artworks/jameswebb.webp', 750, 695),
  },
  {
    slug: 'pastelae',
    card: img('/images/artists/pastelae.webp', 1280, 720),
    artwork: img('/images/artworks/pastelae-berget.webp', 1920, 1920),
  },
  {
    slug: 'ericmagassa',
    card: img('/images/artists/ericmagassa.webp', 1280, 720),
    artwork: img('/images/artworks/ericmagassa-parallelworlds.webp', 1920, 1080),
  },
  {
    slug: 'lundahlseitl',
    card: img('/images/artists/lundahlseitl.webp', 1280, 721),
    artwork: null,
  },
  {
    slug: 'adamjames',
    card: img('/images/artists/adamjames.webp', 1280, 720),
    artwork: img('/images/artworks/adamjames-thethirdthing.webp', 1920, 1440),
  },
  {
    slug: 'song',
    card: img('/images/artists/song.webp', 1280, 720),
    artwork: img('/images/artworks/song.webp', 1588, 1588),
  },
  {
    slug: 'oscarhaggstrom',
    card: img('/images/artists/oscar.webp', 1280, 720),
    artwork: img('/images/artworks/oscarhaggstrom-joggyourmind.webp', 1080, 907),
  },
  {
    slug: 'spacepopular',
    card: img('/images/artists/spop.webp', 1280, 721),
    artwork: img('/images/artworks/spacepopular-rootunda.webp', 1080, 1181),
  },
  {
    slug: 'untoldgarden',
    card: img('/images/artists/untoldgarden.webp', 1280, 720),
    artwork: img('/images/artworks/untoldgarden-detlangasorlet.webp', 1920, 1080),
  },
];

export const artworks = ENTRIES;

// A work's texts in the current language. The lists use `list_title` when the
// file has one (a shorter title), otherwise the page title.
export const workTexts = (content, work) => {
  const texts = (content.artists && content.artists[work.slug]) || {};
  return { ...texts, title: texts.title || '', listTitle: texts.list_title || texts.title || '', links: texts.links || [] };
};

// Old links used camelCase ids (e.g. /konstnarer/asaCederqvist), so match case-insensitively.
export const findArtwork = (slug = '') =>
  artworks.find((a) => a.slug === slug.toLowerCase());

// The artists list has always been shown in a random order so that no artist is
// always first. Shuffle once per visit so the start page and the artists page agree.
const shuffle = (items) => {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
};
export const shuffledArtworks = shuffle(artworks);

// Titles are written as "Artist, *Work*, 2023". Split them so artist and work can
// be set on separate lines; fall back to the whole string if the pattern differs.
// A parenthesis after the artist name (SONG's members) is returned separately.
export const splitTitle = (markdown = '') => {
  const match = markdown.trim().match(/^(.*), [*_](.+?)[*_],\s*(\d{4})$/);
  if (!match) return { artist: markdown, artistNote: '', work: '', year: '' };
  const [, artistPart, work, year] = match;
  const note = artistPart.match(/^(.+?)\s*\((.+)\)$/);
  return {
    artist: note ? note[1] : artistPart,
    artistNote: note ? note[2] : '',
    work,
    year,
  };
};

// Plain-text version of a title, for alt texts and the document title.
export const plainTitle = (markdown = '') => markdown.replace(/[*_]/g, '').trim();
