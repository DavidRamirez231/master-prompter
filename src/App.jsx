import { useState } from 'react';
import AgentTeam from './components/AgentTeam.jsx';
import { AGENTS, isRecommended } from './data/agents.js';
import { FOCUS } from './data/focus.js';
import { LEVELS, suggestLevel } from './data/models.js';
import { buildAgentPrompt, buildMetaPrompt, buildSinglePrompt, learningOnly, questionsFor } from './lib/build.js';

const MODES = [
  { id: 'agents', label: 'Claude Code + agents', hint: 'Paste into Claude Code, inside your project folder.', build: buildAgentPrompt },
  { id: 'single', label: 'Single prompt', hint: 'Paste into any AI. No agents.', build: buildSinglePrompt },
  { id: 'meta', label: 'Meta-prompt', hint: 'Paste into any AI first. It tailors the prompt, which you then use.', build: buildMetaPrompt },
];

const card = 'rounded-xl border border-edge bg-card p-5';
const field = 'w-full rounded-lg border border-edge bg-dark px-3 py-2 text-sm outline-none focus:border-accent';
const chip = (on) => `cursor-pointer rounded-lg border px-3 py-1.5 text-sm ${on ? 'border-accent bg-accent text-dark' : 'border-edge text-muted hover:border-muted'}`;

export default function App() {
  const [idea, setIdea] = useState('');
  const [answers, setAnswers] = useState({});
  // each of these holds only what the user changed; the rest follows the idea
  const [focusPicks, setFocusPicks] = useState({});
  const [agentPicks, setAgentPicks] = useState({});
  const [modelPicks, setModelPicks] = useState({});
  const [levelPick, setLevelPick] = useState('');
  const [modePick, setModePick] = useState('');
  const [custom, setCustom] = useState([]);
  const [status, setStatus] = useState({ text: '', result: '' });

  const suggestion = suggestLevel(idea);
  const level = LEVELS.find((l) => l.id === (levelPick || suggestion.id));
  const isFocused = (f) => focusPicks[f.id] ?? f.match.test(idea);
  const focus = FOCUS.filter(isFocused);
  const agents = [...AGENTS, ...custom].map((a) => {
    const model = modelPicks[a.name] ?? level[a.tier];
    return {
      ...a,
      on: agentPicks[a.name] ?? isRecommended(a, idea),
      model,
      effort: ['haiku', 'inherit'].includes(model) ? '' : level.effort,
    };
  });
  const team = agents.filter((a) => a.on);
  const mode = MODES.find((m) => m.id === (modePick || (learningOnly(focus) ? 'single' : 'agents')));
  const result = idea.trim() ? mode.build({ idea, answers, focus, team, lead: level.lead }) : '';
  // the copy message only applies to the text that was copied
  const message = status.result === result ? status.text : '';

  const pickLevel = (id) => {
    setLevelPick(id);
    setModelPicks({});
  };

  const addAgent = ({ name, job }) => {
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const description = job.trim().replace(/\s+/g, ' ');
    if (!slug || !description || agents.some((a) => a.name === slug)) return false;
    setCustom([...custom, { name: slug, description, instructions: description, tier: 'build', tools: 'Read, Grep, Glob, Edit, Write, Bash', always: true }]);
    return true;
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(result);
      setStatus({ text: 'Copied ✓', result });
    } catch {
      setStatus({ text: 'Could not copy. Select the text and copy it.', result });
    }
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-bold">Master Prompter</h1>
      <p className="mt-1 text-muted">Describe anything. Get the master prompt and the agent team to build it.</p>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <section className={`${card} space-y-4`}>
            <label className="block">
              <span className="font-semibold">1. Your idea</span>
              <textarea rows={4} value={idea} onChange={(e) => setIdea(e.target.value)} placeholder="an app where gym members book classes and pay monthly" className={`${field} mt-2`} />
            </label>
            <div>
              <p className="text-sm font-semibold">Focus areas</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {FOCUS.map((f) => (
                  <button key={f.id} type="button" aria-pressed={isFocused(f)} onClick={() => setFocusPicks({ ...focusPicks, [f.id]: !isFocused(f) })} className={chip(isFocused(f))}>
                    {f.icon} {f.name}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section className={`${card} space-y-3`}>
            <h2 className="font-semibold">2. Details <span className="text-sm font-normal text-muted">(all optional)</span></h2>
            {questionsFor(focus).map((q) => (
              <label key={q.id} className="block">
                <span className="text-sm font-semibold">{q.label}</span>
                {q.options ? (
                  <select value={answers[q.id] ?? ''} onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })} className={`${field} mt-1`}>
                    <option value="">Skip</option>
                    {q.options.map((o) => <option key={o}>{o}</option>)}
                  </select>
                ) : (
                  <input value={answers[q.id] ?? ''} onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })} placeholder={q.placeholder} className={`${field} mt-1`} />
                )}
              </label>
            ))}
          </section>

          <section className={`${card} space-y-3`}>
            <h2 className="font-semibold">3. How hard is it?</h2>
            <div className="flex flex-wrap gap-2">
              {LEVELS.map((l) => (
                <button key={l.id} type="button" aria-pressed={l.id === level.id} onClick={() => pickLevel(l.id)} className={chip(l.id === level.id)}>
                  {l.label}
                </button>
              ))}
            </div>
            <p className="text-sm text-muted">{level.note}. Main session: <span className="text-white">{level.lead}</span>. Stronger models cost more.</p>
            <p className="text-sm text-muted">
              {levelPick ? (
                <button type="button" onClick={() => pickLevel('')} className="cursor-pointer text-accent underline">Pick from my idea again</button>
              ) : (
                suggestion.why && `Suggested because your idea mentions: ${suggestion.why}.`
              )}
            </p>
          </section>

          <section className={`${card} space-y-3`}>
            <h2 className="font-semibold">4. Agent team <span className="text-sm font-normal text-muted">({team.length} on)</span></h2>
            <AgentTeam
              agents={agents}
              onToggle={(name, on) => setAgentPicks({ ...agentPicks, [name]: on })}
              onModel={(name, model) => setModelPicks({ ...modelPicks, [name]: model })}
              onAdd={addAgent}
            />
          </section>
        </div>

        <section className={`${card} flex flex-col self-start lg:sticky lg:top-4 lg:h-[calc(100vh-2rem)]`}>
          <div className="flex flex-wrap gap-2">
            {MODES.map((m) => (
              <button key={m.id} type="button" aria-pressed={m.id === mode.id} onClick={() => setModePick(m.id)} className={chip(m.id === mode.id)}>
                {m.label}
              </button>
            ))}
          </div>
          <p className="mt-2 text-sm text-muted">{mode.hint}</p>
          <textarea readOnly aria-label="Your prompt" value={result} placeholder="Type your idea and the prompt appears here." className={`${field} mt-3 min-h-96 flex-1 font-mono`} />
          <div className="mt-3 flex items-center gap-3">
            <button type="button" onClick={copy} disabled={!result} className="cursor-pointer rounded-lg bg-accent px-4 py-2 font-semibold text-dark disabled:cursor-not-allowed disabled:opacity-40">
              Copy prompt
            </button>
            <span role="status" className="text-sm text-muted">{message}</span>
          </div>
        </section>
      </div>
    </main>
  );
}
