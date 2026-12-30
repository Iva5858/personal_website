'use client';

import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || '';

    if (!accessKey) {
      setSubmitStatus({
        type: 'error',
        message: 'Form configuration error. Please contact me directly via email.',
      });
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          from_name: 'Personal Website Contact Form',
        }),
      });

      const result = await response.json();
      if (result.success) {
        setSubmitStatus({ type: 'success', message: 'Thank you! I will get back to you soon.' });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setSubmitStatus({ type: 'error', message: result.message || 'Something went wrong. Please try again.' });
      }
    } catch {
      setSubmitStatus({ type: 'error', message: 'Failed to send. Please try again or reach out via email.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const input =
    'w-full rounded-none border-b border-slate-400 bg-transparent py-2.5 text-base outline-none transition-colors focus:border-foreground focus:shadow-[0_1px_0_0_var(--foreground)] disabled:opacity-50 dark:border-slate-500';

  const fields = [
    { id: 'name', label: 'Your name', type: 'text' },
    { id: 'email', label: 'Your email', type: 'email' },
    { id: 'subject', label: 'Subject', type: 'text' },
  ] as const;

  return (
    <div className="page pb-24">
      <h1 className="title pb-12 pt-12 sm:pt-20">Say hello</h1>

      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="max-w-md text-lg leading-normal text-slate-600 dark:text-slate-300">Ask me about a project, tell me about an internship, or just say hi. It all comes straight to me, and I usually answer within 24 hours.</p>
          <ul className="links mt-8 space-y-3 text-lg">
            <li><a href="mailto:isaacvelezaguirre@gmail.com">isaacvelezaguirre@gmail.com</a></li>
            <li><a href="mailto:iv2303@columbia.edu">iv2303@columbia.edu</a></li>
            <li><a href="https://linkedin.com/in/isaac-velez" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href="https://github.com/Iva5858" target="_blank" rel="noopener noreferrer">GitHub</a></li>
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8 lg:col-span-6">
          <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
          {fields.map(({ id, label, type }) => (
            <div key={id}>
              <label htmlFor={id} className="block text-sm text-slate-500 dark:text-slate-400">{label}</label>
              <input type={type} id={id} name={id} value={formData[id]} onChange={handleChange} required disabled={isSubmitting}
                autoComplete={id === 'subject' ? 'off' : id} className={input} />
            </div>
          ))}
          <div>
            <label htmlFor="message" className="block text-sm text-slate-500 dark:text-slate-400">Message</label>
            <textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows={4} disabled={isSubmitting} className={`${input} resize-y`} />
          </div>
          <button type="submit" disabled={isSubmitting}
            className="cursor-pointer rounded-full bg-foreground px-7 py-3 font-medium text-background transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-50">
            {isSubmitting ? 'Sending…' : 'Send'}
          </button>
          <p role="status" className={`${submitStatus.type === 'error' ? 'text-red-700 dark:text-red-400' : 'text-emerald-700 dark:text-emerald-400'}`}>
            {submitStatus.message}
          </p>
        </form>
      </div>
    </div>
  );
}
