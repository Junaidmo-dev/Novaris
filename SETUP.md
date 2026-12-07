# Novaris website setup

## Contact inquiry delivery

The contact form validates data in the browser and on the server. It sends email through Resend only when all three server environment variables are configured:

- `RESEND_API_KEY`
- `CONTACT_TO_EMAIL`
- `CONTACT_FROM_EMAIL` (a sender verified in the Resend account)

Copy `.env.example` to `.env.local` and provide values in the local environment or deployment settings. Keep the API key server-side; never expose it as a `NEXT_PUBLIC_` variable. Without these values, the form reports that delivery is unavailable and provides the direct Novaris email address instead of claiming success.

The included rate limiter is per server instance. For multi-instance production deployments, configure a shared rate-limit store or edge protection before relying on it as a global abuse control.

## Company verification

`lib/company-config.ts` is the internal source for procurement fields and capability status. Null procurement details are intentionally not rendered publicly. Confirm values and approval before adding them to public content. No capability statement PDF is included; the capability page therefore provides a print-friendly overview and request path.
