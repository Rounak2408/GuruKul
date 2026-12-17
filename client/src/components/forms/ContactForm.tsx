import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { api, ApiError } from '../../services/api';
import { Button } from '../ui/Button';

export function ContactForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    website: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (form.name.trim().length < 2 || !form.email.includes('@') || form.message.trim().length < 10) {
      setError('Please complete your name, a valid email address, and a message of at least 10 characters.');
      return;
    }
    setSubmitting(true);
    try {
      await api.submitContactMessage(form);
      setSent(true);
      setForm({ name: '', email: '', phone: '', subject: '', message: '', website: '' });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Unable to send message right now.');
    } finally {
      setSubmitting(false);
    }
  }

  if (sent) {
    return (
      <div className="border border-[#B89A60]/45 bg-[#F7F5EF] p-8" role="status">
        <CheckCircle2 className="h-6 w-6 text-[#245C43]" aria-hidden="true" />
        <h3 className="mt-3 font-editorial text-2xl font-medium text-[#14243A]">
          Message Received
        </h3>
        <p className="mt-2 text-sm text-[#5C646E]">
          Thank you for writing to Gurukul Central School, Ghosi. Your message has been delivered to
          the school office.
        </p>
        <div className="mt-5">
          <Button variant="secondary" size="sm" onClick={() => setSent(false)}>
            Send Another Message
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-[#E5E1D8] bg-white p-6 sm:p-9 shadow-[0_14px_36px_-18px_rgba(20,36,58,0.1)]"
    >
      <p className="eyebrow">Direct Correspondence</p>
      <h3 className="mt-2 font-editorial text-3xl font-medium text-[#14243A]">
        Write to the School Office
      </h3>
      <div className="mt-4 mb-6 h-px w-14 bg-[#B89A60]" />

      {error && (
        <div className="mb-5 flex items-start gap-2.5 border border-[#9B2C2C]/35 bg-[#9B2C2C]/5 p-3.5 text-sm text-[#9B2C2C]" role="alert">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="hidden" aria-hidden="true">
        <input
          type="text"
          tabIndex={-1}
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#14243A]">
            Your Name <span className="text-[#9B2C2C]">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="mt-2 w-full border border-[#D7D2C6] bg-[#FAF9F5] px-4 py-3 text-sm focus:border-[#14243A] focus:bg-white"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#14243A]">
            Email Address <span className="text-[#9B2C2C]">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="mt-2 w-full border border-[#D7D2C6] bg-[#FAF9F5] px-4 py-3 text-sm focus:border-[#14243A] focus:bg-white"
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#14243A]">
            Phone Number (Optional)
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="mt-2 w-full border border-[#D7D2C6] bg-[#FAF9F5] px-4 py-3 text-sm focus:border-[#14243A] focus:bg-white"
          />
        </div>
        <div>
          <label htmlFor="contact-subject" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#14243A]">
            Subject <span className="text-[#9B2C2C]">*</span>
          </label>
          <input
            id="contact-subject"
            type="text"
            required
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            className="mt-2 w-full border border-[#D7D2C6] bg-[#FAF9F5] px-4 py-3 text-sm focus:border-[#14243A] focus:bg-white"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#14243A]">
            Message <span className="text-[#9B2C2C]">*</span>
          </label>
          <textarea
            id="contact-message"
            rows={4}
            required
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="mt-2 w-full border border-[#D7D2C6] bg-[#FAF9F5] px-4 py-3 text-sm focus:border-[#14243A] focus:bg-white"
          />
        </div>
      </div>

      <div className="mt-6">
        <Button type="submit" variant="primary" disabled={submitting}>
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
          {submitting ? 'Sending…' : 'Send Message'}
        </Button>
      </div>
    </form>
  );
}
