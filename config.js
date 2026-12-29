/* The demo's settings: a made-up person, made-up companies and dates that follow today's date.
   To make your own Applai, use Applai_Starter.zip and Setup_Guide.pdf instead of editing this file. */
const D_=n=>{const d=new Date();if(d.getHours()<4)d.setDate(d.getDate()-1);d.setHours(12);d.setDate(d.getDate()+n);return d},ISO=n=>{const d=D_(n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')},SHORT=n=>D_(n).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}),LONG_=n=>D_(n).toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric',year:'numeric'}),JOB=n=>new URL('demo-job.html?job='+n,location.href).href;
self.APPLAI_CONFIG = {
  createdOn: ISO(-14),
  artifactUrl: '',
  person: { first: 'Maya', last: 'Example', suffix: '', email: 'maya@example.com', phone: '614-555-0123', location: 'Columbus, Ohio' },
  links: { website: 'https://maya.example.com/', linkedin: 'https://www.linkedin.com/in/maya-example', github: '' },
  moreLinks: [],
  home: { name: 'Columbus, OH', at: [39.96, -83.00] },
  homeCountry: 'United States',
  regions: ['United States', 'Canada'],
  phoneCodes: {},

  field: 'marketing',
  headline: 'Marketing coordinator with four years in email, social media and events for a regional retailer.',
  toolsLine: 'Works in HubSpot, Canva, Google Analytics and Excel.',
  roles: [
    { name: 'Content', search: 'content marketing specialist', match: 'content|copywrit|editor' },
    { name: 'Social media', search: 'social media manager', match: 'social' },
    { name: 'Email and CRM', search: 'email marketing specialist', match: 'email|crm|lifecycle|retention' },
    { name: 'Events', search: 'event marketing coordinator', match: 'event' },
    { name: 'General marketing', search: 'marketing coordinator', match: 'marketing|brand' }
  ],
  skills: ['Email marketing', 'Social media', 'Copywriting', 'Event planning', 'HubSpot', 'Canva', 'Google Analytics', 'Excel', 'SEO', 'Budgeting', 'Project management', 'A/B testing'],
  skillWords: { 'Email marketing': 'email', 'Social media': 'social media|instagram|tiktok', Copywriting: 'copywrit|writing', 'Event planning': 'event', SEO: '\\bSEO\\b|search engine', 'A/B testing': 'a/b|experiment', 'Paid ads': 'paid (ads|media|social)|google ads|ppc', Photoshop: 'photoshop|adobe', Salesforce: 'salesforce', 'Video editing': 'video', 'Project management': 'project manage|deadlines' },
  generalSkills: ['Excel', 'Canva', 'HubSpot', 'Google Analytics'],
  keepCapitals: ['HubSpot', 'Canva'],

  resumeOrder: 'experience',
  experience: [
    { title: 'Marketing Coordinator', org: 'Riverbend Home Stores', dates: '2023 to present', b: ['Run a weekly newsletter to 40,000 subscribers and test two subject lines for each send.', 'Plan six in-store events a year with a budget of $30,000.'] },
    { title: 'Marketing Assistant', org: 'Oakfield Library Foundation', dates: '2021 to 2023', b: ['Wrote social posts and donor emails, and kept the event calendar.'] }
  ],
  projectsTitle: 'Selected work',
  projects: [
    { t: 'Welcome email series for new customers', k: ['Email marketing', 'Copywriting', 'A/B testing', 'HubSpot'], b: ['Wrote and set up five emails in HubSpot.', 'Raised the open rate from 21% to 34% over three months.'], say: 'The work closest to this role is a welcome email series I wrote and tested, which raised our open rate from 21% to 34% in three months.' },
    { t: 'Spring open house campaign', k: ['Event planning', 'Social media', 'Budgeting', 'Project management'], b: ['Planned the campaign across email, Instagram and local press.', 'Brought 1,200 visitors in one weekend.'], say: 'The work closest to this role is our spring open house, which I planned across email, social media and local press and which brought 1,200 visitors in one weekend.' }
  ],
  education: [{ school: 'Ohio Example University', degree: 'BA, Communication', dates: '2017 to 2021' }],
  extrasTitle: 'Awards and certificates',
  extras: 'HubSpot Email Marketing certificate, 2024.',
  currentJob: 'Marketing Coordinator, Riverbend Home Stores',
  gradeAverage: '3.6/4',
  degrees: [{ school: 'Ohio Example University', degree: 'BA', level: 'bachelor', discipline: 'Communication', from: '2017', fromMonth: 'August', to: '2021', toMonth: 'May', gpa: '3.6' }],
  alumniSchool: 'Ohio Example University',

  work: { auth: 'Authorized to work in the US', sponsorship: 'No sponsorship needed in the US', start: 'Three weeks after an offer', relocate: 'No', pay: 50 },
  daily: { apps: 2, minutes: 45 },
  workStyles: ['Online', 'In person', 'Hybrid'],
  hours: ['Full-time'],
  letterIntro: 'I am a marketing coordinator at a regional retailer, where I run our email program and in-store events.',
  letterClose: 'I like work where the results can be measured, and I would welcome the chance to talk about how I could contribute.',
  pitch: 'I coordinate marketing for a regional retailer, where I run a weekly newsletter to 40,000 people and six events a year.',
  followUpOffer: 'If it is useful, I can send samples of my email and event campaigns.',
  connectionNote: 'Hi [first name], I coordinate email and events for a regional retailer and have applied to [company]. I would value hearing how you found your way into your role.',
  questions: [
    { id: 'edu', q: 'What is your highest level of education?', a: 'Bachelor’s degree' },
    { id: 'state', q: 'Which US state do you live in?', a: 'Ohio' },
    { id: 'visa', q: 'If you need sponsorship, what is your visa type and expiration date?', a: 'N/A' }
  ],
  longAnswers: [
    { id: 'why', q: 'Why are you looking for a new role?', a: 'I have grown our email program as far as I can with a small team, and I want to work on larger campaigns.' },
    { id: 'proud', q: 'Describe a project you are proud of', a: 'I wrote and tested a five-part welcome email series in HubSpot. The open rate rose from 21% to 34% in three months.' }
  ],

  platforms: ['LinkedIn', 'Indeed', 'Handshake', 'Glassdoor'],
  listings: [
    { id: 'ex1', co: 'Example Outdoor Co.', role: 'Email Marketing Specialist', type: 'Email and CRM', region: 'United States', loc: 'Columbus, OH', size: 'Mid', url: JOB(1), k: ['Email marketing', 'Copywriting', 'A/B testing', 'Salesforce'], about: 'Run the email calendar and test new ideas.', chk: SHORT(-1), posts: [{ url: JOB(1), src: 'Company page', d: ISO(-1), id: 'ex1' }, { url: 'https://www.linkedin.com/jobs/', src: 'LinkedIn', d: ISO(-3) }, { url: 'https://www.indeed.com/', src: 'Indeed', d: ISO(-6) }], paylo: 58000, payhi: 72000 },
    { id: 'ex2', co: 'Sample Museum', role: 'Event Marketing Coordinator', type: 'Events', region: 'United States', loc: 'Cleveland, OH (hybrid)', size: 'Small', url: JOB(2), k: ['Event planning', 'Social media', 'Budgeting', 'Video editing'], about: 'Promote exhibitions and member evenings.', chk: SHORT(-1) },
    { id: 'ex3', co: 'Placeholder Foods', role: 'Social Media Manager', type: 'Social media', region: 'United States', loc: 'Remote', size: 'Large', url: JOB(3), k: ['Social media', 'Copywriting', 'Paid ads'], about: 'Plan and write posts for three brands.', chk: SHORT(-1) },
    { id: 'ex4', co: 'Invented Travel', role: 'Content Editor', type: 'Content', region: 'United States', loc: 'Remote', size: 'Small', url: JOB(4), k: ['Copywriting', 'SEO', 'Project management'], about: 'Edit city guides and newsletters.', chk: SHORT(-2) },
    { id: 'ex5', co: 'Specimen Books', role: 'Brand Marketing Coordinator', type: 'General marketing', region: 'Canada', loc: 'Toronto, Canada', size: 'Mid', url: JOB(5), k: ['Social media', 'Event planning', 'Budgeting', 'Photoshop'], about: 'Plan book launches and author events.', chk: SHORT(-1) }
  ],
  events: [
    { id: 'evx1', t: 'Example City Career Fair', d: ISO(30), w: LONG_(30) + ', 10 AM to 2 PM', m: 'In person', l: 'Columbus, OH', c: [39.96, -83.00], n: 'A general hiring fair.', u: 'https://example.com/fair' },
    { id: 'evx2', t: 'Sample Marketing Meetup', d: ISO(12), w: LONG_(12) + ', 6 PM ET', m: 'Online', l: 'Online, free', n: 'Short talks and group chats.', u: 'https://example.com/meetup' }
  ],
  guide: null,
  demo: {
    apps: [
      { id: 'd1', co: 'Example Bakery Group', role: 'Email Marketing Manager', status: 'Interview', on: ISO(-12), next: 'Second interview, prepare two campaign examples', hist: [{ s: 'Applied', d: ISO(-12) }, { s: 'Assessment', d: ISO(-8) }, { s: 'Interview', d: ISO(-3) }] },
      { id: 'd2', co: 'Demo Cycling Club', role: 'Events Coordinator', status: 'Assessment', on: ISO(-9), next: 'Writing task due ' + ISO(3), hist: [{ s: 'Applied', d: ISO(-9) }, { s: 'Assessment', d: ISO(-2) }] },
      { id: 'd3', co: 'Pretend Pets', role: 'Social Media Specialist', status: 'Offer', on: ISO(-13), next: 'Reply by ' + ISO(5), hist: [{ s: 'Applied', d: ISO(-13) }, { s: 'Interview', d: ISO(-7) }, { s: 'Offer', d: ISO(-1) }] },
      { id: 'd4', co: 'Fictional Furniture', role: 'Marketing Coordinator', status: 'Rejected', on: ISO(-11), next: 'Closed', hist: [{ s: 'Applied', d: ISO(-11) }, { s: 'Rejected', d: ISO(-4) }] },
      { id: 'd5', co: 'Mock Theatre', role: 'Audience Development Assistant', status: 'Applied', on: ISO(-2), next: 'Follow up on ' + ISO(5), hist: [{ s: 'Applied', d: ISO(-2) }] },
      { id: 'd6', co: 'Test Kitchen Media', role: 'Newsletter Editor', status: 'Applied', on: ISO(-2), next: 'Follow up on ' + ISO(5), hist: [{ s: 'Applied', d: ISO(-2) }] },
      { id: 'd7', co: 'Dummy Data Garden Center', role: 'Digital Marketing Assistant', status: 'Applied', on: ISO(-1), next: 'Follow up on ' + ISO(6), hist: [{ s: 'Applied', d: ISO(-1) }] },
      { id: 'd8', co: 'Trial Run Shoes', role: 'CRM Specialist', status: 'Applied', on: ISO(-1), next: 'Follow up on ' + ISO(6), hist: [{ s: 'Applied', d: ISO(-1) }] }
    ],
    logs: [{ id: 'l1', co: 'Example Bakery Group', d: ISO(-3), q: 'How would you find out why an email campaign did badly?', a: 'Said I would look at the open rate.', b: 'Go step by step: did it arrive, was it opened, was it clicked, did people buy? Compare each number with our usual one, then test one change.', r: 'Improve' }],
    notes: [{ id: 'n1', t: 'Email numbers in two minutes', raw: 'open rate = subject + sender. click rate = content/offer. test one thing at a time!! bounce', neat: 'Open rate\nShows how well the subject line and sender name work.\n\nClick rate\nShows how well the content and the offer work.\n\nTesting\nChange one thing at a time, so you know what made the difference.' }]
  }
};
