// Builds src/content.json from the Markdown files in content/<language>/.
//
//   node scripts/content.js                      build once
//   node scripts/content.js --watch -- <command>  build, run <command>, rebuild on every change
//
// Each file is optional front matter (short fields between --- lines) plus a
// Markdown body. See content/README.md for what goes where.
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const matter = require('gray-matter');

const ROOT = path.join(__dirname, '..');
const CONTENT = path.join(ROOT, 'content');
const OUT = path.join(ROOT, 'src', 'content.json');
const LANGUAGES = ['sv', 'en'];
const FALLBACK = 'sv';

const read = (file) => {
  const { data, content } = matter(fs.readFileSync(file, 'utf8'));
  return { ...data, body: content.trim() };
};

// Splits a body at its "## " headings: the text before the first heading, then
// one { title, body } per heading.
const sections = (body) => {
  const [intro, ...rest] = body.split(/^## /m);
  return {
    intro: intro.trim(),
    sections: rest.map((part) => {
      const [title, ...text] = part.split('\n');
      return { title: title.trim(), body: text.join('\n').trim() };
    }),
  };
};

const readLanguage = (language) => {
  const dir = path.join(CONTENT, language);
  if (!fs.existsSync(dir)) return {};
  const file = (name) => path.join(dir, name);
  const out = {};

  for (const name of fs.readdirSync(dir)) {
    if (!name.endsWith('.md')) continue;
    const key = name.slice(0, -3);
    const doc = read(file(name));
    if (key === 'ui') {
      delete doc.body;
      out.ui = doc;
    } else if (key === 'about' || key === 'faq') {
      const { body, ...front } = doc;
      out[key] = { ...front, ...sections(body) };
    } else {
      out[key] = doc;
    }
  }

  const artistsDir = file('artists');
  if (fs.existsSync(artistsDir)) {
    out.artists = {};
    for (const name of fs.readdirSync(artistsDir)) {
      if (name.endsWith('.md')) out.artists[name.slice(0, -3)] = read(path.join(artistsDir, name));
    }
  }
  return out;
};

const isObject = (value) => value && typeof value === 'object' && !Array.isArray(value);

// Anything missing in one language falls back to Swedish, with a warning.
const withFallback = (base, own, where, warnings) => {
  if (own === undefined || own === '') {
    if (base !== undefined && base !== '') warnings.push(where);
    return base;
  }
  if (!isObject(base) || !isObject(own)) return own;
  const merged = { ...own };
  for (const key of Object.keys(base)) {
    merged[key] = withFallback(base[key], own[key], `${where}.${key}`, warnings);
  }
  return merged;
};

const build = () => {
  const base = readLanguage(FALLBACK);
  const result = {};
  const warnings = [];
  for (const language of LANGUAGES) {
    result[language] =
      language === FALLBACK ? base : withFallback(base, readLanguage(language), language, warnings);
  }
  const json = `${JSON.stringify(result, null, 2)}\n`;
  const previous = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
  if (json !== previous) fs.writeFileSync(OUT, json);
  warnings.forEach((w) => console.warn(`content: ${w} is missing, using the Swedish text`));
};

const tryBuild = () => {
  try {
    build();
    return true;
  } catch (error) {
    console.error(`content: could not read the Markdown files\n${error.message}`);
    return false;
  }
};

const args = process.argv.slice(2);
if (!args.includes('--watch')) {
  process.exit(tryBuild() ? 0 : 1);
}

if (!tryBuild()) process.exit(1);
let timer;
fs.watch(CONTENT, { recursive: true }, () => {
  clearTimeout(timer);
  timer = setTimeout(tryBuild, 100);
});
const command = args.slice(args.indexOf('--') + 1);
if (args.includes('--') && command.length) {
  const child = spawn(command.join(' '), { stdio: 'inherit', shell: true });
  child.on('exit', (code) => process.exit(code ?? 0));
}
