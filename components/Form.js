'use client';
import { useState } from 'react';
import { COMPANY, EMAILJS, ROLES } from '@/lib/site';

/* A field is [name, label, type, extra]. Type 'select' takes its options as extra; every field is required unless extra.optional. */
const NAME = ['name', 'Name', 'text', { autoComplete: 'name' }];
const EMAIL = ['email', 'Email', 'email', { autoComplete: 'email' }];
const PHONE = ['phone', 'Phone', 'tel', { autoComplete: 'tel' }];

const KINDS = {
  contact: {
    button: 'Send message',
    done: 'Thanks, your message has been sent.',
    template: EMAILJS.template,
    fields: [NAME, ['email', 'Work email', 'email', { autoComplete: 'email' }], ['company', 'Company (optional)', 'text', { autoComplete: 'organization', optional: true }], ['message', 'What do you need help with?', 'area']],
    params: (f) => ({ subject: `Website enquiry from ${f.name}`, to_name: 'SwiftScale Founders' }),
  },
  apply: {
    button: 'Send application',
    done: 'Thanks, your application has been sent.',
    template: EMAILJS.careers,
    fields: [['role', 'Role', 'select', ROLES.map((r) => r.title)], NAME, EMAIL, PHONE, ['link', 'Link to your CV, GitHub or portfolio', 'url', { placeholder: 'https://' }], ['message', 'A hard problem you solved', 'area']],
    params: (f) => ({ subject: `Application: ${f.role}, ${f.name}`, position: f.role, linkedin: f.link, to_name: 'SwiftScale Hiring Team' }),
  },
  student: {
    button: 'Send project details',
    done: 'Thanks, we have your project. We reply within 24 hours.',
    template: EMAILJS.careers,
    fields: [
      NAME, EMAIL, PHONE,
      ['college', 'College or university', 'text'],
      ['course', 'Course', 'select', ['Computer Science Engineering', 'Information Technology', 'Electronics and Communication', 'Electrical Engineering', 'BSc Computer Science', 'BSc Information Technology', 'MCA', 'MSc Computer Science', 'Other']],
      ['year', 'Year', 'select', ['Final year', '4th year', '3rd year', '2nd year', '1st year']],
      ['projectType', 'Kind of project', 'select', ['Web application', 'Mobile app', 'Desktop application', 'AI or machine learning', 'IoT', 'Blockchain', 'Data science', 'Game', 'E-commerce', 'Management system', 'Other']],
      ['technology', 'Technology', 'select', ['Not sure yet', 'React and Node.js', 'Python and Django', 'Java and Spring', 'PHP and Laravel', 'Flutter or React Native', 'Angular or Vue.js', 'Machine learning', 'Data analytics', 'Android or iOS', 'Blockchain', 'IoT and Arduino', 'Other']],
      ['timeline', 'Time you have', 'select', ['1 to 2 months', '2 to 3 months', '3 to 4 months', 'More than 4 months']],
      ['budget', 'Budget', 'select', ['₹20,000 to ₹25,000 (basic)', '₹30,000 to ₹35,000 (standard)', '₹45,000 to ₹50,000 (advanced)', 'More than ₹50,000 (custom)']],
      ['message', 'What should it do?', 'area'],
    ],
    params: (f) => ({ subject: `Student project: ${f.projectType}, ${f.name}`, project_type: f.projectType, to_name: 'SwiftScale Student Team' }),
  },
  affiliate: {
    button: 'Send application',
    done: 'Thanks, your application has been sent. We contact applicants within 48 hours.',
    template: EMAILJS.careers,
    fields: [
      NAME, EMAIL, PHONE,
      ['experience', 'What describes you best?', 'select', ['Student', 'Recent graduate', 'Freelancer', 'Remote worker', 'Business owner', 'Professional', 'Other']],
      ['link', 'Link to your CV or LinkedIn', 'url', { placeholder: 'https://' }],
      ['source', 'How did you hear about us?', 'select', ['Social media', 'Google search', 'A friend', 'This website', 'Other']],
      ['message', 'Tell us about yourself and who you know', 'area'],
    ],
    params: (f) => ({ subject: `Sales associate application: ${f.name}`, position: 'Part-time Sales Associate', linkedin: f.link, to_name: 'SwiftScale Hiring Team' }),
  },
};

function Field({ name, label, type, extra }) {
  if (type === 'select') return <label htmlFor={name}>{label}<select id={name} name={name}>{extra.map((o) => <option key={o}>{o}</option>)}</select></label>;
  const { optional, ...rest } = extra || {};
  const props = { id: name, name, required: !optional, ...rest };
  return <label htmlFor={name} className={type === 'area' ? 'full' : undefined}>{label}{type === 'area' ? <textarea rows="4" {...props} /> : <input type={type} {...props} />}</label>;
}

export default function Form({ kind }) {
  const [status, setStatus] = useState('idle');
  const k = KINDS[kind];
  const send = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = Object.fromEntries(new FormData(form));
    setStatus('sending');
    try {
      const { default: emailjs } = await import('@emailjs/browser');
      // The message carries every answer, so nothing is lost if the email template lacks a field.
      const message = k.fields.filter(([n]) => n !== 'message').map(([n, label]) => `${label}: ${f[n] || 'Not given'}`).join('\n') + `\n\n${f.message}`;
      await emailjs.send(EMAILJS.service, k.template, { ...f, from_name: f.name, from_email: f.email, reply_to: f.email, ...k.params(f), message }, { publicKey: EMAILJS.key });
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };
  return (
    <form onSubmit={send} className={k.fields.length > 6 ? 'two' : undefined}>
      {k.fields.map(([name, label, type, extra]) => <Field key={name} {...{ name, label, type, extra }} />)}
      <button className="btn" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : k.button}</button>
      <p role="status" className="full">
        {status === 'sent' && k.done}
        {status === 'error' && <>That did not send. Please email <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.</>}
      </p>
    </form>
  );
}
