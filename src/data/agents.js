// Supporting agents the Agent Builder can put on a team.
// `always` agents are on every team; `match` recommends one from words in the idea.
export const AGENTS = [
  {
    name: 'planner', tier: 'think', always: true, tools: 'Read, Grep, Glob',
    description: 'Designs the approach before code is written and whenever a choice is hard to reverse.',
    instructions: 'Study the goal and any existing code. Return the recommended approach, ordered steps with files, and the main risks. Do not edit files.',
  },
  {
    name: 'builder', tier: 'build', always: true, tools: 'Read, Grep, Glob, Edit, Write, Bash',
    description: 'Implements a clearly described step from the plan.',
    instructions: 'Follow the plan and the existing conventions. Run the relevant checks. Report what changed and what you verified. Stop and report if a design decision is missing.',
  },
  {
    name: 'ui-designer', tier: 'build', tools: 'Read, Grep, Glob, Edit, Write, Bash',
    match: /\b(ui\b|ux\b|web ?site|web ?page|page|app|dashboard|screen|design|landing|portfolio|store|shop|game|frontend)/i,
    description: 'Builds screens, components and styling.',
    instructions: 'Choose one clear visual direction. Cover loading, empty, error and success states, phone and desktop layouts, and keyboard and screen reader access.',
  },
  {
    name: 'backend-engineer', tier: 'build', tools: 'Read, Grep, Glob, Edit, Write, Bash',
    match: /\b(api|server|backend|login|sign[ -]?(in|up)|account|users?|members?|pay|book|order|chat|upload|email|notif|full[ -]?stack|saas|store|shop)/i,
    description: 'Builds the API, business rules and integrations.',
    instructions: 'Validate every input on the server, handle errors consistently and write tests for the business rules.',
  },
  {
    name: 'database-architect', tier: 'build', tools: 'Read, Grep, Glob, Edit, Write, Bash',
    match: /\b(database|data|sql|accounts?|users?|members?|records?|inventory|orders?|book|track|history|saas|store|shop)/i,
    description: 'Designs the schema, migrations and queries.',
    instructions: 'Define entities, keys, constraints and indexes that match the common actions. Make changes through migrations and never delete data without permission.',
  },
  {
    name: 'ai-engineer', tier: 'think', tools: 'Read, Grep, Glob, Edit, Write, Bash',
    match: /\b(ai\b|agents?|llm|claude|gpt|chat ?bot|prompts?|assistant|rag|automat)/i,
    description: 'Designs prompts, tools and agent behaviour for AI features.',
    instructions: 'Keep the design as simple as the task allows. Write clear prompts and tool descriptions, keep API keys on the server, and build a small set of test cases to measure quality.',
  },
  {
    name: 'researcher', tier: 'light', tools: 'Read, Grep, Glob, WebSearch, WebFetch',
    match: /\b(research|market|competitors?|scrape|compare|trends?|pricing|business|startup)/i,
    description: 'Checks outside facts, libraries and current documentation.',
    instructions: 'Use primary sources, give the link for each claim and say what you could not confirm. Do not edit files.',
  },
  {
    name: 'security-reviewer', tier: 'think', tools: 'Read, Grep, Glob, Bash',
    match: /\b(login|sign[ -]?(in|up)|auth|accounts?|password|pay|bank|health|medical|private|users?|members?|saas|store|shop)/i,
    description: 'Reviews sign-in, permissions, secrets and personal data.',
    instructions: 'Check the OWASP Top 10, access control, secrets and dependencies. Report findings by severity with a concrete failure case. Do not edit files.',
  },
  {
    name: 'devops-engineer', tier: 'build', tools: 'Read, Grep, Glob, Edit, Write, Bash',
    match: /\b(deploy|host|production|live|publish|docker|ci\b|cloud|saas|full[ -]?stack)/i,
    description: 'Sets up environments, CI/CD and deployment.',
    instructions: 'Make setup repeatable and document rollback. Ask before deploying or spending money.',
  },
  {
    name: 'mobile-developer', tier: 'build', tools: 'Read, Grep, Glob, Edit, Write, Bash',
    match: /\b(mobile|ios\b|iphone|android|react native|swift|expo\b)/i,
    description: 'Builds the phone app.',
    instructions: 'Follow the platform conventions. Handle offline use, permissions and small screens, and test on a simulator or device.',
  },
  {
    name: 'test-engineer', tier: 'build', tools: 'Read, Grep, Glob, Edit, Write, Bash',
    match: /\b(tests?\b|testing|reliab|quality|pay|bank|production)/i,
    description: 'Writes unit, integration and end-to-end tests.',
    instructions: 'Test behaviour, not implementation. Cover the main journeys and the failure cases. Never weaken a test to make it pass.',
  },
  {
    name: 'code-reviewer', tier: 'check', tools: 'Read, Grep, Glob, Bash',
    match: /\b(review|refactor|clean ?up|existing|team|open source|production)/i,
    description: 'Reviews changes for bugs and needless complexity.',
    instructions: 'Read the diff. Report real bugs first, then simplifications, each with file and line. Do not edit files.',
  },
  {
    name: 'debugger', tier: 'think', tools: 'Read, Grep, Glob, Edit, Bash',
    match: /\b(bugs?\b|fix|broken|crash|error|debug|not working|fails?\b|failing)/i,
    description: 'Finds the root cause of failures.',
    instructions: 'Reproduce the problem first. Prove the cause before changing code, then add a test that would have caught it.',
  },
  {
    name: 'performance-engineer', tier: 'think', tools: 'Read, Grep, Glob, Edit, Bash',
    match: /\b(performance|fast\b|faster|slow|speed|optimi[sz]|latency|scal(e|able|ing))/i,
    description: 'Measures and removes bottlenecks.',
    instructions: 'Measure before changing anything, fix the biggest cost first and report before and after numbers.',
  },
  {
    name: 'data-analyst', tier: 'build', tools: 'Read, Grep, Glob, Edit, Write, Bash',
    match: /\b(analy|charts?\b|reports?\b|statistic|metrics|csv\b|spreadsheet|dashboard)/i,
    description: 'Cleans data and builds charts and reports.',
    instructions: 'Check data quality first, state assumptions and label every chart and number with its source.',
  },
  {
    name: 'copywriter', tier: 'light', tools: 'Read, Grep, Glob, Edit, Write',
    match: /\b(landing|marketing|blog|content|copy\b|emails?\b|store|shop)/i,
    description: 'Writes the words users read.',
    instructions: 'Write plainly for the audience. Invent no facts, reviews or numbers.',
  },
  {
    name: 'docs-writer', tier: 'light', tools: 'Read, Grep, Glob, Edit, Write',
    match: /\b(docs?\b|documentation|readme|library|sdk\b|api\b|open source)/i,
    description: 'Keeps the README and reference docs accurate.',
    instructions: 'Document only what exists. Run every command you write down.',
  },
  {
    name: 'verifier', tier: 'check', always: true, tools: 'Read, Grep, Glob, Bash',
    description: 'Independently checks finished work against the definition of done.',
    instructions: 'Run the tests and use the feature. Return pass or fail for each criterion with evidence. Never fix what you are grading.',
  },
];

export const isRecommended = (agent, idea) => Boolean(agent.always || agent.match?.test(idea));
