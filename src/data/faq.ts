export interface Faq {
  question: string;
  answer: string;
}

export const faqs: Faq[] = [
  {
    question: 'How much does a backend cost?',
    answer: 'Fixed quote after a 3-day scope — MVP backends start at $4,500, API work at $2,500, and a Rescue & Scale audit is a flat $750. The agreed price is final: if a feature takes longer than we estimated, that is our problem, not your invoice.',
  },
  {
    question: 'Who owns the code?',
    answer: 'You do — 100%, from day one. Your repository, database, cloud accounts, and IP transfer to you at launch.',
  },
  {
    question: "You're in Lahore — what about timezones?",
    answer: 'We send written updates and provide staging links you can test at any time. Our working hours overlap with EU and US mornings.',
  },
  {
    question: 'What happens after launch?',
    answer: "30 days of bug fixes and monitoring are included in every build. After that, optional monthly support — or take the code in-house. It's documented, and it's yours.",
  },
  {
    question: 'Do you build mobile apps or WordPress sites?',
    answer: "We build Python backends, APIs, and web products, not mobile apps or WordPress sites. If your project needs either, we'll tell you and refer you elsewhere.",
  },
];
