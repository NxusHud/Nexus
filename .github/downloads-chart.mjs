import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

/**
 * Baut die Download-Kurve für die READMEs:
 * - Holt alle Releases über die GitHub-API (nur Demo-Installer `.exe` zählen).
 * - Zeichnet eine monochrome SVG-Karte (Linie mit Punkt pro Release, Gesamtzahl oben rechts).
 * - Schreibt sie nach GITHUB_NxusHud/downloads-chart.svg.
 * Wird beim Demo-Publish automatisch aufgerufen und kann auch einzeln laufen:
 *   node scripts/downloads-chart.mjs
 */

const DEFAULT_API = 'https://api.github.com';
const OWNER = 'NxusHud';
const REPO = 'Nexus';

function githubToken() {
  const env = process.env.GH_TOKEN || process.env.GITHUB_TOKEN || process.env.GITHUB_RELEASE_TOKEN || '';
  if (env.trim()) return env.trim();
  try {
    const file = readFileSync(join(process.cwd(), '.env'), 'utf8');
    const match = file.match(/^GH_TOKEN\s*=\s*(.+)$/m);
    if (match) return match[1].trim().replace(/^["']|["']$/g, '');
  } catch {
    // Ohne .env bleibt der Aufruf ohne Token (öffentliche API, kleines Limit).
  }
  return '';
}

/** Holt alle Releases (auch über 100 Stück) über die GitHub-API. */
export async function fetchReleases({ apiBase = `${DEFAULT_API}/repos/${OWNER}/${REPO}`, token = githubToken(), fetchImpl = fetch } = {}) {
  const releases = [];
  const headers = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'nexus-downloads-chart',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
  for (let page = 1; page <= 20; page += 1) {
    const response = await fetchImpl(`${apiBase}/releases?per_page=100&page=${page}`, { headers });
    if (!response.ok) {
      throw new Error(`GitHub-Releases konnten nicht geladen werden (HTTP ${response.status}).`);
    }
    const batch = await response.json();
    if (!Array.isArray(batch)) break;
    releases.push(...batch);
    if (batch.length < 100) break;
  }
  return releases;
}

/** Wandelt Releases in Punkte um: pro Release die Downloads der Installer (.exe), aufsteigend nach Datum. */
export function buildDownloadPoints(releases) {
  const points = [];
  for (const release of releases) {
    const assets = Array.isArray(release?.assets) ? release.assets : [];
    const installers = assets.filter((asset) => typeof asset?.name === 'string' && asset.name.endsWith('.exe'));
    if (installers.length === 0) continue;
    const downloads = installers.reduce((sum, asset) => sum + (Number(asset.download_count) || 0), 0);
    const size = installers.reduce((sum, asset) => sum + (Number(asset.size) || 0), 0);
    const versionMatch = installers.map((asset) => asset.name.match(/Nexus-Demo-Setup-(\d+\.\d+\.\d+)\.exe$/)).find(Boolean);
    const tag = typeof release.tag_name === 'string' ? release.tag_name : '';
    const version = versionMatch ? versionMatch[1] : tag.replace(/^v/i, '') || 'unknown';
    const date = typeof release.published_at === 'string' && release.published_at ? release.published_at : release.created_at || '';
    points.push({ version, tag, date, downloads, size });
  }
  points.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
  return points;
}

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatNumber(value) {
  return Math.round(value).toLocaleString('en-US');
}

function formatDate(iso) {
  const time = Date.parse(iso);
  if (Number.isNaN(time)) return '';
  const d = new Date(time);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
}

function formatShortDate(iso) {
  const time = Date.parse(iso);
  if (Number.isNaN(time)) return '';
  const d = new Date(time);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[d.getUTCMonth()]} ${d.getUTCDate()}`;
}

/** Ganzzahlige Achsenschritte für etwa 4 Gitterlinien. */
function niceScale(maxValue) {
  const raw = Math.max(1, maxValue);
  const rough = raw / 4;
  const magnitude = Math.pow(10, Math.floor(Math.log10(rough)));
  const normalized = rough / magnitude;
  const stepNormalized = normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10;
  const step = Math.max(1, Math.round(stepNormalized * magnitude));
  const top = Math.max(step, Math.ceil(raw / step) * step);
  return { step, top };
}

/** Monotone kubische Kurve (Fritsch–Carlson), damit die Linie weich steigt/fällt und nicht überschwingt. */
function monotonePath(points) {
  const n = points.length;
  if (n === 0) return '';
  if (n === 1) return `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
  if (n === 2) {
    const [a, b] = points;
    return `M ${a.x.toFixed(2)} ${a.y.toFixed(2)} L ${b.x.toFixed(2)} ${b.y.toFixed(2)}`;
  }
  const dx = [];
  const slope = [];
  for (let i = 0; i < n - 1; i += 1) {
    const h = points[i + 1].x - points[i].x;
    dx.push(h);
    slope.push((points[i + 1].y - points[i].y) / h);
  }
  const tangent = new Array(n).fill(0);
  tangent[0] = slope[0];
  tangent[n - 1] = slope[n - 2];
  for (let i = 1; i < n - 1; i += 1) {
    if (slope[i - 1] * slope[i] <= 0) tangent[i] = 0;
    else {
      const w1 = 2 * dx[i] + dx[i - 1];
      const w2 = dx[i] + 2 * dx[i - 1];
      tangent[i] = (w1 + w2) / (w1 / slope[i - 1] + w2 / slope[i]);
    }
  }
  let d = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
  for (let i = 0; i < n - 1; i += 1) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const h = dx[i] / 3;
    const c1x = p0.x + h;
    const c1y = p0.y + tangent[i] * h;
    const c2x = p1.x - h;
    const c2y = p1.y - tangent[i + 1] * h;
    d += ` C ${c1x.toFixed(2)} ${c1y.toFixed(2)}, ${c2x.toFixed(2)} ${c2y.toFixed(2)}, ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`;
  }
  return d;
}

/** Zeichnet die komplette SVG-Karte. */
export function renderDownloadsChart(points, options = {}) {
  const updated = options.updated ?? new Date();
  const W = 800;
  const H = 404;
  const total = points.reduce((sum, point) => sum + point.downloads, 0);
  const maxDownloads = points.reduce((max, point) => Math.max(max, point.downloads), 0);
  const { step, top } = niceScale(maxDownloads);

  const plotL = 64;
  const plotR = 736;
  const plotT = 148;
  const plotB = 258;

  const xFor = (index) => {
    if (points.length <= 1) return (plotL + plotR) / 2;
    const pad = 56;
    const usable = plotR - plotL - pad * 2;
    return plotL + pad + (index / (points.length - 1)) * usable;
  };
  const yFor = (value) => plotB - (value / top) * (plotB - plotT);

  const plotted = points.map((point, index) => ({ ...point, x: xFor(index), y: yFor(point.downloads) }));
  const linePath = monotonePath(plotted);
  const areaPath =
    plotted.length > 1
      ? `${linePath} L ${plotted[plotted.length - 1].x.toFixed(2)} ${plotB} L ${plotted[0].x.toFixed(2)} ${plotB} Z`
      : '';

  const grid = [];
  for (let value = 0; value <= top; value += step) {
    const y = yFor(value);
    grid.push(
      `<line x1="${plotL}" y1="${y.toFixed(2)}" x2="${plotR}" y2="${y.toFixed(2)}" stroke="${value === 0 ? '#27272A' : '#1C1C20'}" stroke-width="1"/>`,
      `<text x="${plotL - 12}" y="${(y + 3.5).toFixed(2)}" text-anchor="end" class="tick">${formatNumber(value)}</text>`
    );
  }

  const dots = plotted.map((point, index) => {
    const isLatest = index === plotted.length - 1;
    const label = `<text x="${point.x.toFixed(2)}" y="${(point.y - 18).toFixed(2)}" text-anchor="middle" class="${isLatest ? 'value value-latest' : 'value'}">${formatNumber(point.downloads)}</text>`;
    const dot = isLatest
      ? `<circle cx="${point.x.toFixed(2)}" cy="${point.y.toFixed(2)}" r="11" fill="#FFFFFF" fill-opacity="0.10"/>` +
        `<circle cx="${point.x.toFixed(2)}" cy="${point.y.toFixed(2)}" r="6" fill="#FFFFFF" stroke="#09090B" stroke-width="2"/>`
      : `<circle cx="${point.x.toFixed(2)}" cy="${point.y.toFixed(2)}" r="5" fill="#09090B" stroke="#FFFFFF" stroke-width="2.25"/>`;
    const xLabel =
      `<text x="${point.x.toFixed(2)}" y="286" text-anchor="middle" class="tag">v${escapeXml(point.version)}</text>` +
      `<text x="${point.x.toFixed(2)}" y="304" text-anchor="middle" class="date">${escapeXml(formatShortDate(point.date))}</text>`;
    return `<g>${label}${dot}${xLabel}</g>`;
  });

  const latestPoint = plotted.length > 0 ? plotted[plotted.length - 1] : null;
  const sizeLabel = latestPoint && latestPoint.size > 0 ? `${Math.round(latestPoint.size / (1024 * 1024))} MB` : '—';
  const stats = [
    { label: 'LATEST RELEASE', value: latestPoint ? `v${latestPoint.version}` : '—' },
    { label: 'RELEASED', value: latestPoint ? formatDate(latestPoint.date) : '—' },
    { label: 'INSTALLER SIZE', value: sizeLabel },
    { label: 'RELEASES', value: formatNumber(points.length) }
  ];
  const statsRow = stats
    .map((stat, index) => {
      const x = 40 + index * 180;
      return `<text x="${x}" y="350" class="stat-label">${escapeXml(stat.label)}</text>` +
        `<text x="${x}" y="374" class="stat-value">${escapeXml(stat.value)}</text>`;
    })
    .join('\n  ');

  const updatedLabel = formatDate(updated.toISOString());
  const aria = `Nexus demo downloads: ${formatNumber(total)} all-time installer downloads across ${points.length} release${points.length === 1 ? '' : 's'}.`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(aria)}">
  <title>Nexus Demo Downloads</title>
  <desc>${escapeXml(aria)}</desc>
  <defs>
    <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <filter id="glow" x="-10%" y="-30%" width="120%" height="160%">
      <feDropShadow dx="0" dy="0" stdDeviation="3.5" flood-color="#FFFFFF" flood-opacity="0.35"/>
    </filter>
    <style>
      text { font-family: 'Segoe UI', 'Helvetica Neue', Helvetica, Arial, sans-serif; }
      .kicker { font-size: 11px; font-weight: 700; letter-spacing: 2.5px; fill: #71717A; }
      .title { font-size: 25px; font-weight: 600; fill: #FFFFFF; letter-spacing: -0.2px; }
      .subtitle { font-size: 12px; fill: #A1A1AA; }
      .total { font-size: 46px; font-weight: 700; fill: #FFFFFF; }
      .total-label { font-size: 11px; font-weight: 600; letter-spacing: 1.2px; fill: #71717A; }
      .tick { font-size: 10.5px; fill: #71717A; }
      .value { font-size: 12.5px; font-weight: 600; fill: #FFFFFF; }
      .value-latest { font-size: 14px; font-weight: 700; }
      .tag { font-size: 12.5px; font-weight: 600; fill: #E4E4E7; }
      .date { font-size: 10.5px; fill: #71717A; }
      .stat-label { font-size: 10px; font-weight: 600; letter-spacing: 1.2px; fill: #71717A; }
      .stat-value { font-size: 15px; font-weight: 600; fill: #E4E4E7; }
      .footer { font-size: 10.5px; fill: #52525B; }
    </style>
  </defs>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="16" fill="#09090B" stroke="#27272A"/>
  <text x="40" y="40" class="kicker">NEXUS</text>
  <text x="40" y="70" class="title">Demo Downloads</text>
  <text x="40" y="92" class="subtitle">Installer downloads by release</text>
  <text x="760" y="68" text-anchor="end" class="total">${formatNumber(total)}</text>
  <text x="760" y="92" text-anchor="end" class="total-label">ALL-TIME DOWNLOADS</text>
  <line x1="40" y1="112" x2="760" y2="112" stroke="#1F1F24" stroke-width="1"/>
  ${grid.join('\n  ')}
  ${areaPath ? `<path d="${areaPath}" fill="url(#area)"/>` : ''}
  ${plotted.length > 0 ? `<path d="${linePath}" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" filter="url(#glow)"/>` : ''}
  ${dots.join('\n  ')}
  <line x1="40" y1="326" x2="760" y2="326" stroke="#1F1F24" stroke-width="1"/>
  ${statsRow}
  <text x="40" y="396" class="footer">github.com/NxusHud/Nexus</text>
  <text x="760" y="396" text-anchor="end" class="footer">Updated ${escapeXml(updatedLabel)}</text>
</svg>
`;
}

/** Entfernt nur das "Updated <Datum>"-Datum aus der SVG, um zwei Stände inhaltlich zu vergleichen. */
function stripUpdatedDate(svg) {
  return svg.replace(/(<text[^>]*class="footer"[^>]*>Updated )[^<]*(<\/text>)/, '$1$2');
}

/** Schreibt die SVG nur neu, wenn sich die Zahlen oder die Karte geändert haben. Ist nur das
 * "Updated"-Datum anders, bleibt die alte Datei stehen – so entsteht kein leerer Commit. */
function writeChartIfChanged(outPath, svg) {
  let output = svg;
  if (existsSync(outPath)) {
    const previous = readFileSync(outPath, 'utf8');
    if (stripUpdatedDate(previous) === stripUpdatedDate(svg)) output = previous;
  }
  if (!existsSync(dirname(outPath))) mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, output, 'utf8');
  return output;
}

/** Holt die Zahlen, zeichnet die Karte und schreibt sie nach GITHUB_NxusHud/downloads-chart.svg. */
export async function generateDownloadsChart(options = {}) {
  const root = options.root ?? process.cwd();
  const apiBase = options.apiBase ?? `${DEFAULT_API}/repos/${options.owner ?? OWNER}/${options.repo ?? REPO}`;
  const releases = options.releases ?? (await fetchReleases({ apiBase, token: options.token ?? githubToken() }));
  const points = buildDownloadPoints(releases);
  const svg = renderDownloadsChart(points, options);
  const outPath = options.outPath ?? join(root, 'GITHUB_NxusHud', 'downloads-chart.svg');
  const output = writeChartIfChanged(outPath, svg);
  return { svg: output, path: outPath, points, total: points.reduce((sum, point) => sum + point.downloads, 0) };
}

/** Holt die Profilzahlen (öffentliche Repos, Sterne, Downloads, Releases) von GitHub. */
export async function fetchProfileStats(options = {}) {
  const origin = options.apiOrigin ?? DEFAULT_API;
  const owner = options.owner ?? OWNER;
  const token = options.token ?? githubToken();
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'nexus-downloads-chart' };
  if (token) headers.Authorization = `Bearer ${token}`;
  const getJson = async (url) => {
    const response = await fetch(url, { headers });
    if (!response.ok) throw new Error(`GitHub API ${response.status} für ${url}`);
    return response.json();
  };
  const [repos, releases] = await Promise.all([
    getJson(`${origin}/users/${encodeURIComponent(owner)}/repos?per_page=100`),
    options.releases
      ? Promise.resolve(options.releases)
      : fetchReleases({ apiBase: `${origin}/repos/${owner}/${options.repo ?? REPO}`, token }),
  ]);
  const points = buildDownloadPoints(releases);
  return {
    repos: repos.length,
    stars: repos.reduce((sum, repo) => sum + (repo.stargazers_count ?? 0), 0),
    downloads: points.reduce((sum, point) => sum + point.downloads, 0),
    releases: points.length,
  };
}

/** Zeichnet die monochrome NxusHud-Statistikkarte für das Profil-README (800×240). */
export function renderProfileStatsCard(stats, options = {}) {
  const W = 800;
  const H = 240;
  const updated = options.updated ?? new Date();
  const updatedLabel = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(updated);
  const cells = [
    { label: 'PUBLIC REPOS', value: formatNumber(stats.repos) },
    { label: 'TOTAL STARS', value: formatNumber(stats.stars) },
    { label: 'DEMO DOWNLOADS', value: formatNumber(stats.downloads) },
    { label: 'RELEASES', value: formatNumber(stats.releases) },
  ];
  const columnWidth = 180;
  const statsRow = cells
    .map((cell, index) => {
      const x = 40 + index * columnWidth;
      const separator = index > 0 ? `<line x1="${x - 20}" y1="138" x2="${x - 20}" y2="200" stroke="#1F1F24" stroke-width="1"/>` : '';
      return `${separator}<text x="${x}" y="156" class="stat-label">${escapeXml(cell.label)}</text><text x="${x}" y="192" class="stat-value">${escapeXml(cell.value)}</text>`;
    })
    .join('\n  ');
  const aria = `NxusHud GitHub stats: ${stats.repos} public repos, ${stats.stars} stars, ${stats.downloads} Nexus demo downloads, ${stats.releases} releases.`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(aria)}">
  <defs>
    <radialGradient id="profile-glow" cx="0.5" cy="0" r="0.9">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.07"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </radialGradient>
    <style>
      text { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; }
      .kicker { font-size: 11px; font-weight: 600; letter-spacing: 2.4px; fill: #71717A; }
      .title { font-size: 25px; font-weight: 700; letter-spacing: -0.2px; fill: #FAFAFA; }
      .subtitle { font-size: 12px; fill: #A1A1AA; }
      .stat-label { font-size: 10px; font-weight: 600; letter-spacing: 1.2px; fill: #71717A; }
      .stat-value { font-size: 30px; font-weight: 700; letter-spacing: -0.5px; fill: #FAFAFA; }
      .footer { font-size: 10.5px; fill: #52525B; }
    </style>
  </defs>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="16" fill="#09090B" stroke="#27272A"/>
  <rect x="1" y="1" width="${W - 2}" height="110" rx="15" fill="url(#profile-glow)"/>
  <text x="40" y="42" class="kicker">NXUSHUD</text>
  <text x="40" y="76" class="title">GitHub Stats</text>
  <text x="40" y="98" class="subtitle">Windows tooling · closed-source releases</text>
  <line x1="40" y1="118" x2="760" y2="118" stroke="#1F1F24" stroke-width="1"/>
  ${statsRow}
  <text x="40" y="224" class="footer">github.com/NxusHud</text>
  <text x="760" y="224" text-anchor="end" class="footer">Updated ${escapeXml(updatedLabel)}</text>
</svg>
`;
}

/** Holt die Profilzahlen, zeichnet die Karte und schreibt sie nach GITHUB_NxusHud/profile-stats.svg. */
export async function generateProfileStatsCard(options = {}) {
  const root = options.root ?? process.cwd();
  const stats = options.stats ?? (await fetchProfileStats(options));
  const svg = renderProfileStatsCard(stats, options);
  const outPath = options.outPath ?? join(root, 'GITHUB_NxusHud', 'profile-stats.svg');
  const output = writeChartIfChanged(outPath, svg);
  return { svg: output, path: outPath, stats };
}

const isCli = Boolean(process.argv[1]) && /downloads-chart\.mjs$/i.test(process.argv[1]);
if (isCli) {
  const outArg = process.argv[2];
  const profileArg = process.argv[3];
  const run = async () => {
    const result = await generateDownloadsChart(outArg ? { outPath: outArg } : {});
    const summary = result.points.map((point) => `v${point.version}: ${point.downloads}`).join(', ');
    console.log(`[downloads-chart] ${result.path} geschrieben – ${result.total} Downloads (${summary || 'keine Releases'}).`);
    // Ohne Argumente (lokaler Lauf) wird auch die Profilkarte erzeugt; im Workflow stehen beide Pfade.
    if (profileArg || !outArg) {
      const card = await generateProfileStatsCard(profileArg ? { outPath: profileArg } : {});
      console.log(`[downloads-chart] ${card.path} geschrieben – ${card.stats.repos} Repos, ${card.stats.stars} Sterne, ${card.stats.downloads} Downloads, ${card.stats.releases} Releases.`);
    }
  };
  run().catch((error) => {
    console.error(`[downloads-chart] Fehlgeschlagen: ${error instanceof Error ? error.message : String(error)}`);
    process.exitCode = 1;
  });
}
