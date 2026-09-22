import nodemailer from 'nodemailer';
import type { WebsiteEnquiry } from './dolibarr/enquiries';

const {
  SMTP_HOST,
  SMTP_PORT,
  SMTP_SECURE,
  SMTP_USER,
  SMTP_PASS,
  CONTACT_FROM_EMAIL,
  CONTACT_TO_EMAIL
} = process.env;

/**
 * Notification-only email. Dolibarr is the system of record — callers should
 * treat SMTP failures as non-fatal once the enquiry is stored.
 */
export async function sendContactEmail(data: WebsiteEnquiry, reference?: string) {
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS || !CONTACT_FROM_EMAIL || !CONTACT_TO_EMAIL) {
    throw new Error('SMTP is not configured. Please set email environment variables.');
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: SMTP_SECURE === 'true',
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS
    }
  });

  const text = `Website enquiry from ${data.fullName} <${data.email}>\n\nReference: ${reference || data.submissionId}\nForm: ${data.formType}\nBusiness: ${data.businessName}\nCountry: ${data.country || '-'}\nPhone: ${data.phone || '-'}\nSolution: ${data.solution || '-'}\nPreferred contact method: ${data.preferredContactMethod || '-'}\n\nMessage:\n${data.message || '-'}`;

  return transporter.sendMail({
    from: CONTACT_FROM_EMAIL,
    to: CONTACT_TO_EMAIL,
    replyTo: data.email,
    subject: `SMEsCloud enquiry from ${data.fullName}${reference ? ` [${reference}]` : ''}`,
    text
  });
}
