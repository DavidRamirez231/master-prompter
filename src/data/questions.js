// Asked for every idea. fallback is what the prompt says when skipped.
export const QUESTIONS = [
  { id: 'done', label: 'What does finished look like?', placeholder: 'members can book and pay from their phone', fallback: 'Propose a definition of done and confirm it with me.' },
  { id: 'features', label: 'Must-have features?', placeholder: 'sign up, book a class, pay, admin page…', fallback: 'Propose the smallest useful set and confirm it with me.' },
  { id: 'start', label: 'Starting point?', options: ['Empty folder', 'Existing code'], fallback: 'Look at the folder and find out.' },
  { id: 'stack', label: 'Tools or stack to use?', placeholder: 'React, Supabase, no paid services…', fallback: 'Recommend the simplest fit and explain why.' },
  { id: 'autonomy', label: 'How often should it check with you?', options: ['After the plan and every milestone', 'Only after the plan', 'Only when blocked'], fallback: 'After the plan and every milestone.' },
];
