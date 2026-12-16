// One entry per artwork. The texts stay in the JSON files they always lived in;
// this module only ties them to a URL slug and to their images.
import artistsList from './artists.json';
import adamjames from './adamjames.json';
import asacederqvist from './asacederqvist.json';
import ericmagassa from './ericmagassa.json';
import jameswebb from './jameswebb.json';
import lundahlseitl from './lundahlseitl.json';
import oscarhaggstrom from './oscarhaggstrom.json';
import pastelae from './pastelae.json';
import song from './song.json';
import spacepopular from './spacepopular.json';
import untoldgarden from './untoldgarden.json';

const img = (src, width, height) => ({ src, width, height });

// `listId` is the artist's id in artists.json, `page` the full text from the artist's own file.
const ENTRIES = [
  {
    slug: 'asacederqvist',
    listId: 'asaCederqvist',
    page: asacederqvist.asaCederqvist,
    card: img('/images/artists/asacederqvist.webp', 1121, 1121),
    artwork: img('/images/artworks/asacederqvist-gigaannum.webp', 1843, 1036),
  },
  {
    slug: 'jameswebb',
    listId: 'jamesWebb',
    page: jameswebb.jamesWebb,
    card: img('/images/artists/jameswebb.webp', 1280, 720),
    artwork: img('/images/artworks/jameswebb.webp', 750, 695),
  },
  {
    slug: 'pastelae',
    listId: 'pastelae',
    page: pastelae.pastelae,
    card: img('/images/artists/pastelae.webp', 1280, 720),
    artwork: img('/images/artworks/pastelae-berget.webp', 1920, 1920),
  },
  {
    slug: 'ericmagassa',
    listId: 'ericMagassa',
    page: ericmagassa.ericMagassa,
    card: img('/images/artists/ericmagassa.webp', 1280, 720),
    artwork: img('/images/artworks/ericmagassa-parallelworlds.webp', 1920, 1080),
  },
  {
    slug: 'lundahlseitl',
    listId: 'lundahlSeitl',
    page: lundahlseitl.lundahlSeitl,
    card: img('/images/artists/lundahlseitl.webp', 1280, 721),
    artwork: null,
  },
  {
    slug: 'adamjames',
    listId: 'adamJames',
    page: adamjames.adamJames,
    card: img('/images/artists/adamjames.webp', 1280, 720),
    artwork: img('/images/artworks/adamjames-thethirdthing.webp', 1920, 1440),
  },
  {
    slug: 'song',
    listId: 'song',
    page: song.song,
    card: img('/images/artists/song.webp', 1280, 720),
    artwork: img('/images/artworks/song.webp', 1588, 1588),
  },
  {
    slug: 'oscarhaggstrom',
    listId: 'oscarHaggstrom',
    page: oscarhaggstrom.oscarHaggstrom,
    card: img('/images/artists/oscar.webp', 1280, 720),
    artwork: img('/images/artworks/oscarhaggstrom-joggyourmind.webp', 1080, 907),
  },
  {
    slug: 'spacepopular',
    listId: 'spacepopular',
    page: spacepopular.spacePopular,
    card: img('/images/artists/spop.webp', 1280, 721),
    artwork: img('/images/artworks/spacepopular-rootunda.webp', 1080, 1181),
  },
  {
    slug: 'untoldgarden',
    listId: 'untoldgarden',
    page: untoldgarden.untoldGarden,
    card: img('/images/artists/untoldgarden.webp', 1280, 720),
    artwork: img('/images/artworks/untoldgarden-detlangasorlet.webp', 1920, 1080),
  },
];

const listById = Object.fromEntries(artistsList.artists.map((a) => [a.id, a]));

export const artworks = ENTRIES.map((entry) => ({ ...entry, list: listById[entry.listId] }));

export const listTitle = artistsList.artistsTitle;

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
