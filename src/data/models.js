// Model names are the aliases Claude Code accepts in an agent file.
export const MODELS = [
  { id: 'fable', label: 'Fable: hardest problems' },
  { id: 'opus', label: 'Opus: complex work' },
  { id: 'sonnet', label: 'Sonnet: everyday building' },
  { id: 'haiku', label: 'Haiku: quick, simple jobs' },
  { id: 'inherit', label: 'Same as main session' },
];

// Each agent has a tier (think, build, check, light). A level picks the model per tier.
export const LEVELS = [
  { id: 'simple', label: 'Simple', note: 'Landing pages, scripts, small fixes', lead: 'sonnet', think: 'sonnet', build: 'sonnet', check: 'sonnet', light: 'haiku', effort: 'medium' },
  { id: 'standard', label: 'Standard', note: 'A normal app with a few features', lead: 'opus', think: 'opus', build: 'sonnet', check: 'sonnet', light: 'haiku', effort: 'high' },
  { id: 'complex', label: 'Complex', note: 'Payments, private data, many moving parts', lead: 'opus', think: 'opus', build: 'opus', check: 'opus', light: 'sonnet', effort: 'high' },
  { id: 'hardest', label: 'Hardest', note: 'Novel or high-stakes engineering', lead: 'fable', think: 'fable', build: 'opus', check: 'opus', light: 'sonnet', effort: 'xhigh' },
];

const HARD = /\b(pay|payments?|bank\w*|trading|health|medical|real[ -]?time|multiplayer|distributed|concurren\w*|migrat\w*|encrypt\w*|compiler|multi[ -]?tenant|marketplace|saas|scal(e|able|ing)|millions?|from scratch|production|machine learning)\b/gi;
const SIMPLE = /\b(simple|small|basic|quick|landing page|portfolio|static|script|to[ -]?do)\b/i;

// Guesses how hard the job is from the words in the idea.
export function suggestLevel(idea) {
  const hits = [...new Set((idea.match(HARD) ?? []).map((w) => w.toLowerCase()))];
  if (hits.length >= 3) return { id: 'hardest', why: hits.join(', ') };
  if (hits.length) return { id: 'complex', why: hits.join(', ') };
  const simple = idea.match(SIMPLE);
  if (simple) return { id: 'simple', why: simple[0].toLowerCase() };
  return { id: 'standard', why: '' };
}
