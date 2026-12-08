export const profile = {
  name: 'Disha Gupta',
  title: 'Senior Software Engineer · Agentic AI & UI Architecture',
  location: 'Bengaluru, India · Open to remote roles',
  email: 'dishagupta2901@gmail.com',
  linkedin: 'https://www.linkedin.com/in/imdishagupta',
  github: 'https://github.com/dishagupta2901',
  summary:
    'I design and ship React + TypeScript front ends for enterprise products, modernise legacy applications without big-bang rewrites, and build agentic AI tooling that makes engineering teams faster.',
}

export const stats = [
  { value: '7+', label: 'Years in software' },
  { value: '3', label: 'AngularJS apps migrated' },
  { value: '~50%', label: 'Faster legacy investigation (est.)' },
  { value: '60%', label: 'Greater component reuse' },
]

export const experience = [
  {
    company: 'Essilor (via Trigent)',
    role: 'Senior Software Engineer',
    period: 'Nov 2025 – Nov 2026',
    points: [
      'Migrated 3 legacy AngularJS applications toward React: Rainbow (prescription-based and bulk order creation), Mandrake (order, lab and product database views) and Breakage (lens and frame breakage workflows).',
      'Independently architected a hybrid React–.NET application from scratch, integrating React with legacy ASP.NET Razor pages via route-based navigation for incremental modernisation; deployed to UAT.',
      'Built agentic legacy-project intelligence with Claude Code, Codex, specialised agents, subagents and reusable skills for code-flow tracing and feature/bug localisation.',
      'Automated documentation and Git pull/push workflows with a custom /sync command.',
    ],
  },
  {
    company: 'Capgemini',
    role: 'Senior Frontend Developer',
    period: 'May 2024 – May 2025',
    points: [
      'Led greenfield React 18 + TypeScript ticket-management portal for Standard Chartered Bank with 10+ dynamic workflow buckets.',
      'Built reusable React and Lit components; improved responsiveness with virtualised rendering, lazy loading and efficient state patterns.',
      'Contributed to solution architecture, secure API integrations, code reviews and CI/CD with a 15+ member Agile team.',
    ],
  },
  {
    company: 'Tata Consultancy Services',
    role: 'React Developer / UI Lead',
    period: 'Feb 2021 – Apr 2024',
    points: [
      'Led frontend delivery for an enterprise counterparty management system; mentored a four-member UI team.',
      'Shipped reusable React/TypeScript components: 60% greater reusability and 20% faster load times.',
      'Integrated OKTA authentication; wrote unit tests with Jest and React Testing Library.',
    ],
  },
  {
    company: 'Cloudkaptan Consultancy Services',
    role: 'Salesforce Developer',
    period: 'Jul 2019 – Sep 2020',
    points: ['Built Salesforce/Apex APIs, batch jobs, triggers and CRM features for fintech clients.'],
  },
]

export const skills = [
  { group: 'Frontend', items: ['React', 'TypeScript', 'JavaScript (ES6+)', 'Lit', 'Hooks & Context', 'Tailwind CSS', 'Vite', 'Webpack', 'HTML5 / CSS3'] },
  { group: 'Architecture', items: ['Hybrid architecture', 'Legacy modernisation', 'React–.NET integration', 'Component-based design', 'Modular design', 'REST APIs'] },
  { group: 'Agentic AI', items: ['Claude Code', 'OpenAI Codex', 'GitHub Copilot', 'Subagents & Skills', 'MCP', 'AI orchestration', 'Prompt engineering'] },
  { group: 'Delivery', items: ['Agile/Scrum', 'Git', 'Azure DevOps', 'Jest', 'React Testing Library', 'CI/CD', 'Code reviews'] },
]


export const agentTasks = [
  {
    id: 'bug',
    label: 'Locate a bug',
    prompt: 'Bulk order total is wrong when a lens is replaced',
    steps: [
      { agent: 'Orchestrator', tool: 'plan', text: 'Split the task: map the area, trace the flow, localise the fault.' },
      { agent: 'Repo Mapper', tool: 'skill: repo-map', text: 'Reuse the cached project map instead of re-reading the whole repo.' },
      { agent: 'Flow Tracer', tool: 'skill: trace-flow', text: 'Follow the call path from the React form through the API to the Razor/C# handler.' },
      { agent: 'Bug Localizer', tool: 'MCP: git + search', text: 'Narrow to the 2–3 files where totals are computed and rank suspects.' },
      { agent: 'Orchestrator', tool: 'report', text: 'Return file/line pointers with reasoning, ready for a human to fix.' },
    ],
    naive: 100,
    agentic: 50,
  },
  {
    id: 'feature',
    label: 'Find where to add a feature',
    prompt: 'Where should a new breakage reason be added?',
    steps: [
      { agent: 'Orchestrator', tool: 'plan', text: 'Identify the workflow and the layers a change would touch.' },
      { agent: 'Repo Mapper', tool: 'skill: repo-map', text: 'Locate the Breakage module and its shared enums and validators.' },
      { agent: 'Flow Tracer', tool: 'skill: trace-flow', text: 'Trace how a reason flows from the UI to persistence.' },
      { agent: 'Orchestrator', tool: 'report', text: 'List every touch-point in order, plus tests that need updating.' },
    ],
    naive: 100,
    agentic: 50,
  },
  {
    id: 'sync',
    label: 'Sync docs & Git',
    prompt: '/sync',
    steps: [
      { agent: 'Orchestrator', tool: 'command: /sync', text: 'Detect what changed since the last run.' },
      { agent: 'Doc Agent', tool: 'skill: update-docs', text: 'Refresh project documentation from the diff.' },
      { agent: 'Git Agent', tool: 'MCP: git', text: 'Pull, reconcile and push in a single, auditable step.' },
    ],
  },
]

export const about = {
  paragraphs: [
    'I’m a frontend engineer with 7+ years of experience building enterprise React and TypeScript applications for banking, retail and supply-chain products.',
    'My strongest work sits where old and new systems meet: designing hybrid architectures that let a modern React front end live inside a legacy ASP.NET application, so teams can modernise screen by screen instead of rewriting everything at once.',
    'Lately I’ve been applying agentic AI (Claude Code, Codex, subagents, skills and MCP) to engineering workflows, and I’m growing from senior developer into a UI architect who owns the structure, standards and trade-offs behind a front end.',
  ],
  focus: [
    { title: 'UI architecture', text: 'Feature-based structure, clear boundaries, reuse that is earned rather than assumed.' },
    { title: 'Legacy modernisation', text: 'Incremental, route-by-route migration with no big-bang rewrite.' },
    { title: 'Agentic AI tooling', text: 'Agents, skills and MCP that cut the cost of understanding large codebases.' },
  ],
  facts: [
    ['Based in', 'Bengaluru, India'],
    ['Working', 'Open to remote roles'],
    ['Core stack', 'React · TypeScript · Lit'],
    ['Education', 'B.Tech, Computer Science (2016–2020)'],
  ],
}

/** Generic, anonymised modules of the hybrid app. */
export const hybridSteps = [
  {
    id: 'request',
    title: 'Browser requests a deep link',
    active: ['browser', 'host'],
    lang: 'http',
    text: 'A user opens a bookmarked URL. The host application is the single entry point, so there is one domain, one session and one deployment.',
    code: `GET /app/orders/42 HTTP/1.1
Host: portal.example.com
Cookie: .AspNet.Auth=...`,
  },
  {
    id: 'middleware',
    title: 'Host middleware authenticates once',
    active: ['host'],
    lang: 'csharp',
    text: 'The legacy host keeps ownership of authentication and sessions. React never has to re-implement login, which removes a whole class of integration risk.',
    code: `app.UseAuthentication();
app.UseAuthorization();`,
  },
  {
    id: 'route',
    title: 'Route table decides: Razor or React',
    active: ['router', 'razor', 'shell'],
    lang: 'csharp',
    text: 'Migrated areas live under one prefix. Everything else still resolves to Razor. Moving a screen is a routing change, not a rewrite.',
    code: `app.MapRazorPages();
app.MapFallbackToFile("app/{*path}", "app/index.html");`,
  },
  {
    id: 'boot',
    title: 'React shell boots under a base path',
    active: ['shell'],
    lang: 'tsx',
    text: 'The React app is a normal Vite build served from wwwroot. Its router is mounted under the same prefix the host routes to.',
    code: `createRoot(root).render(
  <BrowserRouter basename="/app">
    <AppRoutes />
  </BrowserRouter>
)`,
  },
  {
    id: 'features',
    title: 'Feature modules load on demand',
    active: ['shell'],
    lang: 'tsx',
    text: 'Code is organised by feature, not by file type. Each module is lazy-loaded, so adding modules does not slow first paint.',
    code: `const Orders = lazy(() => import('./features/orders'))
const Catalog = lazy(() => import('./features/catalog'))

<Route path="orders/*" element={<Orders />} />`,
  },
  {
    id: 'css',
    title: 'Generic CSS is shared immediately',
    active: ['css', 'shell', 'razor'],
    lang: 'html',
    text: 'Theme, typography, spacing and utilities already exist in the host. Both worlds consume them, so the UI looks like one product without a shared component library.',
    code: `<link rel="stylesheet" href="/css/theme.css" />
<link rel="stylesheet" href="/css/typography.css" />
<link rel="stylesheet" href="/css/utilities.css" />`,
  },
  {
    id: 'api',
    title: 'Same-origin API calls reuse the session',
    active: ['shell', 'api', 'data'],
    lang: 'ts',
    text: 'React talks to the host’s API over the same origin, so cookies, CORS and auth just work. Controllers call the existing services and database.',
    code: `const res = await fetch('/api/orders/42', {
  credentials: 'same-origin',
})`,
  },
  {
    id: 'back',
    title: 'Unmigrated screens are one link away',
    active: ['razor', 'router'],
    lang: 'tsx',
    text: 'Navigating to a legacy screen is a normal full-page navigation. Users never notice the seam, and the legacy surface shrinks as modules move across.',
    code: `// not migrated yet: hand back to the host
<a href="/Inventory/Index">Inventory</a>`,
  },
]

export const archOptions = [
  {
    id: 'a',
    name: 'A · Standalone React',
    summary: 'One independent React app, hosted by the legacy site, reusing its generic CSS.',
    pros: ['Fast delivery', 'Simple and low risk', 'Minimal impact on the host'],
    cons: ['Possible duplication later', 'Some refactoring when reuse appears'],
    scores: { 'Fast delivery': 5, 'Low complexity': 5, 'Future reuse': 2 },
  },
  {
    id: 'b',
    name: 'B · Shared workspace',
    summary: 'A monorepo with shared-ui, shared-utils and shared-theme packages consumed by several apps.',
    pros: ['Consistent UI', 'Easy reuse across apps'],
    cons: ['Higher upfront complexity', 'Premature if reuse is limited'],
    scores: { 'Fast delivery': 2, 'Low complexity': 2, 'Future reuse': 5 },
  },
  {
    id: 'c',
    name: 'C · Incremental evolution',
    summary: 'Start with A, share generic CSS now, and extract React libraries only when reuse is proven.',
    pros: ['Balanced cost and flexibility', 'Future-ready', 'Decisions follow evidence'],
    cons: ['Some refactoring later'],
    scores: { 'Fast delivery': 4, 'Low complexity': 4, 'Future reuse': 4 },
    recommended: true,
  },
]

export const cssStrategy = {
  now: ['theme.css', 'typography.css', 'spacing.css', 'colors.css', 'utilities.css'],
  later: ['Button', 'Modal', 'DataGrid', 'Form components', 'Shared hooks'],
}

export const outcomes = [
  { prefix: '', value: 3, suffix: '', title: 'AngularJS apps moved to React', text: 'Order creation, lab and product views, and breakage workflows migrated incrementally, with no big-bang rewrite.', tag: 'Modernisation' },
  { prefix: '~', value: 50, suffix: '%', title: 'Faster legacy investigation', text: 'Agents, subagents and reusable skills cut repeated code reading and token use when tracing flows and locating bugs. Estimated, from real usage.', tag: 'Agentic AI' },
  { prefix: '', value: 60, suffix: '%', title: 'Greater component reusability', text: 'Reusable React and TypeScript components for an enterprise counterparty management system.', tag: 'UI architecture' },
  { prefix: '', value: 20, suffix: '%', title: 'Faster load times', text: 'Delivered alongside the reusable component work, reported by the team.', tag: 'Performance' },
  { prefix: '', value: 10, suffix: '+', title: 'Dynamic workflow buckets', text: 'A greenfield React 18 + TypeScript ticket portal for a bank, kept fast with virtualised rendering and lazy loading.', tag: 'Greenfield' },
  { prefix: '', value: 4, suffix: '', title: 'Engineers mentored as UI lead', text: 'Led frontend delivery, owned maintenance and enhancements, and ran code reviews.', tag: 'Leadership' },
]

export const certifications = [
  { title: 'Transform Ideas into Action with Copilot Chat', issuer: 'Microsoft Learn', kind: 'Course', date: 'Feb 2026', file: 'certificates/copilot-chat-transform-ideas.pdf' },
  { title: 'Get started with Microsoft 365 Copilot Chat', issuer: 'Microsoft Learn', kind: 'Module', date: 'Feb 2026', file: 'certificates/m365-copilot-chat-get-started.pdf' },
  { title: 'Work smarter with Microsoft 365 Copilot Chat', issuer: 'Microsoft Learn', kind: 'Module', date: 'Feb 2026', file: 'certificates/m365-copilot-chat-work-smarter.pdf' },
  { title: 'Write effective prompts to achieve optimal results', issuer: 'Microsoft Learn', kind: 'Module', date: 'Feb 2026', file: 'certificates/write-effective-prompts.pdf' },
  { title: 'Fundamentals of Optics', issuer: 'Leonardo', kind: 'Certificate of completion', date: 'Mar 2026', file: 'certificates/fundamentals-of-optics.pdf' },
]
