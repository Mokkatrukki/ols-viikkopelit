import { test, expect, describe } from 'bun:test';
import * as path from 'path';
import { parseOlsPage, parsePdfName, pickPdfs, parseOlsPdf, parseOlsItems, applyPdfParseResult, makeTeamMatcher, OLS_PARSER_VERSION } from './ols.ts';
import type { OlsPdf, PdfItem } from './ols.ts';

const FIX = path.join(import.meta.dir, '../test/fixtures');
const page = parseOlsPage(await Bun.file(`${FIX}/ols-talviliiga-2026-11-15.html`).text());

describe('OLS page', () => {
  test('season, venue and game days', () => {
    expect(page.season).toBe('2026-27');
    expect(page.location).toBe('Pörhö Areena');
    expect(page.hours).toBe('9.00–19.00');
    expect(page.days).toEqual(['2026-11-21', '2026-12-05', '2027-01-16', '2027-02-13', '2027-03-20']);
  });

  test('series per age group and level', () => {
    expect(page.series.length).toBe(10);
    const u6ep = page.series.find(s => s.id === 'OLS 3v3 U6 (2021) EP')!;
    expect(u6ep.teams).toEqual(['OLS Belgia 21 Anderlecht', 'OLS Kreikka 21 AEK', 'OLS Ruotsi 21 AIK', 'OsPa P21']);
    const u8vp = page.series.find(s => s.id === 'OLS 4v4 U8 (2019) VP')!;
    expect(u8vp.teams.length).toBe(10);
    expect(u8vp.teams.at(-1)).toBe('Villan Pojat juniorit 2019');
    expect(u8vp.days.length).toBe(5);
  });

  test('no html leaks into team names', () => {
    expect(page.series.flatMap(s => s.teams).some(t => /[<>="]/.test(t))).toBe(false);
  });
});

describe('PDF discovery', () => {
  test('file name', () => {
    expect(parsePdfName('https://x/Talviliiga221125a.pdf')).toEqual({ date: '2025-11-22', revision: 1 });
    expect(parsePdfName('https://x/Talviliiga221125.pdf')).toEqual({ date: '2025-11-22', revision: 0 });
    expect(parsePdfName('https://x/Kenttakartta-talviliiga-25.11.pdf')).toBeNull();
  });

  test('newest revision of season days only', () => {
    const picked = pickPdfs([
      'https://ols.fi/wp-content/uploads/2026/04/Talviliiga110426a.pdf',   // last season
      'https://ols.fi/wp-content/uploads/2026/11/Talviliiga211126.pdf',
      'https://ols.fi/wp-content/uploads/2026/11/Talviliiga211126b.pdf',
      'https://ols.fi/wp-content/uploads/2026/11/Talviliiga211126a.pdf',
    ], page.days);
    expect(picked.map(p => p.url.split('/').pop())).toEqual(['Talviliiga211126b.pdf']);
  });
});

describe('team matcher', () => {
  const m = makeTeamMatcher(['OLS Kreikka 17 AEK', 'KKP Oranssi 2017', 'OLS Espanja 18 Barcelona', 'ONS 2017 Punainen']);
  test('drops OLS prefix', () => expect(m('Kreikka 17 AEK').name).toBe('OLS Kreikka 17 AEK'));
  test('word order and year', () => expect(m('KKP 2017 Oranssi').name).toBe('KKP Oranssi 2017'));
  test('small typo', () => expect(m('Espanja 18 Barelona').name).toBe('OLS Espanja 18 Barcelona'));
  test('unknown stays', () => expect(m('Ruotsi 19 Örebro')).toEqual({ name: 'Ruotsi 19 Örebro', matched: false }));
});

describe('schedule PDF (last season format)', async () => {
  const buf = new Uint8Array(await Bun.file(`${FIX}/ols-pdf/Talviliiga221125a.pdf`).arrayBuffer());
  const r = await parseOlsPdf(buf, { date: '2025-11-22', location: page.location, series: page.series });

  test('all games found', () => {
    expect(r.documentDate).toBe('2025-11-22');
    expect(r.games.length).toBe(102);
  });
  test('fields 1A–2D', () => {
    expect([...new Set(r.games.map(g => g.field))].sort())
      .toEqual(['1A', '1B', '1C', '1D', '2A', '2B', '2C', '2D'].map(f => `Kenttä ${f}`));
  });
  test('times and durations', () => {
    expect(r.games.every(g => /^\d{2}:\d{2}$/.test(g.time))).toBe(true);
    expect(new Set(r.games.map(g => g.gameDuration))).toEqual(new Set(['15 min', '20 min']));
  });
  test('short names mapped to registered teams', () => {
    expect(r.games.some(g => g.team1 === 'OLS Kreikka 17 AEK' || g.team2 === 'OLS Kreikka 17 AEK')).toBe(true);
  });
  test('game type from this season age groups', () => {
    const g = r.games.find(g => /\b20\b/.test(g.team1))!;
    expect(g.gameType).toBe('3v3');
  });
});

describe('schedule PDF (2026-12-05: two blocks per row, hyphen in team name)', async () => {
  const buf = new Uint8Array(await Bun.file(`${FIX}/ols-pdf/Talviliiga051226b.pdf`).arrayBuffer());
  const r = await parseOlsPdf(buf, { date: '2026-12-05', location: page.location, series: page.series });

  test('no unreadable games', () => {
    expect(r.warnings.filter(w => w.includes('ei saatu luettua'))).toEqual([]);
    expect(r.games.length).toBe(144);
  });
  test('"Ii - Futis 2017" is one team', () => {
    const g = r.games.filter(g => g.team1 === 'Ii - Futis 2017' || g.team2 === 'Ii - Futis 2017');
    expect(g.length).toBe(4);
    expect(g.some(x => x.time === '17:45' && x.team2 === 'OLS Kreikka 17 PAOK')).toBe(true);
  });
  test('right-hand block uses its own time column', () => {
    const g = r.games.find(g => g.team1 === 'OsPa P20 Sininen' && g.field === 'Kenttä 1C')!;
    expect(g.time).toBe('11:50');
  });
});

describe('OLS PDF dash handling and empty-parse guard (M18)', () => {
  test('parses en-dash and em-dash time ranges and team separators', () => {
    const items: PdfItem[] = [
      { text: 'OTTELUOHJELMA 16.01.2027 1 x 20 min', x: 10, y: 700, w: 200 },
      { text: 'Kenttä 1A', x: 120, y: 660, w: 60 },
      { text: 'Kenttä 1B', x: 260, y: 660, w: 60 },
      { text: '11.20–11.40', x: 10, y: 620, w: 50 },
      { text: '2017', x: 70, y: 620, w: 25 },
      { text: 'Kreikka 17 AEK – Belgia 17 Anderlecht', x: 110, y: 620, w: 80 },
      { text: '11.45—12.05', x: 10, y: 590, w: 50 },
      { text: '2017', x: 70, y: 590, w: 25 },
      { text: 'Kreikka 17 PAOK — Villan Pojat juniorit 2017', x: 250, y: 590, w: 80 },
    ];
    const r = parseOlsItems([items], { date: '2027-01-16', location: page.location, series: page.series });
    expect(r.warnings).toEqual([]);
    expect(r.documentDate).toBe('2027-01-16');
    expect(r.games).toEqual([
      {
        date: '2027-01-16',
        time: '11:20',
        field: 'Kenttä 1A',
        location: 'Pörhö Areena',
        gameType: '4v4',
        gameDuration: '20 min',
        team1: 'OLS Kreikka 17 AEK',
        team2: 'OLS Belgia 17 Anderlecht',
      },
      {
        date: '2027-01-16',
        time: '11:45',
        field: 'Kenttä 1B',
        location: 'Pörhö Areena',
        gameType: '4v4',
        gameDuration: '20 min',
        team1: 'OLS Kreikka 17 PAOK',
        team2: 'Villan Pojat juniorit 2017',
      },
    ]);
  });

  test('warns when a PDF yields zero games', () => {
    const items: PdfItem[] = [
      { text: 'OTTELUOHJELMA 16.01.2027', x: 10, y: 700, w: 150 },
      { text: 'Kenttä 1A', x: 120, y: 660, w: 60 },
      { text: '11.20 / 11.40', x: 10, y: 620, w: 50 },
      { text: 'Kreikka 17 AEK vs KKP 2017 Oranssi', x: 110, y: 620, w: 100 },
    ];
    const r = parseOlsItems([items], { date: '2027-01-16', location: page.location, series: page.series });
    expect(r.games).toEqual([]);
    expect(r.warnings).toEqual(['2027-01-16: PDF:stä ei löytynyt yhtään ottelua']);
  });

  test('applyPdfParseResult keeps previous games if re-parse returns zero games', () => {
    const prevGame = {
      date: '2027-01-16', time: '11:20', field: 'Kenttä 1A', location: 'Pörhö Areena',
      gameType: '4v4', gameDuration: '20 min', team1: 'OLS Kreikka 17 AEK', team2: 'KKP Oranssi 2017',
    };
    const prev: OlsPdf = {
      url: 'https://ols.fi/wp-content/uploads/2027/01/Talviliiga160127a.pdf',
      date: '2027-01-16',
      revision: 1,
      hash: 'old-hash',
      parserVersion: 2,
      games: [prevGame],
      warnings: ['old warning'],
    };
    const pdf: OlsPdf = { url: prev.url, date: prev.date, revision: prev.revision };
    const extra = applyPdfParseResult(pdf, prev, { games: [], warnings: ['2027-01-16: PDF:stä ei löytynyt yhtään ottelua'] }, 'new-hash');

    expect(pdf.games).toEqual([prevGame]);
    expect(pdf.hash).toBe('old-hash');
    expect(pdf.parserVersion).toBe(2);
    expect(pdf.warnings).toEqual(['old warning']);
    expect(extra).toEqual([
      '2027-01-16: PDF:stä ei löytynyt yhtään ottelua',
      `OLS PDF ${prev.url}: uudelleenjäsennys ei löytänyt otteluita, pidetään aiempi versio`,
    ]);
  });

  test('applyPdfParseResult replaces games and bumps parserVersion on non-empty parse', () => {
    const newGame = {
      date: '2027-01-16', time: '12:00', field: 'Kenttä 1B', location: 'Pörhö Areena',
      gameType: '4v4', gameDuration: '20 min', team1: 'OLS Kreikka 17 AEK', team2: 'ONS 2017 Punainen',
    };
    const pdf: OlsPdf = { url: 'https://ols.fi/Talviliiga160127a.pdf', date: '2027-01-16', revision: 1 };
    const extra = applyPdfParseResult(pdf, undefined, { games: [newGame], warnings: [] }, 'new-hash');

    expect(extra).toEqual([]);
    expect(pdf.games).toEqual([newGame]);
    expect(pdf.hash).toBe('new-hash');
    expect(pdf.parserVersion).toBe(OLS_PARSER_VERSION);
    expect(pdf.warnings).toEqual([]);
  });
});
