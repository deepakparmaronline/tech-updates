export const SITE_AUTHOR = {
  name: 'Deepak Parmar',
  href: '/author/deepak-parmar/',
  linkedin: 'https://www.linkedin.com/in/deepakparmaronline/',
  role: 'SEO Specialist and Web Developer',
  location: 'Indore, Madhya Pradesh, India',
  shortBio: 'Deepak Parmar is an SEO specialist and web developer based in Indore, India. He writes about AI tools, search, automation and practical technology guides on Tech Updates.',
  bio: [
    'Deepak Parmar is an SEO specialist and web developer based in Indore, Madhya Pradesh, India, with seven years of experience. His work spans SEO, content marketing, digital marketing and web development.',
    'At Tech Updates, he writes practical guides on AI tools, search and automation. He aims to make technical topics easier to understand, with clear steps, useful examples and links to sources.',
  ],
  expertise: ['Search engine optimization', 'Technical SEO', 'Content marketing', 'Web development', 'AI tools', 'Automation'],
} as const;

export const getAuthorUrl = () =>
  `${(process.env.NEXT_PUBLIC_SITE_URL || 'https://techupates.blog').replace(/\/$/, '')}${SITE_AUTHOR.href}`;

export const getAuthorSchema = () => ({
  '@type': 'Person',
  '@id': `${getAuthorUrl()}#person`,
  name: SITE_AUTHOR.name,
  url: getAuthorUrl(),
  jobTitle: SITE_AUTHOR.role,
  description: SITE_AUTHOR.shortBio,
  sameAs: [SITE_AUTHOR.linkedin],
  knowsAbout: [...SITE_AUTHOR.expertise],
});
