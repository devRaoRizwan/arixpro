export interface Faq {
  question: string;
  answer: string;
}

export const faqs: Faq[] = [
  {
    question: 'How much does a backend cost?',
    answer: 'It depends on the scope, so we scope first, over three days by email, and then give you one fixed quote for the whole build. That number does not change halfway through.',
  },
  {
    question: 'Who owns the code?',
    answer: 'You do, 100%, from day one. Your repository, database, cloud accounts, and IP transfer to you at launch.',
  },
  {
    question: "You're in Lahore. What about timezones?",
    answer: 'We send written updates and provide staging links you can test at any time. Our working hours overlap with EU and US mornings.',
  },
  {
    question: 'What happens after launch?',
    answer: "30 days of bug fixes and monitoring are included in every build. After that, choose optional monthly support or take the code in-house. It's documented, and it's yours.",
  },
  {
    question: 'Do you build mobile apps or WordPress sites?',
    answer: 'We build websites, web platforms, mobile apps, backends, APIs, automation, data pipelines, system rescue, AI chatbots, and SEO. Share your requirements and we can confirm whether the work fits.',
  },
];

export const homeFaqs: Faq[] = [
  ...faqs.slice(0, 3),
  {
    question: 'Do I have to get on a call?',
    answer:
      "No. The brief, the feasibility notes, the scope and the fixed quote can all run over email. If you'd like a call at any point, we'll arrange one. It's your choice, never a requirement.",
  },
  ...faqs.slice(3, 4),
];
