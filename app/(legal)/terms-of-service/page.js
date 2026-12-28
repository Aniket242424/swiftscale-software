import Legal from '@/components/Legal';
export const metadata = { title: 'Terms of service', alternates: { canonical: '/terms-of-service' } };

const PARTS = [
  ['Which terms apply', 'If you have a signed agreement with us, such as an AppealDesk customer agreement, a business associate agreement (BAA) or a project contract, that agreement applies where it differs from these Terms. For patient information, the BAA comes first.'],
  ['Using our services', 'Use our services only for lawful purposes. Keep your sign-in details private and do not share accounts. You are responsible for what happens under your account. Do not try to break, overload or get around the security of our services, or access data that is not yours.'],
  ['AppealDesk: what it does', 'AppealDesk helps medical billing teams organise denied claims, draft appeal letters with sources, review them and track the results. It drafts and checks. It does not submit appeals or contact insurers for you.'],
  ['AppealDesk: your responsibilities', { list: [
    'Review every letter before it is used. AI can make mistakes, even when a sentence shows a source.',
    'Check that amounts, dates, codes and medical facts are correct.',
    'Submit appeals yourself, on time. Deadlines shown in AppealDesk are an aid. The insurer’s own rules decide.',
    'Make sure you have the right and any permission needed to upload the information you use.',
    'Give access only to people who need it, and remove it when they leave.',
  ] }],
  ['AppealDesk: patient information', 'Do not upload real patient information until a BAA is signed between us and we have confirmed in writing that your account is ready for it. Until then, use sample data only. Our privacy policy explains how AppealDesk handles patient information.'],
  ['AppealDesk: no promise of results', 'Insurers decide appeals, not us. We do not promise that an appeal will succeed, that money will be recovered, or how long a decision will take. AppealDesk does not give legal, medical or coding advice.'],
  ['AppealDesk: pilots', 'A founding pilot is free for 30 days and covers one client practice, on the terms we agree with you before it starts. A pilot does not turn into a paid plan unless you agree to one.'],
  ['QraftAI: subscription and payment', 'Paid QraftAI plans are billed in advance on a recurring basis. You may cancel at any time, and cancellation takes effect at the end of the current billing period. Free use is subject to the limits we publish for QraftAI.'],
  ['Your content', 'You keep all rights to what you provide, including claim files, documents, letters, application data and test cases. You allow us to use it only to provide, secure and support the service for you. For AppealDesk, our use of patient information is limited by the BAA.'],
  ['Our content', 'We keep all rights to our software, designs and brands. These Terms let you use our services. They do not transfer ownership of them to you.'],
  ['Changes and ending access', 'We may improve or change our services. You can stop using them at any time. We may suspend an account that puts other people, their data or the service at risk, or that breaks these Terms. When an AppealDesk customer leaves, they have 30 days to export their data before we delete it, as our privacy policy describes.'],
  ['Limitation of liability', 'Our services are provided “as is”. To the maximum extent permitted by law, SwiftScale Software is not liable for any indirect, incidental or consequential damages arising from your use of them, including missed deadlines, denied appeals or lost revenue. Nothing in these Terms limits liability that the law does not allow us to limit.'],
  ['Changes to these Terms', 'If we change these Terms, we will update the date at the top. We will tell AppealDesk and QraftAI customers about important changes before they take effect.'],
];

export default function Page() {
  return <Legal title="Terms of service" updated="December 28, 2026" intro="These Terms of Service (“Terms”) cover your use of swiftscalesoftware.com, AppealDesk and QraftAI, all operated by SwiftScale Software. By using them, you agree to these Terms." parts={PARTS} />;
}
