import { QUESTIONS } from '../data/questions.js';

const bullets = (items) => items.map((item) => `- ${item}`).join('\n');

const answerLines = (questions, answers) =>
  questions.map((q) => `- ${q.label} ${answers[q.id]?.trim() || q.fallback}`).join('\n');

// general questions plus those of the focus areas that are on
// two areas can ask the same thing, so each id appears once
export const questionsFor = (focus) => [
  ...new Map([...QUESTIONS, ...focus.flatMap((f) => f.questions)].map((q) => [q.id, q])).values(),
];

const standards = (focus, building) =>
  focus
    .map((f) => `### ${f.name}\n${bullets((building && f.buildRequirements) || f.requirements)}`)
    .join('\n\n');

const agentFile = (a) => `### .claude/agents/${a.name}.md
---
name: ${a.name}
description: ${a.description}
tools: ${a.tools}
model: ${a.model}${a.effort ? `\neffort: ${a.effort}` : ''}
---
${a.instructions}`;

// The main output: paste into Claude Code.
export function buildAgentPrompt({ idea, answers, focus, team, lead }) {
  const asked = questionsFor(focus);
  return `You are a lead engineer who plans the work and directs a team of specialist agents. Help me build this:

<goal>
${idea.trim()}
</goal>

<context>
${answerLines(asked, answers)}
</context>
${focus.length ? `\n## Quality bar\n\n${standards(focus, true)}\n` : ''}
## Step 1: Understand
This session should run on ${lead}. If it does not, ask me to switch with /model ${lead}.
Look at the current folder. Then ask me only the questions whose answers would change what you build (five at most). Do not write code yet.

## Step 2: Set up the team
Reuse any agent I already have that fits. Otherwise create these files, adapting each one to this project. Add an agent only if the work needs it, and drop any that it does not.
If new agents are not available right away, tell me to restart Claude Code.

${team.map(agentFile).join('\n\n')}

## Choosing models
Use each agent's model as written. If a task turns out harder than expected, or an agent fails it twice, run it again on a stronger model (haiku, sonnet, opus, then fable) and tell me. If a model is not available on my plan, use the next one down and tell me.

## Step 3: Plan
Write PLAN.md with: assumptions, scope (in and out), architecture, milestones that each end in something I can try, and a definition of done for each. Show it to me and wait for approval.
Also write a short CLAUDE.md with the stack, the commands and the project conventions.

## Step 4: Build, one milestone at a time
- Give each agent a complete brief: the goal and why, the files, the constraints, what is already known and what to report back. It cannot see this conversation.
- Run agents in parallel only when they will not edit the same files.
- After each milestone, have a different agent from the one that built it check it. Send failures back, and if it fails twice, rethink the approach with me.
- Run it for real before calling it done. A passing build is not proof that it works.
- Commit after each verified milestone if this is a git repository.

## Rules
- Prefer the simplest solution that meets the goal. Add nothing I did not ask for.
- Ask before deleting data, deploying, publishing, spending money or using my accounts.
- Keep secrets out of the code and out of git.
- Report honestly: what works, what is untested and what you skipped.`;
}

// One prompt with no agents, for any AI.
export function buildSinglePrompt({ idea, answers, focus }) {
  const roles = focus.map((f) => f.role);
  const output = focus.length ? focus.map((f) => f.output).join(' ') : 'A short plan, then the complete result, then how to check it.';
  return `You are ${roles.length ? roles.join(', and also ') : 'an expert in the subject of this task'}.

## Task
${idea.trim()}

## Context
${answerLines(questionsForSingle(focus), answers)}
${focus.length ? `\n## Requirements\n\n${standards(focus, false)}\n` : ''}
## Before you start
If something important is unclear, ask me up to three questions. Otherwise state your assumptions and continue.

## Output format
${output}`;
}

// learning on its own is not a build, so the build questions do not apply
export const learningOnly = (focus) => focus.length === 1 && focus[0].id === 'learning';
const questionsForSingle = (focus) => (learningOnly(focus) ? focus[0].questions : questionsFor(focus));

// A request that has an AI tailor either prompt above before you use it.
export function buildMetaPrompt(input) {
  const draft = input.team.length && !learningOnly(input.focus) ? buildAgentPrompt(input) : buildSinglePrompt(input);
  return `You are an expert prompt engineer who designs prompts and multi-agent workflows.

Improve the draft below so it fits my goal closely. Do not carry out the task.
- Make the goal and definition of done specific.
- If it has agents, rewrite each description and instructions for this project, using as few agents as will do the job, and give harder work to stronger models.
- Keep the approval steps, the independent checks and the safety rules.
- Do not invent facts about me.

<draft>
${draft}
</draft>

Reply with the improved prompt in one code block, then list your assumptions and the changes you made.`;
}
