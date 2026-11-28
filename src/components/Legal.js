import React from 'react';
import { Link } from 'react-router-dom';
import Navbar, { TopBar } from './Navbar';
import Footer from './Footer';
import WhatsAppWidget from './WhatsAppWidget';
import { COMPANY } from '../data/swiftscaleData';

const LAST_UPDATED = 'May 15, 2026';

const LegalLayout = ({ title, children }) => (
  <div className="min-h-screen bg-[#E8E3FD] text-slate-950">
    <TopBar />
    <Navbar />
    <section className="px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
      <div className="max-w-3xl mx-auto bg-white/95 rounded-[36px] p-8 sm:p-12 border border-white shadow-clay">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand-sunset">
          Legal &amp; Governance
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 mt-2 mb-2">
          {title}
        </h1>
        <p className="text-slate-500 font-mono text-xs mb-8 pb-6 border-b border-slate-100">
          Last updated: {LAST_UPDATED}
        </p>
        <div className="space-y-5 text-sm sm:text-base text-slate-700 leading-relaxed">{children}</div>
        <div className="mt-10 pt-6 border-t border-slate-100">
          <Link to="/" className="font-mono text-xs font-bold text-brand-blue hover:text-brand-sunset transition-colors">
            ← Back to SwiftScale Home
          </Link>
        </div>
      </div>
    </section>
    <Footer />
    <WhatsAppWidget />
  </div>
);

const SectionH = ({ children }) => (
  <h2 className="text-xl font-extrabold text-slate-950 pt-3">{children}</h2>
);

export const PrivacyPolicy = () => (
  <LegalLayout title="Privacy Policy">
    <p>
      SwiftScale Software (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) operates QraftAI and the swiftscalesoftware.com website. This Privacy Policy explains what data we collect and how we use it.
    </p>
    <SectionH>Information We Collect</SectionH>
    <p>
      When you sign up for QraftAI or contact us, we collect your name, email address, and any information you choose to share (such as company name or project details). When you connect QraftAI to your application, we process the data needed to generate and execute test cases on your behalf.
    </p>
    <SectionH>How We Use Your Information</SectionH>
    <p>
      We use your information to deliver and improve QraftAI, respond to your requests, send service-related communications, and meet legal obligations. We do not sell your personal information.
    </p>
    <SectionH>Data Sharing</SectionH>
    <p>
      We share information only with service providers who help us operate QraftAI (such as cloud hosting and email delivery), and only as required to deliver the service. We may disclose information if required by law.
    </p>
    <SectionH>Data Security</SectionH>
    <p>
      We use industry-standard security practices to protect your data, including encryption in transit and access controls. No system is 100% secure, but we work continuously to safeguard your information.
    </p>
    <SectionH>Your Rights</SectionH>
    <p>
      You can request access to, correction of, or deletion of your personal data at any time by emailing us at{' '}
      <a className="text-brand-blue font-semibold hover:underline" href={`mailto:${COMPANY.email}`}>
        {COMPANY.email}
      </a>.
    </p>
  </LegalLayout>
);

export const TermsOfService = () => (
  <LegalLayout title="Terms of Service">
    <p>
      These Terms of Service (&ldquo;Terms&rdquo;) govern your use of QraftAI and the swiftscalesoftware.com website operated by SwiftScale Software. By using our services, you agree to these Terms.
    </p>
    <SectionH>Use of Service</SectionH>
    <p>
      You may use QraftAI only for lawful purposes and in accordance with these Terms. You are responsible for maintaining the confidentiality of your account credentials and for all activity on your account.
    </p>
    <SectionH>Subscription &amp; Payment</SectionH>
    <p>
      Paid plans are billed in advance on a recurring basis. You may cancel at any time; cancellations take effect at the end of the current billing period. Free tier usage is subject to the limits described on our pricing page.
    </p>
    <SectionH>Your Content</SectionH>
    <p>
      You retain all rights to the application data, test cases, and other content you provide to QraftAI. You grant us a limited license to use that content solely to operate and improve the service for you.
    </p>
    <SectionH>Limitation of Liability</SectionH>
    <p>
      QraftAI is provided &ldquo;as is&rdquo;. To the maximum extent permitted by law, SwiftScale Software is not liable for any indirect, incidental, or consequential damages arising from your use of the service.
    </p>
    <SectionH>Contact</SectionH>
    <p>
      Questions about these Terms? Email{' '}
      <a className="text-brand-blue font-semibold hover:underline" href={`mailto:${COMPANY.email}`}>
        {COMPANY.email}
      </a>.
    </p>
  </LegalLayout>
);

export const CookiePolicy = () => (
  <LegalLayout title="Cookie Policy">
    <p>
      This Cookie Policy explains how SwiftScale Software uses cookies and similar technologies on swiftscalesoftware.com.
    </p>
    <SectionH>What Are Cookies</SectionH>
    <p>
      Cookies are small text files stored on your device that help websites remember information about your visit. They make websites work, improve performance, and provide analytics.
    </p>
    <SectionH>Cookies We Use</SectionH>
    <p>
      We use a small number of cookies, including essential cookies that keep the site functional and analytics cookies (Google Analytics) that help us understand how visitors use our site. We do not use cookies for advertising.
    </p>
    <SectionH>Contact</SectionH>
    <p>
      Questions about cookies? Email{' '}
      <a className="text-brand-blue font-semibold hover:underline" href={`mailto:${COMPANY.email}`}>
        {COMPANY.email}
      </a>.
    </p>
  </LegalLayout>
);

export const NotFound = () => (
  <div className="min-h-screen bg-[#E8E3FD] text-slate-950 flex flex-col">
    <TopBar />
    <Navbar />
    <section className="flex-1 flex items-center justify-center px-4 py-20">
      <div className="max-w-lg w-full text-center bg-white/95 rounded-[40px] p-10 border border-white shadow-clay space-y-5">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand-sunset">
          Route Not Found
        </span>
        <h1 className="text-7xl font-black bg-gradient-to-r from-brand-sunset to-brand-blue bg-clip-text text-transparent">
          404
        </h1>
        <h2 className="text-2xl font-extrabold text-slate-950">Page not found</h2>
        <p className="text-sm text-slate-600">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand-sunset text-white text-sm font-bold shadow-tactile-sunset hover:brightness-105 transition-all"
        >
          Back to Home →
        </Link>
      </div>
    </section>
    <Footer />
  </div>
);
