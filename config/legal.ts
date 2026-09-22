/**
 * Central legal/privacy contact configuration.
 *
 * No secrets here. Do NOT add registered company numbers, addresses,
 * governing-law statements or entity names until the business owner /
 * legal reviewer has confirmed them — see the TODO in app/legal/terms.
 */

import { siteConfig } from './site';

export const legalConfig = {
  serviceName: siteConfig.name,
  supportEmail: 'support@smescloud.com',
  /** Used for privacy/data-rights requests. Change in one place if a dedicated privacy@ address is introduced. */
  privacyContactEmail: 'support@smescloud.com',
  legalContactEmail: siteConfig.legalEmail ?? 'support@smescloud.com',
  /** Shown as "Last updated" on the legal pages rewritten on this date. */
  effectiveDate: '21 September 2026',
  businessUseOnly: true,
  /** SMEsCloud does not sell personal information. */
  sellsPersonalInformation: false,
  /** SMEsCloud does not use personal information for cross-context behavioral advertising. */
  usesTargetedAdvertising: false
} as const;
