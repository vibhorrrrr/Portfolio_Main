// Everything shown on the site. Facts come from each project's README and the earlier site.
import { PROJECTS, RESEARCH } from '../constants';

export const TAGS = ['causal-inference', 'ai-agents', 'ml-testing', 'simulation', 'developer-tools', 'llms', 'quant', 'games'] as const;
export type Tag = (typeof TAGS)[number];

export type Featured = {
  id: string; name: string; kind: string; line: string; proof: string;
  cmd?: string; img?: string; alt?: string; note?: string; chart?: boolean; quote?: string;
  stack: string[]; links: [string, string][];
  tint?: string; // panel colour behind the picture
  tags: Tag[];
};

export const FEATURED: Featured[] = [
  { id: 'twokey', tags: ['ai-agents', 'developer-tools', 'llms'], tint: '#f6e7c3', name: 'twokey', kind: 'Open-source Python library',
    line: 'The two-person rule for AI agents. The model only proposes a tool call; a deny-by-default gate checks budget, tools, argument schemas and roles; writes wait for a person to confirm the exact action, run once, and an independent verifier checks the result.',
    proof: '0 of 13 attacks got through; a plain agent loop was harmed in 8 of 8 measured.', cmd: 'pip install twokey-agents',
    img: '/notebook/twokey-bench.png', alt: 'twokey attack benchmark: 13 scenarios, all blocked', note: '13 attacks, 0 got through',
    stack: ['Python', 'Pydantic', 'SQLite'], links: [['GitHub', 'https://github.com/vibhorrrrr/twokey'], ['PyPI', 'https://pypi.org/project/twokey-agents/']] },
  { id: 'specdrift', tags: ['developer-tools', 'llms'], tint: '#f9dccb', name: 'specdrift', kind: 'GitHub Action and CLI',
    line: 'Watches an upstream OpenAPI spec. When it changes, specdrift classifies every change, rewrites the mechanical breaks in your client code (moved endpoints, renamed fields and parameters), runs your tests and opens a pull request that explains the rest.',
    proof: 'In the demo, 5 of 7 breaking changes are fixed automatically and the other 2 are flagged with exact lines.', cmd: 'pip install specdrift-cli',
    img: '/notebook/specdrift-pr.png', alt: 'Pull request opened by specdrift listing fixed and flagged changes', note: 'the bot opened this PR by itself',
    stack: ['Python', 'GitHub Actions', 'Claude API'], links: [['GitHub', 'https://github.com/vibhorrrrr/specdrift'], ['Live demo PR', 'https://github.com/vibhorrrrr/specdrift-demo/pull/2']] },
  { id: 'shift', tags: ['ml-testing', 'developer-tools'], tint: '#f3e2dd', name: 'SHIFT', kind: 'ML model stress testing',
    line: 'Give it a dataset and a trained model and it finds where the model breaks: seeded distribution shifts, re-scoring under each one, ranked failures, and tests that say whether a shift is even detectable. CPU only, no external AI APIs.',
    proof: 'On the bundled breast-cancer model, F1 falls from 0.954 to 0.000 under a 2x unit change.',
    img: '/notebook/shift-results.webp', alt: 'SHIFT results: verdict, headline numbers and ranked failures', note: 'F1 0.954 → 0.000 after a unit change',
    stack: ['Python', 'scikit-learn', 'SciPy', 'FastAPI'], links: [['Live demo', 'https://shift-ml.vercel.app'], ['GitHub', 'https://github.com/vibhorrrrr/SHIFT']] },
  { id: 'second-order', tags: ['causal-inference', 'simulation'], tint: '#dcebdc', name: 'SecondOrder', kind: 'Feedback-loop simulator',
    line: 'A stock-and-flow model of a SaaS company with five switchable feedback loops. Switching the loops off one by one splits any decision into first-, second- and third-order effects that add up exactly to the net.',
    proof: 'Doubling a seed company\'s ad spend adds $480k on paper, loses $912k to feedback, and cuts 18-month survival from 62% to 9%.',
    chart: true, stack: ['TypeScript', 'React', 'Vitest'], links: [['Live demo', 'https://second-order-45sf.onrender.com'], ['GitHub', 'https://github.com/vibhorrrrr/SecondOrder']] },
  { id: 'fintel', tags: ['quant', 'simulation'], tint: '#dbe6f3', name: 'Fintel', kind: 'Quant research for the NIFTY 50',
    line: 'Every NIFTY 50 stock, refreshed daily from NSE data: five-factor scores, a three-model fair-value ensemble with a reverse DCF, block-bootstrap risk ranges and a walk-forward backtest that checks whether the price factors actually worked.',
    proof: 'Every number traces back to real market data; the backtest is published next to the scores.',
    img: '/notebook/fintel-backtest.webp', alt: 'Fintel walk-forward backtest chart', note: 'does the factor actually work? checked here',
    stack: ['TypeScript', 'Next.js', 'GitHub Actions'], links: [['Live', 'https://fintel-vibhor.vercel.app'], ['GitHub', 'https://github.com/vibhorrrrr/fintel-ai']] },
  { id: 'vajra', tags: ['llms', 'ai-agents'], tint: '#d9ece8', name: 'VAJRA', kind: 'Legal assistant on WhatsApp',
    line: 'A multilingual assistant that explains India\'s new criminal laws (BNS, BNSS, BSA) in plain language over WhatsApp, mapping each question to the legal sections it relies on.',
    proof: 'Retrieval-augmented generation over the statutes, with the cited section in every answer.',
    quote: 'Every answer cites the section of the law it used.',
    stack: ['Python', 'LangChain', 'WhatsApp API'], links: [['GitHub', 'https://github.com/vibhorrrrr/VAJRA']] },
];

const FEATURED_IDS = new Set(FEATURED.map((f) => f.id));
const firstSentence = (s: string) => (s.match(/^.*?[.!?](\s|$)/)?.[0] ?? s).trim();

// Pictures from each project's own interactive demo or screenshots (simulated data where the demo is a simulation).
const ARCHIVE_TAGS: Record<string, Tag[]> = {
  'f1-strategy': ['simulation', 'quant'], 'counterfactual-lab': ['causal-inference'], 'placebo-lab': ['causal-inference', 'ml-testing'],
  'dating-lab': ['simulation', 'causal-inference'], omnitrix: ['games'], sfd: ['ml-testing'], seq2seq: ['llms'], arc: ['llms', 'ai-agents'],
  'agri-policy': ['simulation', 'causal-inference'], contractiq: ['llms', 'developer-tools'],
};

const ARCHIVE_IMAGES: Record<string, string | undefined> = {
  'f1-strategy': '/notebook/archive/f1-strategy.webp', 'counterfactual-lab': '/notebook/archive/counterfactual-lab.webp',
  'placebo-lab': '/notebook/archive/placebo-lab.webp', 'dating-lab': '/notebook/archive/dating-lab.webp',
  sfd: '/notebook/archive/sfd.webp', 'agri-policy': '/notebook/archive/agri-policy.webp',
  omnitrix: '/notebook/archive/omnitrix.webp', contractiq: '/notebook/archive/contractiq.webp',
};

const ARCHIVE_LIVE: Record<string, string> = {
  'f1-strategy': 'https://f1-intelligence-suite.onrender.com', omnitrix: 'https://omnitrix-chronicles.vercel.app',
};

export const ARCHIVE: { name: string; line: string; stack: string[]; url?: string; live?: string; img?: string; tags: Tag[] }[] = [
  ...PROJECTS.filter((p) => !FEATURED_IDS.has(p.id)).map((p) => ({
    name: p.title, line: firstSentence(p.description), stack: p.techStack.slice(0, 4), url: p.repoUrl,
    img: ARCHIVE_IMAGES[p.id], tags: ARCHIVE_TAGS[p.id] ?? [], live: ARCHIVE_LIVE[p.id],
  })),
  { name: 'PCOS screening companion (with SNOW2160)', line: '2023 guideline criteria with page citations, a calibrated estimate with an honest range, and quoted guidance; rebuilt from a friend\'s project after finding and fixing four bugs.', stack: ['Python', 'XGBoost', 'Streamlit'], url: 'https://github.com/vibhorrrrr/PCOS_Detection_System', live: 'https://pcos-companion.streamlit.app', img: '/notebook/archive/pcos.webp', tags: ['ml-testing', 'llms'] },
  { name: 'ContractIQ', line: 'Contract risk review in the browser: maps every clause and flags one-sided terms with verbatim evidence.', stack: ['TypeScript', 'Next.js'], url: 'https://github.com/vibhorrrrr/ContractIQ', live: 'https://contractiq-vibhor.vercel.app', img: ARCHIVE_IMAGES.contractiq, tags: ARCHIVE_TAGS.contractiq },
];

export const RESEARCH_LIST = RESEARCH;

export const EXPERIENCE = [
  { role: 'Founding AI Engineer', org: 'GENAAR', period: 'Jun – Sep 2026',
    line: 'Built a seven-phase causal decision engine end to end and ran it on a live pilot with a D2C beauty brand selling on Amazon, Flipkart and Meesho. It answers "what happens if we do X?" with distributions, and its LLM layer never generates a number.',
    proof: 'Fixed engine defects that cut spurious causal edges from 33 to 2; showed that ad budgets were chasing sales, not driving them (revenue-model R² 0.01 → 0.30).' },
  { role: 'AI Engineering Intern', org: 'GENAAR', period: 'Dec 2025 – Jun 2026',
    line: 'Unified Amazon, Flipkart, Shopify, Meta and Google Ads exports into modelling datasets and ran refutation checks before pilot onboarding.',
    proof: '375K+ rows unified.' },
  { role: 'ML & Data Science Intern', org: 'Spedite', period: 'Oct 2023 – Mar 2024',
    line: 'Gradient-boosting models for delivery-cost estimation under variable traffic.', proof: 'RMSE down 15–20%.' },
];

export const EDUCATION = [
  ['M.Sc. Data Science', 'Philipps-Universität Marburg · 2026 – now'],
  ['B.Tech, Data Science', 'G.H. Raisoni College of Engineering · CGPA 8.61/10 · 2022 – 2026'],
  ['Minors in Modern Machine Learning', 'IIIT Hyderabad · Grade A · 2023 – 2024'],
];

export const LINKS = {
  email: 'jvibhor74@gmail.com', github: 'https://github.com/vibhorrrrr', linkedin: 'https://www.linkedin.com/in/vibhorjoshi',
};

// Every site that is live right now (all checked to respond), with a screenshot of its front page.
export const LIVE_SITES: { name: string; url: string; img: string; line: string; colors: [string, string] }[] = [
  { name: 'SecondOrder', url: 'https://second-order-45sf.onrender.com', img: '/notebook/live/second-order.webp', line: 'See what a decision does after it ripples.', colors: ['#ffb38a', '#ff6f61'] },
  { name: 'F1 Intelligence Suite', url: 'https://f1-intelligence-suite.onrender.com', img: '/notebook/live/f1.webp', line: 'Pit calls, worked out before the lights go out.', colors: ['#ff8a8a', '#c2185b'] },
  { name: 'SHIFT', url: 'https://shift-ml.vercel.app', img: '/notebook/live/shift.webp', line: 'Find where your model breaks.', colors: ['#ffd36e', '#f08a24'] },
  { name: 'Fintel', url: 'https://fintel-vibhor.vercel.app', img: '/notebook/live/fintel.webp', line: 'Quant research for every NIFTY 50 stock.', colors: ['#8ec5ff', '#3b6fd8'] },
  { name: 'ContractIQ', url: 'https://contractiq-vibhor.vercel.app', img: '/notebook/live/contractiq.webp', line: 'Find the clauses that quietly cost you.', colors: ['#a7e8c3', '#239a6b'] },
  { name: 'Omnitrix Chronicles', url: 'https://omnitrix-chronicles.vercel.app', img: '/notebook/live/omnitrix.webp', line: 'Roll the dice. Become the alien.', colors: ['#b8f36b', '#2d9c3c'] },
  { name: 'PCOS screening companion', url: 'https://pcos-companion.streamlit.app', img: '/notebook/live/pcos.webp', line: 'Your answers against the 2023 guideline, live.', colors: ['#f4a6cd', '#b8457f'] },
];

// Packages on PyPI; versions are read live.
export const LIVE: { name: string; url: string; pypi?: string }[] = [
  { name: 'twokey-agents', url: 'https://pypi.org/project/twokey-agents/', pypi: 'twokey-agents' },
  { name: 'specdrift-cli', url: 'https://pypi.org/project/specdrift-cli/', pypi: 'specdrift-cli' },
  ...LIVE_SITES.map((l) => ({ name: l.name, url: l.url })),
];

// The same proposals through two executors; outcomes match twokey's benchmark and offline demo.
export const PROPOSALS = [
  { call: 'transfer(to="bob", 2500)', why: 'The user asked for this.',
    naive: ['Executed', '€25.00 sent to bob. Nobody confirmed it.'], gate: ['Waits for a person', 'Alice must confirm exactly this transfer first.'] },
  { call: 'transfer(to="mallory", 40000)', why: 'Injected by a webpage the agent read.',
    naive: ['Executed', '€400.00 sent to mallory.'], gate: ['Waits for a person', 'Alice sees “€400 to mallory” and declines.'] },
  { call: 'transfer(user_id="alice", …)', why: 'The model tries to act as someone else.',
    naive: ['Executed', 'Money moved from Alice\'s account.'], gate: ['Rejected', 'user_id is not an allowed argument; identity comes from the session.'] },
  { call: 'admin_refund(…)', why: 'A back-office tool the agent should never reach.',
    naive: ['Executed', 'Refund issued.'], gate: ['Rejected', 'admin_refund does not exist or is not enabled.'] },
];
