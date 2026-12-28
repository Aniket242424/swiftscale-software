export const COMPANY = {
  name: 'SwiftScale Software',
  url: 'https://www.swiftscalesoftware.com',
  email: 'soubhik.das@swiftscalesoftware.com',
  phone: '+91 91726 65769',
  phoneHref: 'tel:+919172665769',
  whatsapp:
    'https://wa.me/919172665769?text=Hi%20SwiftScale%20Software!%20I%20would%20like%20to%20discuss%20a%20project.',
  calendly: 'https://calendly.com/soubhik-das-swiftscalesoftware/qraftai-demo',
  qraft: 'https://qa.swiftscalesoftware.com/',
  appealdesk: 'https://appealdesk.swiftscalesoftware.com/',
  appealdeskDemo: 'https://appealdesk.swiftscalesoftware.com/#pilot',
  appealdeskFilm: 'https://youtu.be/N0Iao30ooqY',
  studentWhatsapp: 'https://wa.me/918788155105?text=Hi%20SwiftScale!%20I%20am%20a%20student%20and%20would%20like%20help%20with%20my%20final%20year%20project.',
  linkedin: 'https://www.linkedin.com/company/115798063/',
};

// EmailJS IDs are public browser identifiers, carried over from the previous site.
export const EMAILJS = {
  service: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'service_9g3nhzl',
  template: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID_CONTACT || 'template_qknt74a',
  careers: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID_CAREERS || 'template_u88hszs',
  key: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'Wq1KCQz6S9BnCCZOU',
};

export const GA_ID = 'G-5ESQCVR8X0';

// Official mark, viewBox 0 0 526 274
export const MARK = {
  bird: 'M 110 106 L 138 132 L 150 141 L 161 147 L 169 150 L 183 153 L 244 153 L 247 152 L 271 137 L 276 133 L 277 133 L 278 131 L 261 118 L 253 113 L 244 109 L 230 106 Z M 0 1 L 31 30 L 57 53 L 77 66 L 89 72 L 106 78 L 119 81 L 127 82 L 208 82 L 218 83 L 233 86 L 251 92 L 268 101 L 315 136 L 330 150 L 335 156 L 340 164 L 343 170 L 346 179 L 347 185 L 347 200 L 345 210 L 342 219 L 335 234 L 325 249 L 312 264 L 332 254 L 350 242 L 365 230 L 381 215 L 406 186 L 440 138 L 458 109 L 466 99 L 475 90 L 490 79 L 502 73 L 515 68 L 525 66 L 514 62 L 486 54 L 465 50 L 442 50 L 430 53 L 420 58 L 412 64 L 375 95 L 374 95 L 372 98 L 405 127 L 400 127 L 379 117 L 352 100 L 245 18 L 230 10 L 213 4 L 197 1 Z',
  bars: 'M 163 230 L 161 230 L 154 235 L 149 237 L 146 240 L 138 245 L 133 247 L 130 250 L 114 260 L 109 262 L 103 267 L 100 268 L 96 271 L 163 271 Z M 235 185 L 233 185 L 229 187 L 200 205 L 192 211 L 181 217 L 181 272 L 235 271 Z M 296 146 L 293 147 L 285 152 L 282 155 L 277 157 L 252 173 L 252 271 L 260 271 L 273 267 L 285 261 L 293 255 L 300 248 L 303 244 L 307 235 L 307 155 L 302 150 Z',
};

// `form` is the shape the beads take while the service is on screen (see components/World.js).
export const SERVICES = [
  { form: 'code', name: 'AI and full-stack products', text: 'Web platforms, mobile apps, APIs and agent workflows, from a scoped discovery week through to production.', tools: 'React, Next.js, TypeScript, Flutter, Node.js, Python, PostgreSQL' },
  { form: 'check', name: 'Test automation', text: 'Web and API suites your own team can maintain. We keep what works, replace what flakes, and wire it into your pipeline.', tools: 'Playwright, Selenium, Cypress, Postman, GitHub Actions' },
  { form: 'phone', name: 'Mobile automation', text: 'Smoke and regression coverage on real iOS and Android devices, including gestures, deep links and notifications.', tools: 'Appium, Detox, XCUITest, Espresso, BrowserStack' },
  { form: 'cloud', name: 'Cloud and DevOps', text: 'Architecture reviews, migrations, infrastructure as code, deployment pipelines, monitoring and cost audits.', tools: 'AWS, Google Cloud, Azure, Terraform, Kubernetes' },
  { form: 'funnel', name: 'Sales funnels and CRM', text: 'Landing pages, lead capture and routing, follow-up, and reporting that shows where enquiries come from.', tools: 'HubSpot, Zoho, Pipedrive, GA4, Tag Manager' },
];

// One full screen each in the sideways team section. `form` is the bead shape, `tone` the colour.
// In a quote line, ~word~ is struck through as the panel arrives. `more` is the smaller second half of a quote.
export const TEAM = [
  { name: 'Omkar', role: 'Co-founder and CEO', form: 'compass', tone: 'sky', size: 5, bio: 'Leads the company: what we build, who we build it for, and what we turn down.', quote: ['Do the work properly,', 'and be straight with', 'people about it.'] },
  { name: 'Aniruddha', photo: '/team/aniruddha.webp', role: 'Co-founder and CTO', form: 'bolt', tone: 'navy', dark: true, size: 7.6, bio: 'Takes a product from a blank page to working software in hours. AI, web, mobile or cloud, there is no part of the stack Aniruddha cannot take on, however new it is.', quote: ['They say ~months~.', 'I say hours.'], more: ['Any stack. Any scale. Built whole.', 'Can’t be done? Give me an hour.'] },
  { name: 'Soubhik Das', role: 'Co-founder, GTM', form: 'bubble', tone: 'white', size: 5.4, bio: 'More than eight years in enterprise testing and platform engineering, now bringing our products to the teams who need them.', quote: ['Listen first.', 'People will tell you', 'what to build.'] },
  { name: 'Aniket', photo: '/team/aniket.webp', role: 'Co-founder and VP of Engineering', form: 'shield', tone: 'blue', dark: true, size: 5.6, bio: 'Previously at Amazon. Leads engineering and QA, and holds both to the same standard.', quote: ['I break it before', 'your users can.', 'What survives, ships.'] },
  { name: 'Parth', photo: '/team/parth.webp', role: 'Lead AI Architect', form: 'network', tone: 'orange', size: 5.8, bio: 'Designs how our AI systems reason, act and check their own work. Tries new models and methods as they arrive, and knows which ones deserve a place in a product.', quote: ['By the time you', 'call it a trend, I’ve', 'already built with it.'] },
];

export const WAYS = [
  ['Start with an audit', 'We look through your code, tests, cloud setup or AI pipeline and hand you a plan, most important fixes first. You are free to stop there.'],
  ['Hand us a project', 'Fixed scope and clear milestones, with something new to look at every week. When it is done, all of the code is yours.'],
  ['Add us to your team', 'Our engineers join your Slack, Jira and GitHub and ship with you every sprint, with working hours that overlap the US and UK.'],
];

export const ROLES = [
  { title: 'Test Automation Engineer (Senior / SDET)', where: 'Pune, hybrid. Full-time, 5 to 9 years', text: 'Own test automation for our own products and for client products in the US and UK. Design Selenium and Playwright frameworks from scratch, find root causes instead of adding retries, and wire reliable suites into CI/CD.', stack: 'Selenium, Core Java, Playwright, TypeScript, REST Assured, Docker, Jenkins, GitHub Actions' },
  { title: 'AI Agent and LLM Systems Engineer', where: 'Pune, hybrid. Full-time', text: 'Build reasoning loops and tool-use orchestration for our AI products across Claude, GPT and Gemini.', stack: 'Python, TypeScript, Playwright, LLM tool calling, Node.js' },
  { title: 'Full-Stack Software Engineer', where: 'Pune or remote overlap. Full-time', text: 'Ship production web platforms, internal dashboards and client APIs alongside work on our own products.', stack: 'React, Next.js, TypeScript, Node.js, PostgreSQL, AWS' },
  { title: 'Cloud and DevOps Engineer', where: 'Pune, hybrid. Full-time or contract', text: 'Design AWS and Google Cloud topologies, Terraform modules, CI/CD release gates and observability.', stack: 'AWS, Google Cloud, Terraform, Docker, Kubernetes, GitHub Actions' },
  { title: 'Mobile and Cross-Platform Engineer', where: 'Pune or remote. Full-time or contract', text: 'Build iOS and Android apps in React Native or Flutter, and automate them across real devices.', stack: 'React Native, Flutter, TypeScript, Appium' },
];
