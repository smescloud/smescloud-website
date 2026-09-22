export type ContactFormData = {
  fullName: string;
  businessName: string;
  email: string;
  country: string;
  phone?: string;
  solution: string;
  message: string;
  contactMethod: string;
  privacyConsent: boolean;
  honeypot?: string;
};

export function validateContactForm(data: ContactFormData) {
  const errors: Partial<Record<keyof ContactFormData, string>> = {};

  if (!data.fullName.trim()) errors.fullName = 'Please enter your full name.';
  if (!data.businessName.trim()) errors.businessName = 'Please enter your business name.';
  if (!data.email.trim()) errors.email = 'Please enter your work email.';
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!data.country.trim()) errors.country = 'Please select your country.';
  if (!data.solution.trim()) errors.solution = 'Please select the solution you are interested in.';
  if (!data.message.trim()) errors.message = 'Please tell us how we can help.';
  if (!data.contactMethod.trim()) errors.contactMethod = 'Please select your preferred contact method.';
  if (!data.privacyConsent) errors.privacyConsent = 'You must agree to the privacy policy.';
  if (data.honeypot && data.honeypot.trim()) errors.honeypot = 'Spam detected.';

  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
}
