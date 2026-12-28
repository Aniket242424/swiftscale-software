import Legal from '@/components/Legal';
export const metadata = { title: 'Terms of service', alternates: { canonical: '/terms-of-service' } };
export default function Page() {
  return <Legal title="Terms of service" intro="These Terms of Service (“Terms”) govern your use of QraftAI and the swiftscalesoftware.com website operated by SwiftScale Software. By using our services, you agree to these Terms." parts={[
    ['Use of service', 'You may use QraftAI only for lawful purposes and in accordance with these Terms. You are responsible for maintaining the confidentiality of your account credentials and for all activity on your account.'],
    ['Subscription and payment', 'Paid plans are billed in advance on a recurring basis. You may cancel at any time; cancellations take effect at the end of the current billing period. Free tier usage is subject to the limits described on our pricing page.'],
    ['Your content', 'You retain all rights to the application data, test cases, and other content you provide to QraftAI. You grant us a limited license to use that content solely to operate and improve the service for you.'],
    ['Limitation of liability', 'QraftAI is provided “as is”. To the maximum extent permitted by law, SwiftScale Software is not liable for any indirect, incidental, or consequential damages arising from your use of the service.'],
  ]} />;
}
