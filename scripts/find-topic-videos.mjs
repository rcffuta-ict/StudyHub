import { existsSync } from 'node:fs';
import { readFile, writeFile, appendFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const CSV_PATH = resolve(process.cwd(), 'video-candidates.csv');
const PROGRESS_PATH = resolve(process.cwd(), 'video-search-progress.json');
const ENV_PATH = resolve(process.cwd(), '.env');

const CSV_HEADERS = [
  'course',
  'topic_id',
  'topic',
  'type',
  'title',
  'channel',
  'length',
  'views',
  'date',
  'link',
  'approved',
];

const TOPICS = [
  // MTH 101 — missing in course_content.csv
  { key: 'MTH 101|1.1', course: 'MTH 101', topicId: '1.1', topic: 'Functions and their graphs', query: 'Functions and their graphs calculus lecture' },
  { key: 'MTH 101|1.2', course: 'MTH 101', topicId: '1.2', topic: 'Limits of a function', query: 'Limits of a function calculus lecture' },
  { key: 'MTH 101|1.3', course: 'MTH 101', topicId: '1.3', topic: 'Continuity', query: 'Continuity of a function calculus lecture' },
  { key: 'MTH 101|2.1', course: 'MTH 101', topicId: '2.1', topic: 'The derivative from first principles', query: 'Derivative from first principles calculus' },
  { key: 'MTH 101|2.2', course: 'MTH 101', topicId: '2.2', topic: 'Rules of differentiation', query: 'Rules of differentiation calculus lecture' },

  // CHE 101 — shared course playlist
  { key: 'CHE 101|1.1', course: 'CHE 101', topicId: '1.1', topic: 'Atoms: Atomic Structures and Modern Electronic Theory of Atoms', query: 'Atomic structure modern electronic theory chemistry' },
  { key: 'CHE 101|1.2', course: 'CHE 101', topicId: '1.2', topic: "Aufbau Method, Hund's Rule, Pauli Exclusion Principles", query: 'Aufbau principle Hunds rule Pauli exclusion principle' },
  { key: 'CHE 101|1.3', course: 'CHE 101', topicId: '1.3', topic: 'Atomic Spectra: Absorption and Emission Spectra', query: 'Atomic absorption and emission spectra chemistry' },
  { key: 'CHE 101|2.1', course: 'CHE 101', topicId: '2.1', topic: 'Reaction Rate, Factors, Rate Law & Rate Order', query: 'Chemical kinetics reaction rate law and order' },
  { key: 'CHE 101|2.2', course: 'CHE 101', topicId: '2.2', topic: 'Integrated Rate Law, Half-life & Arrhenius Equation', query: 'Integrated rate law half life Arrhenius equation' },
  { key: 'CHE 101|2.3', course: 'CHE 101', topicId: '2.3', topic: 'Mechanism of Chemical Reactions', query: 'Reaction mechanisms elementary steps chemical kinetics' },
  { key: 'CHE 101|2.4', course: 'CHE 101', topicId: '2.4', topic: 'Chemical Equilibrium: Concepts & Calculations (Kp, Kc)', query: 'Chemical equilibrium Kp Kc calculations' },
  { key: 'CHE 101|3.1', course: 'CHE 101', topicId: '3.1', topic: 'Energetics & Thermodynamics: Heat, Work, Hess Law, Enthalpy, Entropy, Gibbs Free Energy', query: 'Thermochemistry Hess law enthalpy entropy Gibbs free energy' },
  { key: 'CHE 101|3.2', course: 'CHE 101', topicId: '3.2', topic: 'Electrochemistry: Electrochemical Cells, Electrode Potential & Electrolysis', query: 'Electrochemistry galvanic cells electrode potential electrolysis' },
  { key: 'CHE 101|3.3', course: 'CHE 101', topicId: '3.3', topic: 'Radioactivity: Decay, Half-life, Nuclear Fission & Fusion', query: 'Nuclear chemistry radioactive decay half life fission fusion' },
  { key: 'CHE 101|3.4', course: 'CHE 101', topicId: '3.4', topic: 'Solutions & Colligative Properties', query: 'Solutions and colligative properties chemistry' },

  // CHE 205 — shared course playlist
  { key: 'CHE 205|1.1', course: 'CHE 205', topicId: '1.1', topic: 'Kinetic Theory of Gases & Behaviour of Real Gases', query: 'Kinetic theory of gases real gases van der Waals physical chemistry' },
  { key: 'CHE 205|1.2', course: 'CHE 205', topicId: '1.2', topic: 'Laws of Thermodynamics, Entropy, Enthalpy & Free Energy', query: 'Laws of thermodynamics entropy enthalpy free energy physical chemistry' },
  { key: 'CHE 205|1.3', course: 'CHE 205', topicId: '1.3', topic: 'Phase Equilibria & Rate Laws (Zero, First & Second Order)', query: 'Phase equilibria and zero first second order rate laws physical chemistry' },

  // ANA 203 — shared course playlist
  { key: 'ANA 203|1.1', course: 'ANA 203', topicId: '1.1', topic: 'Osteology & Joints of the Upper Limb (Shoulder, Elbow, Wrist)', query: 'Osteology and joints of the upper limb anatomy' },
  { key: 'ANA 203|2.1', course: 'ANA 203', topicId: '2.1', topic: 'Pectoral Region, Mammary Gland & Axilla', query: 'Pectoral region mammary gland and axilla anatomy' },
  { key: 'ANA 203|2.2', course: 'ANA 203', topicId: '2.2', topic: 'Brachial Plexus, Cubital Fossa & Anatomical Snuff Box', query: 'Brachial plexus cubital fossa anatomical snuff box anatomy' },

  // PHY 101 — merged under different topic in docx
  { key: 'PHY 101|1.2', course: 'PHY 101', topicId: '1.2', topic: 'Vectors: Definition, Vector Addition and Product', query: 'Vectors addition dot product cross product physics' },
  { key: 'PHY 101|2.1', course: 'PHY 101', topicId: '2.1', topic: 'Displacement, Velocity, Acceleration & Free Fall', query: 'Kinematics displacement velocity acceleration free fall physics' },

  // BIO 101 — merged + omitted
  { key: 'BIO 101|1.3', course: 'BIO 101', topicId: '1.3', topic: 'The Cell: Definition, Cell Structure and Organisation', query: 'Cell structure and organization biology' },
  { key: 'BIO 101|2.3', course: 'BIO 101', topicId: '2.3', topic: 'Fungi: Zygomycota (Rhizopus), Ascomycota (Aspergillus)', query: 'Zygomycota Rhizopus Ascomycota Aspergillus fungi biology' },
  { key: 'BIO 101|2.4', course: 'BIO 101', topicId: '2.4', topic: 'Non-Vascular Plants: Algae and Bryophytes (Moss)', query: 'Algae and bryophytes moss life cycle biology' },
  { key: 'BIO 101|2.5', course: 'BIO 101', topicId: '2.5', topic: 'Vascular Plants: Gymnosperms (conifers, cycads, ginkgo)', query: 'Gymnosperms conifers cycads ginkgo biology' },
  { key: 'BIO 101|3.3', course: 'BIO 101', topicId: '3.3', topic: 'Mendelian Genetics: Law of Segregation & Law of Independent Assortment', query: 'Mendelian genetics law of segregation independent assortment' },
  { key: 'BIO 101|omitted-1', course: 'BIO 101', topicId: 'omitted-1', topic: 'The Cell: Cell Division, Mitosis and Meiosis, Characteristics, Differences and Similarities', query: 'Mitosis and meiosis cell division differences similarities' },

  // PHY 103 — merged + omitted
  { key: 'PHY 103|1.1', course: 'PHY 103', topicId: '1.1', topic: "Molecular Treatment of Properties of Matter & Elasticity: Hooke's Law", query: 'Properties of matter elasticity Hookes law physics' },
  { key: 'PHY 103|2.2', course: 'PHY 103', topicId: '2.2', topic: 'Hydrostatics: Pressure, Buoyancy & Archimedes Principle', query: 'Hydrostatics pressure buoyancy Archimedes principle physics' },
  { key: 'PHY 103|2.3', course: 'PHY 103', topicId: '2.3', topic: "Viscosity, Turbulence, Reynolds Number, Laminar Flow & Poiseuille's Equation", query: 'Viscosity Reynolds number laminar flow Poiseuilles equation' },
  { key: 'PHY 103|omitted-1', course: 'PHY 103', topicId: 'omitted-1', topic: 'Temperature: The Zeroth Law of Thermodynamics', query: 'Zeroth law of thermodynamics temperature physics' },
  { key: 'PHY 103|omitted-2', course: 'PHY 103', topicId: 'omitted-2', topic: 'Kinetic Theory of Gases', query: 'Kinetic theory of gases physics lecture' },

  // CHE 203 — omitted
  { key: 'CHE 203|omitted-1', course: 'CHE 203', topicId: 'omitted-1', topic: 'Photochemistry and application of free radical chemistry in organic synthesis', query: 'Photochemistry free radical chemistry organic synthesis' },

  // MEE 101 — omitted course from docx
  { key: 'MEE 101|1.1', course: 'MEE 101', topicId: '1.1', topic: 'Instruments for Engineering Drawing and their Uses', query: 'Engineering drawing instruments and their uses' },
  { key: 'MEE 101|1.2', course: 'MEE 101', topicId: '1.2', topic: 'Drawing Paper Sizes, Margins and Title Blocks', query: 'Engineering drawing paper sizes margins title block' },
  { key: 'MEE 101|1.3', course: 'MEE 101', topicId: '1.3', topic: 'Lettering and Types of Line', query: 'Engineering drawing lettering and types of lines' },
  { key: 'MEE 101|1.4', course: 'MEE 101', topicId: '1.4', topic: 'Geometrical Construction: Bisection of Lines and Angles and their Applications', query: 'Geometrical construction bisection of lines and angles engineering drawing' },
  { key: 'MEE 101|1.5', course: 'MEE 101', topicId: '1.5', topic: 'Polygon, Tangency, Locus of Simple Mechanisms', query: 'Engineering drawing polygon tangency locus' },
  { key: 'MEE 101|1.6', course: 'MEE 101', topicId: '1.6', topic: 'Pictorial Drawing: Isometric, Oblique and Perspectives', query: 'Isometric oblique perspective pictorial drawing engineering' },
  { key: 'MEE 101|1.7', course: 'MEE 101', topicId: '1.7', topic: 'Orthographic Projection', query: 'Orthographic projection engineering drawing' },
  { key: 'MEE 101|1.8', course: 'MEE 101', topicId: '1.8', topic: 'Dimensioning and Development of Simple Shapes', query: 'Dimensioning and development of surfaces engineering drawing' },
];

/** Load YOUTUBE_API_KEY from process.env or .env without ever logging it. */
async function loadApiKey() {
  if (process.env.YOUTUBE_API_KEY) {
    return process.env.YOUTUBE_API_KEY.trim();
  }
  if (!existsSync(ENV_PATH)) {
    throw new Error('Missing .env file and YOUTUBE_API_KEY environment variable.');
  }
  const content = await readFile(ENV_PATH, 'utf8');
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIdx = line.indexOf('=');
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim();
    if (key === 'YOUTUBE_API_KEY') {
      const val = line.slice(eqIdx + 1).trim().replace(/^['"]|['"]$/g, '');
      if (val) return val;
    }
  }
  throw new Error('YOUTUBE_API_KEY not found in .env.');
}

function escapeCsv(value) {
  const str = String(value ?? '');
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function formatDuration(iso) {
  const match = String(iso || '').match(/^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/);
  if (!match) return '';
  const h = Number(match[1] || 0);
  const m = Number(match[2] || 0);
  const s = Number(match[3] || 0);
  const pad = (n) => String(n).padStart(2, '0');
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
}

async function ytGet(endpoint, params, apiKey) {
  const url = new URL(`https://www.googleapis.com/youtube/v3/${endpoint}`);
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null) url.searchParams.set(k, String(v));
  }
  url.searchParams.set('key', apiKey);

  const res = await fetch(url);
  const text = await res.text();
  if (!res.ok) {
    const safeMsg = text.replace(new RegExp(apiKey.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), '[REDACTED]');
    const err = new Error(`YouTube API ${endpoint} failed (HTTP ${res.status}): ${safeMsg}`);
    err.status = res.status;
    err.isQuota = res.status === 403 && safeMsg.includes('quotaExceeded');
    throw err;
  }
  return JSON.parse(text);
}

async function searchTopic(topicItem, apiKey) {
  const [videoSearch, playlistSearch] = await Promise.all([
    ytGet('search', {
      part: 'snippet',
      type: 'video',
      videoEmbeddable: 'true',
      maxResults: 5,
      relevanceLanguage: 'en',
      safeSearch: 'strict',
      q: topicItem.query,
    }, apiKey),
    ytGet('search', {
      part: 'snippet',
      type: 'playlist',
      maxResults: 3,
      relevanceLanguage: 'en',
      safeSearch: 'strict',
      q: topicItem.query,
    }, apiKey),
  ]);

  const videoIds = (videoSearch.items || []).map((i) => i.id?.videoId).filter(Boolean);
  const playlistIds = (playlistSearch.items || []).map((i) => i.id?.playlistId).filter(Boolean);

  const videos = [];
  if (videoIds.length > 0) {
    const vData = await ytGet('videos', {
      part: 'snippet,contentDetails,statistics,status',
      id: videoIds.join(','),
    }, apiKey);
    for (const v of vData.items || []) {
      if (v.status?.embeddable !== true || v.status?.privacyStatus !== 'public') continue;
      videos.push({
        type: 'video',
        title: v.snippet?.title || '',
        channel: v.snippet?.channelTitle || '',
        length: formatDuration(v.contentDetails?.duration),
        views: v.statistics?.viewCount ?? '',
        date: (v.snippet?.publishedAt || '').slice(0, 10),
        link: `https://www.youtube.com/watch?v=${v.id}`,
      });
    }
  }

  const playlists = [];
  if (playlistIds.length > 0) {
    const pData = await ytGet('playlists', {
      part: 'snippet,contentDetails,status',
      id: playlistIds.join(','),
    }, apiKey);
    for (const p of pData.items || []) {
      if (p.status?.privacyStatus !== 'public' || !(p.contentDetails?.itemCount > 0)) continue;
      playlists.push({
        type: 'playlist',
        title: p.snippet?.title || '',
        channel: p.snippet?.channelTitle || '',
        length: `${p.contentDetails.itemCount} videos`,
        views: '',
        date: (p.snippet?.publishedAt || '').slice(0, 10),
        link: `https://www.youtube.com/playlist?list=${p.id}`,
      });
    }
  }

  // Pick up to 3 results: prefer up to 2 embeddable videos + 1 playlist, filling any remaining slot.
  const selected = [];
  selected.push(...videos.slice(0, 2));
  if (playlists.length > 0 && selected.length < 3) {
    selected.push(playlists[0]);
  }
  for (const v of videos.slice(2)) {
    if (selected.length >= 3) break;
    selected.push(v);
  }
  for (const p of playlists.slice(1)) {
    if (selected.length >= 3) break;
    selected.push(p);
  }
  return selected;
}

function parseLimitArg() {
  const idx = process.argv.indexOf('--limit');
  if (idx !== -1 && process.argv[idx + 1]) {
    const n = Number(process.argv[idx + 1]);
    if (!Number.isInteger(n) || n < 1) throw new Error('--limit must be a positive integer.');
    return n;
  }
  return Infinity;
}

async function loadProgress() {
  if (!existsSync(PROGRESS_PATH)) return { completedKeys: [] };
  const raw = await readFile(PROGRESS_PATH, 'utf8');
  const parsed = JSON.parse(raw);
  return { completedKeys: Array.isArray(parsed.completedKeys) ? parsed.completedKeys : [] };
}

async function saveProgress(progress) {
  await writeFile(PROGRESS_PATH, `${JSON.stringify(progress, null, 2)}\n`, 'utf8');
}

async function ensureCsvHeader() {
  if (!existsSync(CSV_PATH)) {
    await writeFile(CSV_PATH, `${CSV_HEADERS.join(',')}\n`, 'utf8');
  }
}

async function main() {
  const apiKey = await loadApiKey();
  const limit = parseLimitArg();
  const progress = await loadProgress();
  const doneSet = new Set(progress.completedKeys);

  await ensureCsvHeader();

  const remaining = TOPICS.filter((t) => !doneSet.has(t.key));
  const batch = Number.isFinite(limit) ? remaining.slice(0, limit) : remaining;

  console.log(`Total topics: ${TOPICS.length} | Already searched: ${doneSet.size} | Searching now: ${batch.length}`);

  let searchedThisRun = 0;
  for (const item of batch) {
    try {
      const results = await searchTopic(item, apiKey);
      const rows = results.map((r) => [
        item.course,
        item.topicId,
        item.topic,
        r.type,
        r.title,
        r.channel,
        r.length,
        r.views,
        r.date,
        r.link,
        '',
      ].map(escapeCsv).join(','));

      if (rows.length > 0) {
        await appendFile(CSV_PATH, `${rows.join('\n')}\n`, 'utf8');
      }

      doneSet.add(item.key);
      progress.completedKeys = Array.from(doneSet);
      await saveProgress(progress);
      searchedThisRun++;
      console.log(`[${doneSet.size}/${TOPICS.length}] ${item.course} ${item.topicId}: saved ${results.length} candidate(s)`);
    } catch (err) {
      if (err.isQuota) {
        console.warn(`Daily quota reached after ${searchedThisRun} topic(s) this run. Progress saved (${doneSet.size}/${TOPICS.length} done). Re-run later to resume.`);
        return;
      }
      throw err;
    }
  }

  console.log(`Done. Searched ${searchedThisRun} topic(s) this run. Total completed: ${doneSet.size}/${TOPICS.length}.`);
}

main().catch((err) => {
  console.error('Error:', err.message);
  process.exit(1);
});
