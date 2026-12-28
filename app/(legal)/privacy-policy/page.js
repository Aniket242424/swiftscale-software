import Legal from '@/components/Legal';
export const metadata = { title: 'Privacy policy', alternates: { canonical: '/privacy-policy' } };
export default function Page() {
  return <Legal title="Privacy policy" intro="SwiftScale Software (“we”, “us”, “our”) operates QraftAI and the swiftscalesoftware.com website. This Privacy Policy explains what data we collect and how we use it." parts={[
    ['Information we collect', 'When you sign up for QraftAI or contact us, we collect your name, email address, and any information you choose to share (such as company name or project details). When you connect QraftAI to your application, we process the data needed to generate and execute test cases on your behalf.'],
    ['How we use your information', 'We use your information to deliver and improve QraftAI, respond to your requests, send service-related communications, and meet legal obligations. We do not sell your personal information.'],
    ['Data sharing', 'We share information only with service providers who help us operate QraftAI (such as cloud hosting and email delivery), and only as required to deliver the service. We may disclose information if required by law.'],
    ['Data security', 'We use industry-standard security practices to protect your data, including encryption in transit and access controls. No system is 100% secure, but we work continuously to safeguard your information.'],
    ['Your rights', 'You can request access to, correction of, or deletion of your personal data at any time by emailing us at the address below.'],
  ]} />;
}
