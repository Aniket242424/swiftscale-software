import Legal from '@/components/Legal';
export const metadata = { title: 'Privacy policy', alternates: { canonical: '/privacy-policy' } };

// AppealDesk statements follow the product's own SECURITY, LLM_POLICY and ASSUMPTIONS documents. Change them together.
const PARTS = [
  ['Please do not send patient information through this website', 'The forms, email address and WhatsApp number on this site are for general enquiries. They are not set up for medical records. If you want to discuss a real claim, contact us first without any patient details.'],
  ['What we collect on this website', [
    'We collect what you type into our forms:',
    { list: [
      'Enquiries: your name, email address, company and message.',
      'Job and sales associate applications: your name, email address, phone number, the role, a link to your CV or profile, and your answers.',
      'Student projects: your name, email address, phone number, college, course, year and project details.',
    ] },
    'We also use Google Analytics to see how people use the site. Our cookie policy explains this.',
  ]],
  ['How we use it', 'We use this information to reply to you, assess applications, provide our services, improve the site and meet legal obligations. We do not sell your personal information.'],
  ['AppealDesk: our role', [
    'AppealDesk helps US medical billing companies prepare appeals for denied insurance claims. The billing company, or the medical practice it works for, decides what patient information goes into AppealDesk. We process it on their behalf and only on their instructions.',
    'We accept real patient information only after a business associate agreement (BAA) is signed with the customer, and only in an environment approved for it. Until then, AppealDesk is used with made-up sample data. If this policy and a signed BAA say different things about patient information, the BAA applies.',
  ]],
  ['AppealDesk: what it handles', { list: [
    'Account details: name, work email address, role, and sign-in and security records.',
    'Claim details: claim numbers, dates, amounts, insurers and denial reasons.',
    'Patient information the customer uploads: identifiers, and the medical records needed to support an appeal.',
    'Appeal work: draft letters, edits, reviews, final documents and results.',
    'An activity log of who viewed, changed or exported what, and when.',
  ] }],
  ['AppealDesk: how AI is used', [
    'AppealDesk uses an AI model from an outside provider to draft letters and check them against their sources. It sends the model only the excerpts needed for that letter, not the whole patient chart. The model cannot send, submit or change records. A person reviews every letter before it is used.',
    'We do not use customers’ patient information to train AI models. Any use of information with identities removed is off by default, and would need the customer’s agreement first. Before an AI provider receives real patient information, it must be covered by a BAA.',
  ]],
  ['AppealDesk: how it is protected', { list: [
    'Patient identifiers and medical text are encrypted by the application before they are stored.',
    'Each customer’s data is kept separate at the database level.',
    'Every user must sign in with two-step verification.',
    'Uploaded files are checked for viruses before use.',
    'Views, reveals, exports, sign-ins and changes are recorded in a log that cannot be edited.',
  ] }],
  ['AppealDesk: how long data is kept', [
    'These are our standard periods. A customer can agree different ones with us, and deletion pauses if the law requires records to be kept.',
    { list: [
      'Appeal cases, letters and final documents: 7 years after the case closes.',
      'Uploaded source documents: 1 year after the case closes.',
      'Activity logs: 6 years.',
      'When a customer leaves: 30 days to export their data. We then destroy the encryption keys and delete the data, keeping only the activity logs for the period above.',
    ] },
    'Automatic deletion of older cases starts once it is switched on for the customer’s account.',
  ]],
  ['AppealDesk: if you are a patient', 'Your medical practice or its billing company controls your records. Please contact them to see, correct or ask about your information. If you write to us, we will pass your request to them where we can identify them.'],
  ['QraftAI', 'When you sign up for QraftAI, we collect your name, email address and any information you choose to share. When you connect QraftAI to your application, we process the data needed to generate and run test cases for you.'],
  ['Who we share information with', 'We share information only with service providers who help us run this website and our products, such as hosting, email delivery, analytics, call booking and AI providers, and only as needed for that work. Google, Calendly, WhatsApp and YouTube also handle information under their own policies when you use them. We may disclose information if the law requires it. AppealDesk customers can ask us for the current list of providers.'],
  ['Where information is handled', 'We are based in India, and some of our service providers are in other countries, including the United States. Information you send through this website may be handled in any of these places. Where AppealDesk stores patient information is set out in the customer’s agreement.'],
  ['Security', 'We use safeguards suited to the information we hold, including encryption in transit and access controls. No system is completely secure. If a breach affects your information, we will notify you or our customer as the law and our agreements require.'],
  ['Your choices', 'You can ask to see, correct or delete the personal information we hold about you, or withdraw your consent to our using it. Email us at the address below. We may need to confirm who you are, and we may have to keep some records by law.'],
  ['Changes to this policy', 'If we change this policy, we will update the date at the top. We will tell AppealDesk and QraftAI customers about important changes.'],
];

export default function Page() {
  return <Legal title="Privacy policy" updated="December 28, 2026" intro="SwiftScale Software (“we”, “us”, “our”) runs swiftscalesoftware.com and makes AppealDesk and QraftAI. This policy explains what information we collect, why, and what we do with it." parts={PARTS} />;
}
