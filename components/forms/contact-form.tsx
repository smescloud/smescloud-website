'use client';

import { useState } from 'react';
import { Building2, ChevronDown, FileText, Globe2, LayoutGrid, LockKeyhole, Mail, Phone, Send, User } from 'lucide-react';
import { Button } from '../ui/button';
import { countryNames } from '../../data/countries';
import { getEnquiryMetadata, submitWebsiteEnquiry } from '../../lib/enquiry-client';
import { useTurnstile } from './turnstile-widget';

const solutions = ['Managed Business Applications', 'Managed Application Hosting', 'Managed Kubernetes Namespace', 'Not sure / need guidance'];
const contactMethods = ['Email', 'Phone'];
type FormData = { fullName: string; businessName: string; email: string; country: string; phone: string; solution: string; message: string; contactMethod: string; privacyConsent: boolean; honeypot: string };
const emptyForm: FormData = { fullName: '', businessName: '', email: '', country: '', phone: '', solution: '', message: '', contactMethod: '', privacyConsent: false, honeypot: '' };

function FieldIcon({ children }: { children: React.ReactNode }) {
  return <span aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 flex -translate-y-1/2 items-center text-slate-400">{children}</span>;
}

function FieldError({ message, id }: { message?: string; id: string }) {
  return message ? <p id={id} role="alert" className="mt-1 text-[11px] text-rose-600">{message}</p> : null;
}

function Label({ htmlFor, children, optional = false }: { htmlFor: string; children: React.ReactNode; optional?: boolean }) {
  return <label htmlFor={htmlFor} className="mb-1.5 block text-xs font-semibold text-slate-800">{children}{optional ? <span className="font-normal text-slate-400"> (optional)</span> : <span className="text-rose-500"> *</span>}</label>;
}

const inputClass = 'h-11 w-full rounded-lg border border-slate-200 bg-white px-3 pl-10 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100';
const selectClass = `${inputClass} min-w-0 appearance-none pr-9`;

export function ContactForm({ siteKey }: { siteKey: string }) {
  const security = useTurnstile(siteKey);
  const [formData, setFormData] = useState<FormData>(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState('');

  const update = (name: keyof FormData, value: string | boolean) => {
    setFormData((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
    if (status !== 'idle') setStatus('idle');
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;
    if (!security.token) {
      setStatus('error');
      setServerMessage('Please complete the security verification and try again.');
      return;
    }
    setStatus('sending');
    setErrors({});
    setServerMessage('');
    try {
      const payload = {
        formType: 'contact',
        fullName: formData.fullName,
        businessName: formData.businessName,
        email: formData.email,
        country: formData.country,
        phone: formData.phone,
        solution: formData.solution,
        message: formData.message,
        preferredContactMethod: formData.contactMethod,
        privacyConsent: formData.privacyConsent,
        honeypot: formData.honeypot,
        turnstileToken: security.token,
        ...getEnquiryMetadata()
      };
      const result = await submitWebsiteEnquiry(payload);
      if (!result.ok) {
        setStatus('error');
        const serverErrors: Record<string, string> = { ...(result.errors || {}) };
        if (serverErrors.preferredContactMethod && !serverErrors.contactMethod) {
          serverErrors.contactMethod = serverErrors.preferredContactMethod;
        }
        setErrors(serverErrors);
        setServerMessage(result.message || 'We couldn’t send your request. Please try again.');
        return;
      }
      setStatus('success');
      setServerMessage(result.reference ? `Thanks. Your request has been received. Reference: ${result.reference}` : 'Thanks. Your request has been received.');
      setFormData(emptyForm);
    } catch {
      setStatus('error');
      setServerMessage('We couldn’t send your request. Please try again.');
    } finally {
      security.reset();
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit} noValidate>
      {status === 'error' && <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700" role="alert">{serverMessage}</div>}
      {status === 'success' && <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-700" role="status">{serverMessage}</div>}

      <div className="grid gap-4 sm:grid-cols-2">
        <div><Label htmlFor="fullName">Full name</Label><div className="relative"><FieldIcon><User className="h-4 w-4" /></FieldIcon><input id="fullName" name="fullName" value={formData.fullName} onChange={(event) => update('fullName', event.target.value)} placeholder="John Doe" aria-invalid={Boolean(errors.fullName)} aria-describedby="fullName-error" className={inputClass} /></div><FieldError id="fullName-error" message={errors.fullName} /></div>
        <div><Label htmlFor="businessName">Business name</Label><div className="relative"><FieldIcon><Building2 className="h-4 w-4" /></FieldIcon><input id="businessName" name="businessName" value={formData.businessName} onChange={(event) => update('businessName', event.target.value)} placeholder="Your company name" aria-invalid={Boolean(errors.businessName)} aria-describedby="businessName-error" className={inputClass} /></div><FieldError id="businessName-error" message={errors.businessName} /></div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><Label htmlFor="email">Work email</Label><div className="relative"><FieldIcon><Mail className="h-4 w-4" /></FieldIcon><input id="email" type="email" name="email" value={formData.email} onChange={(event) => update('email', event.target.value)} placeholder="you@company.com" aria-invalid={Boolean(errors.email)} aria-describedby="email-error" className={inputClass} /></div><FieldError id="email-error" message={errors.email} /></div>
        <div><Label htmlFor="country">Country</Label><div className="relative"><FieldIcon><Globe2 className="h-4 w-4" /></FieldIcon><select id="country" name="country" value={formData.country} onChange={(event) => update('country', event.target.value)} aria-invalid={Boolean(errors.country)} aria-describedby="country-error" className={`${selectClass} ${formData.country ? '' : 'text-slate-400'}`}><option value="">Select your country</option>{countryNames.map((country) => <option key={country} value={country}>{country}</option>)}</select><ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /></div><FieldError id="country-error" message={errors.country} /></div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><Label htmlFor="phone" optional>Phone</Label><div className="relative"><FieldIcon><Phone className="h-4 w-4" /></FieldIcon><input id="phone" type="tel" name="phone" value={formData.phone} onChange={(event) => update('phone', event.target.value)} placeholder="+1 234 567 890" className={inputClass} /></div></div>
        <div><Label htmlFor="solution">Solution of interest</Label><div className="relative"><FieldIcon><LayoutGrid className="h-4 w-4" /></FieldIcon><select id="solution" name="solution" value={formData.solution} onChange={(event) => update('solution', event.target.value)} aria-invalid={Boolean(errors.solution)} aria-describedby="solution-error" className={`${selectClass} ${formData.solution ? '' : 'text-slate-400'}`}><option value="">Select a solution</option>{solutions.map((solution) => <option key={solution}>{solution}</option>)}</select><ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /></div><FieldError id="solution-error" message={errors.solution} /></div>
      </div>
      <div><Label htmlFor="message">Message</Label><div className="relative"><FieldIcon><FileText className="h-4 w-4" /></FieldIcon><textarea id="message" name="message" rows={5} maxLength={1000} value={formData.message} onChange={(event) => update('message', event.target.value)} placeholder="Tell us about your requirements, use case or any questions (e.g. number of users, application you want to deploy, timelines, etc.)" aria-invalid={Boolean(errors.message)} aria-describedby="message-error" className="min-h-28 w-full resize-y rounded-lg border border-slate-200 bg-white px-3 py-3 pl-10 text-sm leading-5 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100" /></div><div className="flex justify-between"><FieldError id="message-error" message={errors.message} /><span className="text-[10px] text-slate-400">{formData.message.length} / 1000</span></div></div>
      <div><Label htmlFor="contactMethod">Preferred contact method</Label><div className="relative"><FieldIcon><Mail className="h-4 w-4" /></FieldIcon><select id="contactMethod" name="contactMethod" value={formData.contactMethod} onChange={(event) => update('contactMethod', event.target.value)} aria-invalid={Boolean(errors.contactMethod)} aria-describedby="contactMethod-error" className={`${selectClass} ${formData.contactMethod ? '' : 'text-slate-400'}`}><option value="">Select a contact method</option>{contactMethods.map((method) => <option key={method}>{method}</option>)}</select><ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /></div><FieldError id="contactMethod-error" message={errors.contactMethod} /></div>
      <div><label className="flex items-start gap-2 text-xs leading-5 text-slate-600"><input type="checkbox" name="privacyConsent" checked={formData.privacyConsent} onChange={(event) => update('privacyConsent', event.target.checked)} aria-invalid={Boolean(errors.privacyConsent)} className="mt-0.5 h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500" /> <span>I agree to the <a href="/legal/privacy" className="font-semibold text-brand-600 hover:text-brand-700">privacy policy</a>.</span></label><FieldError id="privacy-error" message={errors.privacyConsent} /></div>
      <input type="text" name="honeypot" value={formData.honeypot} onChange={(event) => update('honeypot', event.target.value)} className="sr-only" autoComplete="off" tabIndex={-1} />
      {security.widget}
      <Button className="w-full rounded-full py-3.5" type="submit" disabled={status === 'sending' || !security.token}><Send className="mr-2 h-4 w-4" />{status === 'sending' ? 'Sending...' : 'Submit request'}</Button>
      <p className="flex items-center justify-center gap-1.5 text-center text-[10px] text-slate-400"><LockKeyhole className="h-3 w-3" />Your information is used to review and respond to your request in accordance with our Privacy Policy.</p>
    </form>
  );
}
