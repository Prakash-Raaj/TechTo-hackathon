export const LENSES = [
  {
    id: 'value',
    name: 'The Value Lens',
    desc: 'Slows you toward durable businesses, ten-year holds.',
    questions: [
      'Is this a business you understand?',
      'What might change in ten years?',
      'Would you still be happy if the market closed for a year?',
    ],
  },
  {
    id: 'couch',
    name: 'The Couch Lens',
    desc: 'Anchors to your written plan and full time horizon.',
    questions: [
      'Is this part of your written plan, or a reaction?',
      'Does this change your target allocation?',
      'What would your plan from a calm day say?',
    ],
  },
  {
    id: 'trend',
    name: 'The Trend Lens',
    desc: 'Surfaces narratives and consumer signal alongside price.',
    questions: [
      'What story is the market telling about this?',
      'Is the narrative already priced in?',
      'What would change your mind on the trend?',
    ],
  },
  {
    id: 'skeptic',
    name: 'The Skeptic Lens',
    desc: 'Begins from a pre-mortem: how could this be wrong?',
    questions: [
      'If this goes badly, what was the cause?',
      'What are you assuming that might not hold?',
      'Who is on the other side of this trade, and why?',
    ],
  },
];

export const lensById = (id) => LENSES.find((l) => l.id === id);
