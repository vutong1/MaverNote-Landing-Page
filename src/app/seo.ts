// Search-engine copy shared by the page, its metadata and its structured data,
// so the visible text and what crawlers read never drift apart.

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://mavernote.com').replace(/\/+$/, '');
export const repoUrl = 'https://github.com/vutong1/MaverNote';

export const siteTitle = 'MaverNote: Free, Open-Source Notion Alternative You Can Self-Host';

export const siteDescription =
  'MaverNote is an open-source, self-hosted, ADHD-friendly productivity workspace and Notion alternative. ' +
  'Manage tasks, take notes, organize projects, use Kanban boards and calendars, and collaborate on documents in real time.';

export const siteKeywords = [
  'MaverNote',
  'open-source Notion alternative',
  'self-hosted Notion alternative',
  'free Notion alternative',
  'ADHD-friendly productivity app',
  'ADHD task manager',
  'open-source productivity workspace',
  'self-hosted task manager',
  'open-source note-taking app',
  'Kanban board',
  'project management',
  'calendar',
  'real-time document collaboration',
];

export const faqs: { question: string; answer: string }[] = [
  {
    question: 'What is MaverNote?',
    answer: siteDescription,
  },
  {
    question: 'Is MaverNote a free, open-source Notion alternative?',
    answer:
      'Yes. MaverNote brings tasks, notes, documents, projects, Kanban boards and calendars into one workspace, like Notion, but its full source code is public under the MIT License. There are no paid plans, no trials, and no locked features.',
  },
  {
    question: 'Why is MaverNote ADHD-friendly?',
    answer:
      'MaverNote keeps everything in one place so there is less to switch between. Focus mode helps you work on one thing at a time, reminders bring tasks back when they matter, Kanban boards and calendars show your work visually, and the AI assistant can break large tasks into smaller sub-tasks.',
  },
  {
    question: 'Can I self-host MaverNote?',
    answer:
      'Yes. The full source code is on GitHub. Clone the repository and follow the README to run MaverNote on your own server with Docker, so your data stays under your control.',
  },
  {
    question: 'How can I support the project?',
    answer:
      'You can donate via PayPal (paypal.me/tongnamtuanvu) or by bank transfer to ACB, account 1690578888, Tong Nam Tuan Vu, SWIFT ASCBVNVXXXX. Starring the repository, reporting bugs, and contributing code help too.',
  },
  {
    question: 'How do I get help or report a bug?',
    answer: 'Open an issue on the MaverNote GitHub repository. The community and maintainers will follow up there.',
  },
];

export const structuredData = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'MaverNote',
    url: siteUrl + '/',
    description: siteDescription,
    applicationCategory: 'ProductivityApplication',
    operatingSystem: 'Web, Linux, Windows, macOS',
    isAccessibleForFree: true,
    license: 'https://opensource.org/licenses/MIT',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    author: [
      { '@type': 'Person', name: 'Vu Tong' },
      { '@type': 'Person', name: 'Quoc Le' },
    ],
    sameAs: [repoUrl],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'MaverNote',
    url: siteUrl + '/',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  },
];
