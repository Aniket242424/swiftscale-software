import Legal from '@/components/Legal';
export const metadata = { title: 'Cookie policy', alternates: { canonical: '/cookie-policy' } };
export default function Page() {
  return <Legal title="Cookie policy" updated="May 15, 2026" intro="This Cookie Policy explains how SwiftScale Software uses cookies and similar technologies on swiftscalesoftware.com." parts={[
    ['What are cookies', 'Cookies are small text files stored on your device that help websites remember information about your visit. They make websites work, improve performance, and provide analytics.'],
    ['Cookies we use', 'We use a small number of cookies, including essential cookies that keep the site functional and analytics cookies (Google Analytics) that help us understand how visitors use our site. We do not use cookies for advertising.'],
  ]} />;
}
