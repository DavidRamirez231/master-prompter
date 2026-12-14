import { useState } from 'react';
import { MODELS } from '../data/models.js';

const field = 'rounded-lg border border-edge bg-dark px-2 py-1 text-sm outline-none focus:border-accent';

const ModelSelect = ({ label, value, onChange }) => (
  <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} className={field}>
    {MODELS.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}
  </select>
);

export default function AgentTeam({ agents, onToggle, onModel, onAdd }) {
  const [draft, setDraft] = useState({ name: '', job: '' });

  const add = (event) => {
    event.preventDefault();
    if (onAdd(draft)) setDraft({ name: '', job: '' });
  };

  return (
    <div className="space-y-3">
      <ul className="space-y-3">
        {agents.map((a) => (
          <li key={a.name} className={`rounded-lg border p-3 ${a.on ? 'border-accent/60' : 'border-edge'}`}>
            <label className="flex cursor-pointer gap-2 text-sm">
              <input type="checkbox" checked={a.on} onChange={(e) => onToggle(a.name, e.target.checked)} className="mt-1 accent-accent" />
              <span>
                <span className="font-semibold">{a.name}</span>
                <span className="block text-muted">{a.description}</span>
              </span>
            </label>
            {a.on && (
              <div className="mt-2 pl-6">
                <ModelSelect label={`Model for ${a.name}`} value={a.model} onChange={(v) => onModel(a.name, v)} />
              </div>
            )}
          </li>
        ))}
      </ul>
      <form onSubmit={add} className="flex flex-wrap gap-2">
        <input aria-label="New agent name" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} placeholder="Your own agent: name" className={field} />
        <input aria-label="New agent job" value={draft.job} onChange={(e) => setDraft({ ...draft, job: e.target.value })} placeholder="What it does" className={`${field} min-w-40 flex-1`} />
        <button type="submit" className="cursor-pointer rounded-lg border border-accent px-3 py-1 text-sm text-accent">Add agent</button>
      </form>
    </div>
  );
}
