import { mkdir, writeFile } from 'node:fs/promises';

function supplementaryProfileAssets(activity, monthly, monthLabel) {
  const green = '#8bffa7', cyan = '#65e5ff', purple = '#bc9dff', gold = '#ffc872', blue = '#79a8ff';
  const ink = '#ebfff3', muted = '#accaBC';
  const xml = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const num = new Intl.NumberFormat('en-US');
  const entries = {};

  function panel(width, height, title, accent, body) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title">
  <title id="title">${xml(title)}</title>
  <defs>
    <linearGradient id="surface" x2="1" y2="1"><stop stop-color="#050907"/><stop offset="1" stop-color="#102218"/></linearGradient>
    <pattern id="grid" width="21" height="21" patternUnits="userSpaceOnUse"><path d="M21 0H0V21" fill="none" stroke="${accent}" stroke-opacity=".075"/></pattern>
    <style>
      text { font-family: Arial, Helvetica, sans-serif; }
      .arrive { animation: arrive .62s cubic-bezier(.18,.78,.22,1) var(--delay,.04s) both; }
      .wire { stroke-dasharray: 17 222; animation: wire var(--speed,5s) linear infinite; }
      .light { animation: light 2.8s ease-in-out var(--delay,0s) infinite; }
      .meter { transform-box:fill-box; transform-origin:left center; animation: grow 1.45s ease-out var(--delay,.05s) both; }
      .sweep { animation: sweep 5.5s ease-in-out var(--delay,0s) infinite; }
      @keyframes arrive { from { opacity:0;transform:translateY(7px); } to { opacity:1;transform:translateY(0); } }
      @keyframes wire { to { stroke-dashoffset:-239; } }
      @keyframes light { 0%,100% { opacity:.38; } 50% { opacity:1; } }
      @keyframes grow { from { transform:scaleX(0); } to { transform:scaleX(1); } }
      @keyframes sweep { 0%,100% { stroke-opacity:.15; } 50% { stroke-opacity:.8; } }
      @media(prefers-reduced-motion:reduce) { * { animation:none !important; } }
    </style>
  </defs>
  <rect x="1" y="1" width="${width-2}" height="${height-2}" rx="17" fill="url(#surface)" stroke="${accent}" stroke-opacity=".40" stroke-width="2"/>
  <rect x="2" y="2" width="${width-4}" height="${height-4}" rx="16" fill="url(#grid)"/>
${body}
</svg>\n`;
  }

  const nav = [ ['projects', 'Projects', green], ['repositories', 'Repository directory', cyan], ['leetcode', 'LeetCode', gold] ];
  for (const [id, label, color] of nav) {
    entries[`nav-${id}.svg`] = panel(350, 61, label, color, `  <circle cx="33" cy="30" r="5" fill="${color}" class="light"/>
  <text x="52" y="38" fill="${ink}" font-size="23" font-weight="700">${label}</text>
  <path d="M282 31h40m-8-8 8 8-8 8" fill="none" stroke="${color}" stroke-width="2" class="sweep"/>`);
  }

  entries['about.svg'] = panel(1120, 104, 'Engineering student in Mumbai building backend APIs, full-stack web apps, and AI tools.', green, `  <path d="M28 38l11 11-11 11m19 0h24" fill="none" stroke="${green}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="light"/>
  <g class="arrive"><text x="90" y="46" fill="${ink}" font-size="27" font-weight="700">Engineering student in Mumbai</text><text x="91" y="77" fill="${muted}" font-size="21">I build backend APIs, full-stack web apps, and AI tools.</text></g>
  <path d="M744 54h76l19 20h127l21-20h100" fill="none" stroke="${green}" stroke-opacity=".27"/><path d="M744 54h76l19 20h127l21-20h100" fill="none" stroke="${green}" stroke-width="2" class="wire"/>`);

  const contacts = [
    ['gmail','Gmail','saurabhedict@gmail.com',green,'M21 23h20v14H21z M21 24l10 7 10-7'],
    ['linkedin','LinkedIn','in/saurabhedict',cyan,'M22 22h18v18H22z M27 29v7m0-10h.1m5 10v-7m0 3q3-5 4 0v4'],
    ['telegram','Telegram','@saurabhedict',purple,'M20 30l22-9-5 19-7-6-4 3v-6l10-6-14 6z'],
  ];
  for (const [id, label, handle, color, icon] of contacts) {
    entries[`contact-${id}.svg`] = panel(348, 100, `${label}: ${handle}`, color, `  <rect x="14" y="13" width="36" height="36" rx="10" fill="${color}" fill-opacity=".12" class="light"/>
  <path d="${icon}" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
  <g class="arrive"><text x="63" y="39" fill="${ink}" font-size="25" font-weight="700">${label}</text><text x="20" y="76" fill="${color}" font-size="20">${handle}</text></g>
  <path d="M274 33h44m-8-8 8 8-8 8" fill="none" stroke="${color}" stroke-width="2" class="sweep"/>`);
  }

  const projects = [
    ['adk','ADK Agent', ['Architecture, sequence, and ER diagrams', 'generated from prompts with MCP tools.'], 'Python  ·  Google ADK  ·  MCP', green],
    ['docease','DocEase', ['Hospital appointment booking with role-based', 'views, slot checks, and payment confirmation.'], 'React  ·  Node.js  ·  MongoDB', cyan],
    ['mock-test','Mock Test VM', ['Backend APIs and exam interface updates', 'for VidyarthiMitra’s free mock-test platform.'], 'TypeScript  ·  Express  ·  MongoDB', purple],
    ['cold-chain','Cold-Chain Logistics', ['AI assistant for querying logistics data', 'and checking shipment weather.'], 'Python  ·  LangGraph  ·  SQL Server', gold],
  ];
  for (const [i, [id, name, lines, stack, color]] of projects.entries()) {
    entries[`project-${id}.svg`] = panel(548, 172, `${name}. ${lines.join(' ')}`, color, `  <path d="M22 24h37m-37 1v24m504 97h-37m37-1v-24" fill="none" stroke="${color}" stroke-width="2" class="sweep" style="--delay:${i * -.8}s"/>
  <g class="arrive" style="--delay:${i * .10}s"><text x="33" y="58" fill="${ink}" font-size="29" font-weight="700">${name}</text>${lines.map((line,j)=>`<text x="34" y="${90+j*23}" fill="${muted}" font-size="18">${xml(line)}</text>`).join('')}<text x="34" y="143" fill="${color}" font-size="16" font-weight="600">${stack}</text></g>
  <path d="M342 34h91l13 11h70" fill="none" stroke="${color}" stroke-opacity=".4"/><path d="M342 34h91l13 11h70" fill="none" stroke="${color}" stroke-width="2" class="wire" style="--speed:${4.4+i*.8}s"/>`);
  }

  const tools = [['Python',cyan],['Java',gold],['Node.js',green],['React',cyan],['Google ADK',purple],['Docker',blue],['JavaScript',gold],['SQL',green],['Express',purple],['MongoDB',green],['LangGraph',cyan],['GitHub Actions',blue]];
  const tiles = tools.map(([label,color],i)=>{const x=12+i%4*275,y=12+Math.floor(i/4)*57;return `  <g class="arrive" style="--delay:${i*.036}s">
    <rect x="${x}" y="${y}" width="265" height="49" rx="10" fill="#0b1811" stroke="#2a4537"/>
    <circle cx="${x+17}" cy="${y+25}" r="4" fill="${color}" class="light" style="--delay:${-i*.32}s"/>
    <text x="${x+30}" y="${y+31}" fill="${ink}" font-size="19" font-weight="700">${label}</text>
    <path d="M${x+197} ${y+25}h12l7-8 7 16 8-12 6 4h12" fill="none" stroke="${color}" stroke-width="2" class="sweep" style="--delay:${-i*.55}s"/>
  </g>`;}).join('\n');
  entries['tools-animated.svg']=panel(1120,183,tools.map(([label])=>label).join(', '),green,tiles);
  entries['copilot.svg']=panel(1120, 87, 'GitHub Copilot', purple, `  <g class="arrive"><text x="39" y="54" fill="${ink}" font-size="30" font-weight="700">GitHub Copilot</text><text x="291" y="53" fill="${muted}" font-size="21">Saurabh’s coding assistant</text></g>
  <path d="M615 43h78l12-16 23 32 22-27 10 11h311" fill="none" stroke="${purple}" stroke-opacity=".30"/><path d="M615 43h78l12-16 23 32 22-27 10 11h311" fill="none" stroke="${purple}" stroke-width="2" class="wire" style="--speed:4s"/>`);
  entries['jarvis-link.svg']=panel(1120, 100, 'Talk to Neon Relay, the interactive guide to my projects', cyan, `  <circle cx="60" cy="50" r="24" fill="#102d30" stroke="${cyan}" stroke-width="2" class="sweep"/><circle cx="60" cy="50" r="9" fill="${cyan}" class="light"/>
  <g class="arrive"><text x="105" y="47" fill="${ink}" font-size="28" font-weight="700">Talk to Neon Relay</text><text x="107" y="75" fill="${muted}" font-size="20">Ask about my public work, projects, and how to reach me.</text></g>
  <path d="M1016 50h56m-13-12 13 12-13 12" fill="none" stroke="${cyan}" stroke-width="3" class="sweep"/>`);

  const series=[['Commits',activity.totalCommitContributions,green],['Pull requests',activity.totalPullRequestContributions,cyan],['Code reviews',activity.totalPullRequestReviewContributions,purple],['Issues',activity.totalIssueContributions,gold]];
  const sum=series.reduce((s,[,value])=>s+value,0);
  const bars=series.map(([label,count,color],i)=>{const y=78+i*40;const width=sum?Math.round(count/sum*400):0;return `  <text x="28" y="${y+12}" fill="${ink}" font-size="18">${label}</text><rect x="174" y="${y}" width="400" height="12" rx="6" fill="#172a20"/><rect x="174" y="${y}" width="${width}" height="12" rx="6" fill="${color}" class="meter" style="--delay:${i*.16}s"/><text x="590" y="${y+12}" fill="${color}" font-size="18">${num.format(count)}</text>`;}).join('\n');
  const monthRepos=monthly.commitContributionsByRepository.filter(entry=>!entry.repository.isPrivate).slice(0,4);
  const monthRows=monthRepos.map((entry,i)=>{const name=entry.repository.nameWithOwner,y=124+i*31;const short=name.length>32?`${name.slice(0,31)}…`:name;return `  <g class="arrive" style="--delay:${.3+i*.13}s"><circle cx="696" cy="${y-6}" r="4" fill="${i%2?purple:cyan}" class="light"/><text x="709" y="${y}" fill="${ink}" font-size="17">${xml(short)}</text><text x="1082" y="${y}" fill="${cyan}" text-anchor="end" font-size="17">${num.format(entry.contributions.totalCount)}</text></g>`;}).join('\n');
  entries['activity-overview.svg']=panel(1120,258,`Activity overview. ${series.map(([label,count])=>`${label}: ${count}`).join('. ')}. ${monthLabel}: ${monthly.totalCommitContributions} commit contributions.`,green,`  <text x="28" y="44" fill="${green}" font-size="24" font-weight="700">Activity overview</text>
${bars}
  <path d="M665 31v198" stroke="#3a654e"/>
  <text x="691" y="44" fill="${cyan}" font-size="24" font-weight="700">${xml(monthLabel)}</text>
  <text x="692" y="75" fill="${muted}" font-size="17">${num.format(monthly.totalCommitContributions)} commit contributions</text>
  <text x="692" y="99" fill="${muted}" font-size="14">Public repositories active this month</text>
${monthRows||`  <text x="692" y="128" fill="${muted}" font-size="16">No public commit activity reported.</text>`}`);
  return entries;
}

async function generateProfileDashboard() {
  const login = 'saurabhedict';
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error('GITHUB_TOKEN is required');
  const base = 'https://api.github.com';
  const headers = { Accept: 'application/vnd.github+json', Authorization: `Bearer ${token}` };
  const format = new Intl.NumberFormat('en-US');
  const clipText = (value, length) => value.length > length ? `${value.slice(0, length - 1)}…` : value;
  const escapeXml = (value) => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
  const escapeCell = (value) => escapeXml(value).replaceAll('|', '&#124;').replace(/[\r\n]+/g, ' ');
  const graphQuery = `query ProfileDashboard($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) {
      monthly: contributionsCollection(from: $from, to: $to) {
        totalCommitContributions
        commitContributionsByRepository(maxRepositories: 8) {
          repository { nameWithOwner isPrivate }
          contributions { totalCount }
        }
      }
      contributionsCollection {
        totalCommitContributions
        totalIssueContributions
        totalPullRequestContributions
        totalPullRequestReviewContributions
        contributionCalendar {
          totalContributions
          weeks { contributionDays { date contributionCount weekday } }
        }
      }
    }
  }`;

  async function getJson(path, options = {}) {
    const response = await fetch(`${base}${path}`, {
      ...options, headers: { ...headers, ...options.headers }, signal: AbortSignal.timeout(25000),
    });
    if (!response.ok) throw new Error(`GitHub API ${path.split('?')[0]} returned ${response.status}`);
    return response.json();
  }

  async function publicRepositories() {
    const repositories = [];
    for (let page = 1; ; page += 1) {
      const batch = await getJson(`/users/${login}/repos?type=owner&sort=pushed&per_page=100&page=${page}`);
      repositories.push(...batch.filter(repo => !repo.private));
      if (batch.length < 100) return repositories;
    }
  }

  const now = new Date();
  const monthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
  const monthLabel = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(now);
  const [profile, repositories, graph] = await Promise.all([
    getJson(`/users/${login}`), publicRepositories(),
    getJson('/graphql', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: graphQuery, variables: { login, from: monthStart.toISOString(), to: now.toISOString() } }) }),
  ]);
  const activity = graph.data?.user?.contributionsCollection;
  if (graph.errors?.length || !activity) {
    throw new Error(`Could not load contributions: ${graph.errors?.map(error => error.message).join('; ') || 'missing calendar'}`);
  }
  const calendar = activity.contributionCalendar;
  const weeks = calendar.weeks;
  const days = weeks.flatMap(week => week.contributionDays);
  if (!days.length) throw new Error('GitHub returned an empty contribution calendar');

  function svg(height, title, content, css = '') {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="${height}" viewBox="0 0 1120 ${height}" role="img" aria-labelledby="title">
  <title id="title">${escapeXml(title)}</title>
  <defs>
    <linearGradient id="bg" x2="1" y2="1"><stop stop-color="#050806"/><stop offset="1" stop-color="#0a1c13"/></linearGradient>
    <linearGradient id="line"><stop stop-color="#8bffa7"/><stop offset=".55" stop-color="#57eadc"/><stop offset="1" stop-color="#b59bff"/></linearGradient>
    <pattern id="grid" width="25" height="25" patternUnits="userSpaceOnUse"><path d="M25 0H0V25" fill="none" stroke="#7fffac" stroke-opacity=".08"/></pattern>
    <style>
      text { font-family: Arial, Helvetica, sans-serif; }
      .mono { font-family: Consolas, monospace; }
      .enter { animation: enter .64s cubic-bezier(.2,.7,.3,1) var(--delay, 0s) both; }
      .flow { stroke-dasharray: 24 245; animation: flow 6.5s linear infinite; }
      .signal { animation: signal 3.4s ease-in-out var(--delay, 0s) infinite; }
      @keyframes enter { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
      @keyframes flow { to { stroke-dashoffset: -269; } }
      @keyframes signal { 0%,100% { opacity:.4; } 50% { opacity:1; } }
      ${css}
      @media (prefers-reduced-motion: reduce) { * { animation: none !important; } }
    </style>
  </defs>
  <rect x="1" y="1" width="1118" height="${height - 2}" rx="22" fill="url(#bg)" stroke="#376650" stroke-width="2"/>
  <rect x="2" y="2" width="1116" height="${height - 4}" rx="21" fill="url(#grid)"/>
${content}
</svg>\n`;
  }

  const stats = [
    ['Public repositories', profile.public_repos, '#8bffa7'], ['Followers', profile.followers, '#66e4fc'],
    ['Following', profile.following, '#b59bff'], ['Contributions', calendar.totalContributions, '#8bffa7'],
    ['Commit contributions', activity.totalCommitContributions, '#ffc872'],
  ];
  const cards = stats.map(([label, count, color], i) => {
    const x = 48 + i * 208;
    const ticks = [0, .18, .38, .61, .83, 1].map((step, j) =>
      `<text x="${x + 16}" y="${350 + j * 45}" font-size="41" font-weight="800" fill="${color}">${format.format(Math.round(count * step))}</text>`).join('');
    return `  <g class="enter" style="--delay:${1.9 + i * .12}s">
    <rect x="${x}" y="277" width="192" height="97" rx="13" fill="#0b1710" stroke="#2d4e3c"/>
    <text x="${x + 16}" y="305" font-size="16" fill="#c2dfd1">${label}</text>
    <clipPath id="count${i}"><rect x="${x + 15}" y="315" width="157" height="41"/></clipPath>
    <g clip-path="url(#count${i})"><g class="digits" style="--count-delay:${2 + i * .12}s">${ticks}</g>
      <text class="static-count" x="${x + 16}" y="350" font-size="41" font-weight="800" fill="${color}">${format.format(count)}</text></g>
    <circle cx="${x + 172}" cy="297" r="4" fill="${color}" class="signal" style="--delay:${i * -.7}s"/>
  </g>`;
  }).join('\n');

  const shades = ['#122a20', '#1e5338', '#2a8755', '#42c577', '#8bffa7'];
  const sortedPositive = days.map(day => day.contributionCount).filter(Boolean).sort((a, b) => a - b);
  const levels = [.25, .5, .75].map(fraction => sortedPositive[Math.floor((sortedPositive.length - 1) * fraction)] || 1);
  const shade = count => shades[count === 0 ? 0 : 1 + levels.filter(limit => count > limit).length];
  const shortMonth = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' });
  let lastMonth = '';
  const heatmap = weeks.map((week, i) => {
    const x = 91 + i * 18;
    const month = week.contributionDays[0].date.slice(0, 7);
    const monthLabel = month !== lastMonth && i < weeks.length - 1
      ? `<text x="${x}" y="455" font-size="13" fill="#9ec0b0">${shortMonth.format(new Date(`${month}-01T00:00:00Z`))}</text>` : '';
    lastMonth = month;
    const cells = week.contributionDays.map(day =>
      `<rect x="${x}" y="${465 + day.weekday * 17}" width="14" height="14" rx="3" fill="${shade(day.contributionCount)}"><title>${day.date} · ${format.format(day.contributionCount)} contributions</title></rect>`).join('');
    return `    <g class="enter" style="--delay:${(2.55 + i * .022).toFixed(3)}s">${monthLabel}${cells}</g>`;
  }).join('\n');
  const dayLabels = [[1, 'Mon'], [3, 'Wed'], [5, 'Fri']].map(([i, label]) =>
    `<text x="48" y="${476 + i * 17}" font-size="13" fill="#9ec0b0">${label}</text>`).join('');
  const legend = shades.map((color, i) => `<rect x="${939 + i * 16}" y="608" width="12" height="12" rx="3" fill="${color}"/>`).join('');
  const details = `${format.format(activity.totalPullRequestContributions)} pull requests   ·   ${format.format(activity.totalPullRequestReviewContributions)} reviews   ·   ${format.format(activity.totalIssueContributions)} issues`;
  const dashboard = svg(676, `Saurabh Tiwari, Software Engineer. ${stats.map(([label, count]) => `${label}: ${format.format(count)}`).join('. ')}. ${details}.`, `
  <path d="M55 38h292m478 0h239m-1016 216h1024" fill="none" stroke="#2b5440"/>
  <path d="M55 38h292m478 0h239m-1016 216h1024" fill="none" stroke="url(#line)" stroke-width="2" class="flow"/>
  <g class="enter" style="--delay:.14s"><circle cx="61" cy="72" r="5" fill="#8bffa7" class="signal"/><text x="78" y="80" font-size="30" font-weight="700" fill="#a4ffba">Hey, welcome to my GitHub.</text></g>
  <g class="enter" style="--delay:.84s"><text x="55" y="122" font-size="25" font-style="italic" fill="#d9faed">“Simplicity is prerequisite for reliability.”</text></g>
  <g class="enter" style="--delay:1.40s"><text x="51" y="208" font-size="54" font-weight="800" fill="#ecfff3">Saurabh Tiwari</text><text x="57" y="238" class="mono" font-size="22" fill="#96ffb4">Software Engineer</text></g>
  <g class="enter" style="--delay:1.42s" fill="none" stroke="#458b70" stroke-width="2"><path d="M760 104h67l37 39h48m-151 63h61l36-41h54m12-25h48l41-42h51m-140 66h45l46 37h49"/><path d="M760 104h67l37 39h48m-151 63h61l36-41h54m12-25h48l41-42h51m-140 66h45l46 37h49" class="flow" stroke="url(#line)" stroke-width="3"/><rect x="890" y="121" width="65" height="65" rx="15" fill="#112a1c"/><path d="M913 144l-10 10 10 10m17-20 10 10-10 10m-6-28-8 36" stroke="#85f6a5" stroke-linecap="round"/></g>
${cards}
  <g class="enter" style="--delay:2.45s">
    <text x="48" y="418" fill="#ecfff3" font-size="23" font-weight="700">Contribution activity</text>
    <text x="1072" y="416" text-anchor="end" fill="#9ec0b0" font-size="15">${days[0].date} to ${days.at(-1).date}</text>
    ${dayLabels}
  </g>
${heatmap}
  <g class="enter" style="--delay:3s">
    <text x="48" y="620" fill="#cce8d9" font-size="17">${details}</text>
    <text x="928" y="620" text-anchor="end" fill="#9ec0b0" font-size="13">Less</text>${legend}<text x="1024" y="620" fill="#9ec0b0" font-size="13">More</text>
    <text x="48" y="650" fill="#9ec0b0" font-size="14">Activity and commits cover the displayed year. Repository and follower totals are current counts.</text>
  </g>`, `.digits { animation: count .8s steps(5, end) var(--count-delay) both; }
      .static-count { display: none; }
      @keyframes count { to { transform: translateY(-225px); } }
      @media (prefers-reduced-motion: reduce) { .digits { display: none; } .static-count { display: inline; } }`);

  const repoColors = { Python: '#68dcff', TypeScript: '#79acff', JavaScript: '#ffd270', Java: '#ffb079', HTML: '#ff927d', CSS: '#c5a2ff', Jupyter: '#ffb079' };
  const inventoryRows = repositories.map((repo, i) => {
    const y = 107 + i * 45;
    const color = repoColors[repo.language] || '#8bffa7';
    const name = escapeXml(clipText(repo.name, 42));
    const language = escapeXml(clipText(repo.language || '—', 15));
    return `  <g class="enter" style="--delay:${(Math.min(i, 35) * .045).toFixed(3)}s">
    <rect x="39" y="${y - 24}" width="1042" height="40" rx="8" fill="${i % 2 ? '#0e1c15' : '#0a1510'}" stroke="#203b2c"/>
    <circle cx="58" cy="${y - 5}" r="4" fill="${color}" class="signal" style="--delay:${-(i % 6) * .46}s"/>
    <text x="72" y="${y}" fill="#e4fff0" font-size="17" font-weight="700">${name}</text>
    <text x="478" y="${y}" fill="${color}" font-size="16">${language}</text>
    <text x="662" y="${y}" fill="#ffcf7a" font-size="16">${format.format(repo.stargazers_count)}</text>
    <text x="743" y="${y}" fill="#77e4ff" font-size="16">${format.format(repo.forks_count)}</text>
    <text x="827" y="${y}" fill="#bca6ff" font-size="16">${format.format(repo.open_issues_count)}</text>
    <text x="933" y="${y}" fill="#c1e2d1" font-size="15" class="mono">${repo.pushed_at?.slice(0, 10) || '—'}</text>
  </g>`;
  }).join('\n');
  const inventory = svg(119 + repositories.length * 45, `${repositories.length} public repositories with language, stars, forks, open items, and last push. See the linked directory for individual repository links.`, `
  <text x="43" y="44" font-size="25" font-weight="700" fill="#a5ffb9">${format.format(repositories.length)} public repositories</text>
  ${[['Repository', 72], ['Language', 478], ['Stars', 662], ['Forks', 743], ['Open items', 827], ['Last push', 933]].map(([label, x]) => `<text x="${x}" y="72" font-size="14" fill="#a9cbbb">${label}</text>`).join('')}
${inventoryRows}`);
  const directory = ['# Public repositories', '', 'Sorted by last push. Open items include issues and pull requests.', '',
    '| Repository | Description | Language | Stars | Forks | Open items | Last push |',
    '| :--- | :--- | :--- | ---: | ---: | ---: | :--- |',
    ...repositories.map(repo => `| [${escapeCell(repo.name)}](${repo.html_url})${repo.fork ? ' (fork)' : ''}${repo.archived ? ' (archived)' : ''} | ${escapeCell(repo.description || '—')} | ${escapeCell(repo.language || '—')} | ${repo.stargazers_count} | ${repo.forks_count} | ${repo.open_issues_count} | ${repo.pushed_at?.slice(0, 10) || '—'} |`), '',
  ].join('\n');

  const extras = supplementaryProfileAssets(activity, graph.data.user.monthly, monthLabel);
  await mkdir('generated', { recursive: true });
  await Promise.all([
    writeFile('generated/profile-dashboard.svg', dashboard),
    writeFile('generated/repositories.svg', inventory),
    writeFile('generated/REPOSITORIES.md', directory),
    ...Object.entries(extras).map(([name, content]) => writeFile(`generated/${name}`, content)),
  ]);
  console.log(`Rendered ${days.length} calendar days and ${repositories.length} public repositories.`);
}

await generateProfileDashboard();
