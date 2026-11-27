import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT_DIR = path.join(ROOT, 'public', 'data');
fs.mkdirSync(OUT_DIR, { recursive: true });

const DOWNLOADS = 'C:\\Users\\DanyaDayZ\\Downloads';
const WORKBUDDY_DATA =
  'C:\\Users\\DanyaDayZ\\WorkBuddy\\2026-11-20-13-25-31\\korean-app\\data';

const APKG_FILES = {
  topik6000: path.join(DOWNLOADS, 'Topik6000_Korean_Vocab.apkg'),
  evitaSentences: path.join(DOWNLOADS, 'Korean_Grammar_Sentences_by_Evita.apkg'),
  ttmik500: path.join(
    DOWNLOADS,
    'TTMIKs_First_500_Korean_Words_by_Retro_picturesaudio.apkg'
  ),
  evitaHanja: path.join(DOWNLOADS, 'Korean_Hanja_by_Evita.apkg'),
};
const HANFLOW_TSV = path.join(
  DOWNLOADS,
  'HanFlow_Korean_Anki_Export_2026-10-27.tsv'
);

function decodeHtml(str) {
  if (!str) return '';
  return str
    .replace(/\[sound:[^\]]*\]/gi, '')
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<\/(div|p|li|tr)>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&ldquo;|&rdquo;/gi, '"')
    .replace(/&lsquo;|&rsquo;|&#39;/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractApkgDatabases(tmpDir) {
  const jobs = Object.entries(APKG_FILES)
    .filter(([, p]) => fs.existsSync(p))
    .map(([key, p]) => `${key}|${p}|${path.join(tmpDir, `${key}.sqlite`)}`);

  const psScript = `
Add-Type -AssemblyName System.IO.Compression.FileSystem
$items = @(
${jobs.map((j) => `  '${j.replace(/'/g, "''")}'`).join(',\n')}
)
foreach ($item in $items) {
  $parts = $item.Split('|')
  $src = $parts[1]
  $dst = $parts[2]
  $z = [System.IO.Compression.ZipFile]::OpenRead($src)
  $entry = $z.GetEntry('collection.anki2')
  if ($entry) {
    [System.IO.Compression.ZipFileExtensions]::ExtractToFile($entry, $dst, $true)
  }
  $z.Dispose()
}
`;
  const psPath = path.join(tmpDir, 'extract.ps1');
  fs.writeFileSync(psPath, psScript, 'utf8');
  execFileSync(
    'powershell',
    ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', psPath],
    { stdio: 'pipe' }
  );
}

function readAnkiNotes(sqlitePath) {
  const db = new DatabaseSync(sqlitePath, { readOnly: true });
  const col = db.prepare('SELECT models FROM col').get();
  const models = JSON.parse(col.models);
  const rows = db.prepare('SELECT id, mid, flds, tags FROM notes ORDER BY id').all();
  db.close();

  return rows.map((r) => {
    const model = models[String(r.mid)];
    const fieldNames = model ? model.flds.map((f) => f.name) : [];
    const rawValues = r.flds.split('\x1f');
    const fields = {};
    fieldNames.forEach((name, idx) => {
      fields[name] = decodeHtml(rawValues[idx] ?? '');
    });
    return {
      id: r.id,
      rawValues: rawValues.map(decodeHtml),
      fields,
      tags: (r.tags || '').trim(),
    };
  });
}

function mapComplexity(raw) {
  const stars = (raw || '').match(/⭐|★/g)?.length ?? 0;
  if (stars >= 3) return 'hard';
  if (stars === 2) return 'medium';
  return 'easy';
}

function normalizePos(raw) {
  const lower = (raw || '').toLowerCase();
  if (lower.includes('noun')) return 'noun';
  if (lower.includes('verb')) return 'verb';
  if (lower.includes('adj')) return 'adjective';
  if (lower.includes('adv')) return 'adverb';
  return lower || 'expression';
}

function buildAnkiDecksAndVocab(tmpDir) {
  // 1. TOPIK 6000
  const t6Notes = readAnkiNotes(path.join(tmpDir, 'topik6000.sqlite'));
  const seenWords = new Set();
  const vocabEntries = [];

  for (const n of t6Notes) {
    const word = n.fields['Word'] || n.rawValues[1] || '';
    const english = n.fields['English'] || n.rawValues[5] || '';
    if (!word || !english || seenWords.has(word)) continue;
    seenWords.add(word);

    const freq = parseInt(n.fields['Frequency'] || n.rawValues[0] || '0', 10) || vocabEntries.length + 1;
    const pos = normalizePos(n.fields['Classification'] || n.rawValues[2] || '');
    const difficulty = mapComplexity(n.fields['Complexity'] || n.rawValues[3] || '');
    const hanja = n.fields['Hanja/Ref.'] || n.rawValues[4] || '';
    const note = n.fields['Note'] || n.rawValues[8] || '';

    vocabEntries.push({
      id: `t6-${vocabEntries.length + 1}`,
      n: freq,
      w: word,
      p: pos,
      d: difficulty,
      h: hanja,
      e: english,
      note,
    });
  }

  vocabEntries.sort((a, b) => a.n - b.n);

  const toCard = (prefix, idx, v) => ({
    id: `${prefix}-${idx + 1}`,
    front: v.w,
    romanization: '',
    pos: v.p,
    difficulty: v.d,
    meaning: v.e,
    exampleKo: '',
    exampleEn: '',
    note: [v.h ? `Hanja: ${v.h}` : '', v.note].filter(Boolean).join(' · ') || undefined,
  });

  const essential = vocabEntries.filter((v) => v.n <= 1000);
  const intermediate = vocabEntries.filter((v) => v.n > 1000 && v.n <= 3000);
  const advanced = vocabEntries.filter((v) => v.n > 3000);

  // 2. TTMIK First 500
  const ttmikNotes = readAnkiNotes(path.join(tmpDir, 'ttmik500.sqlite'));
  const ttmikCards = [];
  const seenTtmik = new Set();
  for (const n of ttmikNotes) {
    const ko = n.fields['Korean'] || n.fields['Front'] || n.rawValues[0] || '';
    const en = n.fields['English'] || n.fields['Back'] || n.rawValues[1] || '';
    if (!ko || !en || seenTtmik.has(ko)) continue;
    seenTtmik.add(ko);
    ttmikCards.push({
      id: `ttmik-${ttmikCards.length + 1}`,
      front: ko,
      romanization: '',
      pos: 'word',
      difficulty: 'easy',
      meaning: en,
      exampleKo: '',
      exampleEn: '',
      note: n.tags ? `Tag: ${n.tags}` : undefined,
    });
  }

  // 3. Evita Grammar Sentences
  const sentNotes = readAnkiNotes(path.join(tmpDir, 'evitaSentences.sqlite'));
  const sentCards = [];
  const seenSent = new Set();
  for (const n of sentNotes) {
    const ko = n.fields['Korean'] || n.fields['Front'] || n.rawValues[0] || '';
    const en = n.fields['Translation'] || n.fields['Back'] || n.rawValues[1] || '';
    if (!ko || !en || seenSent.has(ko)) continue;
    seenSent.add(ko);
    const alt = n.fields['Alternative Translation'] || '';
    const extraNote = n.fields['Notes'] || '';
    const tags = n.tags || '';
    const diff = tags.includes('dif3')
      ? 'hard'
      : tags.includes('dif2')
      ? 'medium'
      : 'easy';
    sentCards.push({
      id: `evsent-${sentCards.length + 1}`,
      front: ko,
      romanization: '',
      pos: 'sentence',
      difficulty: diff,
      meaning: en,
      exampleKo: '',
      exampleEn: '',
      note:
        [alt ? `Alt: ${alt}` : '', extraNote].filter(Boolean).join(' · ') ||
        undefined,
    });
  }

  // 4. Evita Hanja
  const hanjaNotes = readAnkiNotes(path.join(tmpDir, 'evitaHanja.sqlite'));
  const hanjaCards = [];
  for (const n of hanjaNotes) {
    const hanja = n.fields['Hanja'] || n.rawValues[0] || '';
    const radical = n.fields['Radical'] || n.rawValues[1] || '';
    const mk = n.fields['Meaning_K'] || n.rawValues[2] || '';
    const reading = n.fields['Reading'] || n.rawValues[3] || '';
    const me = n.fields['Meaning_E'] || n.rawValues[4] || '';
    const examples = n.fields['Examples'] || n.rawValues[5] || '';
    if (!hanja || !me) continue;
    hanjaCards.push({
      id: `evhanja-${hanjaCards.length + 1}`,
      front: `${hanja} (${mk} ${reading})`.trim(),
      romanization: reading,
      pos: 'hanja',
      difficulty: 'medium',
      meaning: me,
      exampleKo: examples,
      exampleEn: '',
      note: radical ? `Radical: ${radical}` : undefined,
    });
  }

  // 5. HanFlow TSV
  const hanflowCards = [];
  if (fs.existsSync(HANFLOW_TSV)) {
    const lines = fs
      .readFileSync(HANFLOW_TSV, 'utf8')
      .split(/\r?\n/)
      .filter((l) => l && !l.startsWith('#'));
    for (let i = 1; i < lines.length; i += 1) {
      const cols = lines[i].split('\t');
      if (cols.length < 2) continue;
      const frontHtml = cols[0];
      const backHtml = cols[1];
      const frontMatch = frontHtml.match(/<div[^>]*>([^<]+)<\/div>/i);
      const meanMatch = backHtml.match(/<div[^>]*>([^<]+)<\/div>/i);
      const front = decodeHtml(frontMatch ? frontMatch[1] : frontHtml);
      const meaning = decodeHtml(meanMatch ? meanMatch[1] : backHtml);
      const backText = decodeHtml(backHtml);
      if (!front || !meaning) continue;
      hanflowCards.push({
        id: `hanflow-${hanflowCards.length + 1}`,
        front,
        romanization: '',
        pos: 'expression',
        difficulty: 'medium',
        meaning,
        exampleKo: '',
        exampleEn: '',
        note: backText,
      });
    }
  }

  const decks = [
    {
      id: 'anki-topik6000-1',
      title: 'TOPIK 6000 — Essential (1–1000)',
      subtitle: 'Top 1,000 high-frequency words from Topik6000_Korean_Vocab.apkg',
      category: 'TOPIK I–II',
      source: 'anki',
      dailyNewLimit: 20,
      dailyReviewLimit: 100,
      cards: essential.map((v, idx) => toCard('t6e', idx, v)),
    },
    {
      id: 'anki-topik6000-2',
      title: 'TOPIK 6000 — Intermediate (1001–3000)',
      subtitle: 'Core TOPIK II vocabulary from Topik6000_Korean_Vocab.apkg',
      category: 'TOPIK II',
      source: 'anki',
      dailyNewLimit: 20,
      dailyReviewLimit: 100,
      cards: intermediate.map((v, idx) => toCard('t6m', idx, v)),
    },
    {
      id: 'anki-topik6000-3',
      title: 'TOPIK 6000 — Advanced (3001+)',
      subtitle: 'Upper-intermediate & advanced words from Topik6000_Korean_Vocab.apkg',
      category: 'TOPIK II',
      source: 'anki',
      dailyNewLimit: 20,
      dailyReviewLimit: 100,
      cards: advanced.map((v, idx) => toCard('t6a', idx, v)),
    },
    {
      id: 'anki-ttmik-500',
      title: 'TTMIK First 500 Korean Words',
      subtitle: 'Beginner essential words from TTMIK 500 Anki deck',
      category: 'TOPIK I',
      source: 'anki',
      dailyNewLimit: 20,
      dailyReviewLimit: 100,
      cards: ttmikCards,
    },
    {
      id: 'anki-evita-sentences',
      title: 'Evita Korean Grammar Sentences',
      subtitle: 'Natural sentence immersion from Korean_Grammar_Sentences_by_Evita.apkg',
      category: 'Grammar & Sentences',
      source: 'anki',
      dailyNewLimit: 20,
      dailyReviewLimit: 100,
      cards: sentCards,
    },
    {
      id: 'anki-evita-hanja',
      title: 'Evita Korean Hanja (314)',
      subtitle: 'Sino-Korean root characters & vocabulary compounds',
      category: 'Hanja',
      source: 'anki',
      dailyNewLimit: 15,
      dailyReviewLimit: 80,
      cards: hanjaCards,
    },
    {
      id: 'anki-hanflow-tsv',
      title: 'HanFlow Drama Immersion',
      subtitle: 'Imported from HanFlow_Korean_Anki_Export_2026-10-27.tsv',
      category: 'Immersion',
      source: 'anki',
      dailyNewLimit: 20,
      dailyReviewLimit: 100,
      cards: hanflowCards,
    },
  ];

  return { decks, vocabEntries };
}

function countHangul(text) {
  return (text.match(/[\uAC00-\uD7A3]/g) || []).length;
}

function buildPastExams() {
  const testsPath = path.join(WORKBUDDY_DATA, 'tests.json');
  const rawTests = JSON.parse(fs.readFileSync(testsPath, 'utf8'));

  const allowedListening = new Set([
    '35th-ii-li',
    '41st-i-li',
    '41st-ii-li',
    '60th-i-li',
    '60th-ii-li',
  ]);

  const exams = [];

  for (const t of rawTests) {
    if (t.id === '35th-i-re') continue; // Raw Q31-33 key shifted; curated 35th TOPIK I covers it
    if (t.section === 'Listening' && !allowedListening.has(t.id)) continue;

    const cleanQuestions = [];
    for (const q of t.questions || []) {
      if (!Array.isArray(q.o) || q.o.length !== 4) continue;
      if (q.o.some((opt) => !String(opt || '').trim())) continue;
      if (typeof q.a !== 'number' || q.a < 0 || q.a > 3) continue;

      if (t.section === 'Reading') {
        const cleanBody = ((q.q || '') + ' ' + (q.x || ''))
          .replace(/\(?\d+\s*점\)?/g, '')
          .trim();
        if (countHangul(cleanBody) < 12) continue;

        const prompt = (q.q || '').trim() || '다음 글을 읽고 물음에 답하십시오.';
        cleanQuestions.push({
          id: `past-${t.id}-q${q.n}`,
          number: q.n,
          typeLabel: `Official ${t.session} · Reading (${q.p || 2}점)`,
          instruction: q.i || undefined,
          prompt,
          passage: q.x || undefined,
          options: q.o.map((x) => String(x).trim()),
          correctIndex: q.a,
          points: q.p || 2,
        });
      } else {
        // Listening
        if (t.level === 'II' && q.n < 4) continue;
        const tr = (q.t || '').trim();
        if (countHangul(tr) < 12) continue;

        const prompt =
          (q.q || '').trim() ||
          '다음을 듣고 알맞은 대답이나 이어질 말을 고르십시오.';
        cleanQuestions.push({
          id: `past-${t.id}-q${q.n}`,
          number: q.n,
          typeLabel: `Official ${t.session} · Listening (${q.p || 2}점)`,
          instruction: q.i || undefined,
          prompt,
          transcript: tr,
          options: q.o.map((x) => String(x).trim()),
          correctIndex: q.a,
          points: q.p || 2,
        });
      }
    }

    if (cleanQuestions.length === 0) continue;

    const sessionNum = t.session.replace(/\D/g, '');
    const levelLabel = t.level === 'I' ? 'TOPIK I' : 'TOPIK II';
    const sectionKr = t.section === 'Listening' ? '듣기' : '읽기';
    const durationMinutes =
      t.level === 'I'
        ? t.section === 'Listening'
          ? 25
          : 40
        : t.section === 'Listening'
        ? 40
        : 60;

    exams.push({
      id: `official-${t.id}`,
      title: `제${sessionNum}회 한국어능력시험`,
      subtitle: `${t.session} ${levelLabel} · Official ${t.section} Paper`,
      level: levelLabel,
      section: `${t.section} (${sectionKr})`,
      durationMinutes,
      isOfficialPastPaper: true,
      session: t.session,
      questions: cleanQuestions,
    });
  }

  // Sort newest TOPIK session first (60th -> 35th), Reading before Listening
  exams.sort((a, b) => {
    const na = parseInt(a.session.replace(/\D/g, ''), 10) || 0;
    const nb = parseInt(b.session.replace(/\D/g, ''), 10) || 0;
    if (nb !== na) return nb - na;
    return a.section.localeCompare(b.section);
  });

  return exams;
}

function normalizePattern(p) {
  return p.replace(/[\s()\-/~]/g, '').toLowerCase();
}

function buildExtraGrammar() {
  const existingPatterns = new Set([
    '-(으)ㄴ 채(로)',
    '-(으)ㄹ 뿐만 아니라',
    '-는 바람에',
    '-(으)ㄴ/는 반면에',
    '-기 마련이다',
    '-(으)ㄹ 뻔하다',
    '-(으)ㄹ수록',
    '-도록',
    '-아/어 보이다',
    '-(으)면서',
    '-기 때문에',
    '-(으)ㄴ/는데',
  ].map(normalizePattern));

  const rawGrammar = JSON.parse(
    fs.readFileSync(path.join(WORKBUDDY_DATA, 'grammar.json'), 'utf8')
  );

  const extra = [];
  for (const g of rawGrammar) {
    if (existingPatterns.has(normalizePattern(g.ko))) continue;
    const structs = Array.isArray(g.structs) ? g.structs : [];
    const formula = structs.map((s) => s.form).filter(Boolean).join(' | ') || g.ko;
    const examples = [];
    for (const s of structs) {
      for (const ex of s.ex || []) {
        if (ex.ko && ex.en) {
          examples.push({
            ko: ex.ko,
            highlight: g.ko.replace(/^-/, '').replace(/\(으\)/g, ''),
            en: ex.en,
          });
        }
      }
    }

    extra.push({
      id: `extra-${g.id}`,
      pattern: g.ko,
      title: g.desc.split(':')[0].slice(0, 56),
      level: g.level === 'I' ? 'TOPIK I' : 'TOPIK II',
      category: (g.tags && g.tags[g.tags.length - 1]) || 'Core Grammar',
      description: g.desc,
      formula,
      usageRules: [
        g.usage,
        ...structs.map((s) => s.note).filter(Boolean),
      ].filter(Boolean),
      examples: examples.slice(0, 4),
    });
  }
  return extra;
}

function main() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'topik-anki-'));
  try {
    extractApkgDatabases(tmpDir);
    const { decks, vocabEntries } = buildAnkiDecksAndVocab(tmpDir);
    const pastExams = buildPastExams();
    const extraGrammar = buildExtraGrammar();

    fs.writeFileSync(
      path.join(OUT_DIR, 'anki-decks.json'),
      JSON.stringify(decks)
    );
    fs.writeFileSync(
      path.join(OUT_DIR, 'vocab-index.json'),
      JSON.stringify(vocabEntries)
    );
    fs.writeFileSync(
      path.join(OUT_DIR, 'past-exams.json'),
      JSON.stringify(pastExams)
    );
    fs.writeFileSync(
      path.join(OUT_DIR, 'grammar-extra.json'),
      JSON.stringify(extraGrammar)
    );

    const totalCards = decks.reduce((s, d) => s + d.cards.length, 0);
    const totalPastQ = pastExams.reduce((s, e) => s + e.questions.length, 0);
    console.log('=== ASSET INGESTION COMPLETE ===');
    console.log(
      `Anki Decks: ${decks.length} decks, ${totalCards} cards`
    );
    for (const d of decks) {
      console.log(`  - ${d.id}: ${d.title} (${d.cards.length} cards)`);
    }
    console.log(`Vocab Index: ${vocabEntries.length} unique TOPIK 6000 words`);
    console.log(
      `Official Past Exams: ${pastExams.length} exams, ${totalPastQ} clean questions`
    );
    console.log(`Extra Grammar Guides: ${extraGrammar.length} guides`);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

main();
