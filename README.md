# SMEsCloud Website

This repository contains the SMEsCloud public website built with Next.js, TypeScript, and Tailwind CSS.

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Environment Variables

Create a `.env.local` file with the following values:

```text
PRICING_ENABLED=false
PAYMENTS_ENABLED=false
WISE_BUSINESS_PAYMENT_URL=
PAYMENT_SUPPORT_EMAIL=sales@smescloud.com
SMTP_HOST=
SMTP_PORT=
SMTP_SECURE=
SMTP_USER=
SMTP_PASS=
CONTACT_FROM_EMAIL=website@smescloud.com
CONTACT_TO_EMAIL=sales@smescloud.com
```

## Source Assets

The original source assets are preserved under `assets-source/`.

## Exact SVG Mapping

- Homepage Hero -> `public/illustrations/smescloud-integrations-diagram.svg`
- Homepage Problem -> `public/illustrations/smescloud-operational-layers.svg`
- Homepage Why SMEsCloud -> `public/illustrations/smescloud-why-choose.svg`
- Homepage How It Works -> `public/illustrations/smescloud-review-deploy-operate.svg`
- Managed Business Applications Hero -> `public/illustrations/smescloud-mba-hero-illustration.svg`
- Managed Business Applications Responsibility Model -> `public/illustrations/responsibility-model-three-column.svg`
- Managed Application Hosting Hero -> `public/illustrations/smescloud-mah-hero-illustration.svg`
- Managed Application Hosting Deployment Options -> `public/illustrations/smescloud-workload-flow.svg`
- Managed Application Hosting Controlled Workload Environments -> `public/illustrations/customer-isolation.svg`
- Managed Application Hosting Responsibility Model -> `public/illustrations/smescloud-responsibility-model.svg`
- Managed Kubernetes Namespace Hero -> `public/illustrations/kubernetes-namespace-governance.svg`

## Logo Trimming Script

A logo trimming script can be added later to remove transparent padding while keeping the artwork unchanged.

## Production Launch Checklist

- Review all legal pages and appendix content.
- Confirm SMTP settings and email delivery.
- Confirm Wise payment URL and manual approval process.
- Validate accessibility and mobile experience.
- Verify no internal or sensitive infrastructure details are exposed.

## Cloudflare Operations

Configure the following distributed rate limit at the Cloudflare edge for the enquiry endpoint. Do not replace it with a process-local application counter because the website runs with multiple replicas.

- Expression: `(http.request.uri.path eq "/api/enquiries" and http.request.method eq "POST")`
- Characteristic: IP
- Threshold: 5 requests per 10 seconds
- Action: Block for 10 seconds
