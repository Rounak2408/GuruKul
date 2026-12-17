import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { SCHOOL_IDENTITY } from '../../data/schoolIdentity';
import { api, ApiError } from '../../services/api';
import { Button } from '../ui/Button';

interface FormState {
  parentName: string;
  contactNumber: string;
  email: string;
  studentName: string;
  applyingClass: string;
  message: string;
  website: string; // Honeypot
}

const INITIAL_STATE: FormState = {
  parentName: '',
  contactNumber: '',
  email: '',
  studentName: '',
  applyingClass: '',
  message: '',
  website: '',
};

const PHONE_REGEX = /^(\+91[\s-]?)?[6-9]\d{9}$/;

export function AdmissionEnquiryForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<{
    referenceCode: string;
    studentName: string;
    applyingClass: string;
  } | null>(null);

  function validateClient(): boolean {
    const errors: Partial<Record<keyof FormState, string>> = {};
    if (form.parentName.trim().length < 2) errors.parentName = 'Please enter parent or guardian full name.';
    if (!PHONE_REGEX.test(form.contactNumber.trim())) {
      errors.contactNumber = 'Enter a valid 10-digit Indian mobile number (e.g., 98XXXXXXXX).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (form.studentName.trim().length < 2) errors.studentName = 'Please enter the prospective student name.';
    if (!form.applyingClass) errors.applyingClass = 'Please select the applying class.';
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError('');
    if (!validateClient()) return;

    setSubmitting(true);
    try {
      const res = await api.submitAdmissionEnquiry(form);
      setSubmittedRef({
        referenceCode: res.enquiry.referenceCode,
        studentName: res.enquiry.studentName,
        applyingClass: res.enquiry.applyingClass,
      });
      setForm(INITIAL_STATE);
      setFieldErrors({});
    } catch (err) {
      if (err instanceof ApiError) {
        setServerError(err.message);
        if (err.details?.length) {
          const nextErrors: Partial<Record<keyof FormState, string>> = {};
          err.details.forEach((d) => {
            nextErrors[d.field as keyof FormState] = d.message;
          });
          setFieldErrors(nextErrors);
        }
      } else {
        setServerError('Unable to submit enquiry right now. Please try again or visit the school office.');
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedRef) {
    return (
      <div className="border border-[#B89A60]/45 bg-[#F7F5EF] p-8 sm:p-10" role="status" aria-live="polite">
        <div className="flex items-start gap-4">
          <CheckCircle2 className="h-7 w-7 shrink-0 text-[#245C43]" aria-hidden="true" />
          <div>
            <p className="eyebrow">Enquiry Recorded</p>
            <h3 className="mt-2 font-editorial text-3xl font-medium text-[#14243A]">
              Thank You for Your Admission Enquiry
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#5C646E]">
              Your enquiry for <strong className="text-[#14243A]">{submittedRef.studentName}</strong>{' '}
              ({submittedRef.applyingClass}) has been securely logged with the Gurukul Central School
              admissions desk. Please retain your reference code for campus visits or follow-up.
            </p>
            <div className="mt-5 inline-block border border-[#14243A]/20 bg-white px-5 py-3">
              <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#737B84]">
                Enquiry Reference Code
              </span>
              <span className="mt-1 block font-mono text-lg font-semibold text-[#14243A]">
                {submittedRef.referenceCode}
              </span>
            </div>
            <div className="mt-6">
              <Button variant="secondary" size="sm" onClick={() => setSubmittedRef(null)}>
                Submit Another Enquiry
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-[#E5E1D8] bg-white p-6 sm:p-10 shadow-[0_14px_36px_-18px_rgba(20,36,58,0.12)]"
    >
      <div className="mb-8 border-b border-[#E5E1D8] pb-5">
        <p className="eyebrow">Admissions Desk</p>
        <h3 className="mt-2 font-editorial text-3xl font-medium text-[#14243A]">
          Admission Enquiry Form
        </h3>
        <p className="mt-2 text-sm text-[#5C646E]">
          We collect only the essential contact information needed to respond to your admission enquiry.
          Please do not include sensitive identity numbers.
        </p>
      </div>

      {serverError && (
        <div
          className="mb-6 flex items-start gap-3 border border-[#9B2C2C]/35 bg-[#9B2C2C]/5 p-4 text-sm text-[#9B2C2C]"
          role="alert"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="enquiry-website">Website</label>
        <input
          id="enquiry-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="parentName" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#14243A]">
            Parent / Guardian Name <span className="text-[#9B2C2C]">*</span>
          </label>
          <input
            id="parentName"
            name="parentName"
            type="text"
            required
            value={form.parentName}
            onChange={(e) => setForm({ ...form, parentName: e.target.value })}
            aria-invalid={Boolean(fieldErrors.parentName)}
            className="mt-2 w-full border border-[#D7D2C6] bg-[#FAF9F5] px-4 py-3 text-sm text-[#252B32] focus:border-[#14243A] focus:bg-white"
            placeholder="Full name of parent or guardian"
          />
          {fieldErrors.parentName && (
            <p className="mt-1.5 text-xs text-[#9B2C2C]">{fieldErrors.parentName}</p>
          )}
        </div>

        <div>
          <label htmlFor="contactNumber" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#14243A]">
            Contact Number <span className="text-[#9B2C2C]">*</span>
          </label>
          <input
            id="contactNumber"
            name="contactNumber"
            type="tel"
            required
            value={form.contactNumber}
            onChange={(e) => setForm({ ...form, contactNumber: e.target.value })}
            aria-invalid={Boolean(fieldErrors.contactNumber)}
            className="mt-2 w-full border border-[#D7D2C6] bg-[#FAF9F5] px-4 py-3 text-sm text-[#252B32] focus:border-[#14243A] focus:bg-white"
            placeholder="10-digit mobile number"
          />
          {fieldErrors.contactNumber && (
            <p className="mt-1.5 text-xs text-[#9B2C2C]">{fieldErrors.contactNumber}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#14243A]">
            Email Address <span className="text-[#9B2C2C]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            aria-invalid={Boolean(fieldErrors.email)}
            className="mt-2 w-full border border-[#D7D2C6] bg-[#FAF9F5] px-4 py-3 text-sm text-[#252B32] focus:border-[#14243A] focus:bg-white"
            placeholder="name@example.com"
          />
          {fieldErrors.email && <p className="mt-1.5 text-xs text-[#9B2C2C]">{fieldErrors.email}</p>}
        </div>

        <div>
          <label htmlFor="studentName" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#14243A]">
            Student Name <span className="text-[#9B2C2C]">*</span>
          </label>
          <input
            id="studentName"
            name="studentName"
            type="text"
            required
            value={form.studentName}
            onChange={(e) => setForm({ ...form, studentName: e.target.value })}
            aria-invalid={Boolean(fieldErrors.studentName)}
            className="mt-2 w-full border border-[#D7D2C6] bg-[#FAF9F5] px-4 py-3 text-sm text-[#252B32] focus:border-[#14243A] focus:bg-white"
            placeholder="Full name of prospective student"
          />
          {fieldErrors.studentName && (
            <p className="mt-1.5 text-xs text-[#9B2C2C]">{fieldErrors.studentName}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="applyingClass" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#14243A]">
            Applying Class <span className="text-[#9B2C2C]">*</span>
          </label>
          <select
            id="applyingClass"
            name="applyingClass"
            required
            value={form.applyingClass}
            onChange={(e) => setForm({ ...form, applyingClass: e.target.value })}
            aria-invalid={Boolean(fieldErrors.applyingClass)}
            className="mt-2 w-full border border-[#D7D2C6] bg-[#FAF9F5] px-4 py-3 text-sm text-[#252B32] focus:border-[#14243A] focus:bg-white"
          >
            <option value="">Select applying class…</option>
            {SCHOOL_IDENTITY.applyingClasses.map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>
          {fieldErrors.applyingClass && (
            <p className="mt-1.5 text-xs text-[#9B2C2C]">{fieldErrors.applyingClass}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#14243A]">
            Message / Questions (Optional)
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="mt-2 w-full border border-[#D7D2C6] bg-[#FAF9F5] px-4 py-3 text-sm text-[#252B32] focus:border-[#14243A] focus:bg-white"
            placeholder="Share preferred campus visit timing or specific questions for the admissions office…"
          />
        </div>
      </div>

      <div className="mt-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-[#E5E1D8] pt-6">
        <p className="text-xs text-[#737B84]">
          By submitting, you consent to Gurukul Central School contacting you regarding this admission enquiry.
        </p>
        <Button type="submit" variant="primary" size="lg" disabled={submitting}>
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
          {submitting ? 'Submitting…' : 'Submit Enquiry'}
        </Button>
      </div>
    </form>
  );
}
