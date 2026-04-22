# EventSplit — Stripe Connect + SendGrid POC

Minimal proof-of-concept for an event booking platform with **Stripe Connect payment splitting** (85/15) and **SendGrid email notifications**.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Copy and fill in environment variables
cp .env.example .env
# Edit .env with your Stripe test keys and SendGrid API key

# 3. Start the server
npm start
# Or with auto-reload:
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Setup Requirements

### Stripe (free test mode)
1. Create a Stripe account at [stripe.com](https://stripe.com).
2. Enable **Connect** in the Dashboard → Connect → Get started.
3. Copy your **test** API keys from Dashboard → Developers → API Keys.
4. Install the [Stripe CLI](https://stripe.com/docs/stripe-cli) for local webhook testing:
   ```bash
   stripe listen --forward-to localhost:3000/webhooks/stripe
   ```
   Copy the webhook signing secret (`whsec_...`) into your `.env`.

### SendGrid (free tier — 100 emails/day)
1. Create a SendGrid account at [sendgrid.com](https://sendgrid.com).
2. Go to Settings → API Keys → Create API Key (with Mail Send permission).
3. Set up **Sender Authentication** (single sender verification is fastest).
4. Add the API key and verified sender email to `.env`.

## Demo Flow

1. **Onboard a provider** → `/connect` → complete Stripe's test onboarding.
2. **Book an event** → enter email, click "Book Now" → Stripe Checkout.
3. **Pay with test card** → `4242 4242 4242 4242`, any future date, any CVC.
4. **See confirmation** → success page + email receipt via SendGrid.
5. **Check Stripe Dashboard** → Payments → see the 85/15 split.

## Deploy to Render

1. Push this repo to GitHub.
2. On [render.com](https://render.com): New → Web Service → connect the repo.
3. Build command: `npm install`
4. Start command: `npm start`
5. Add all `.env` variables in the Environment tab.
6. Set `BASE_URL` to your Render URL (e.g., `https://your-app.onrender.com`).
7. Register a webhook endpoint in Stripe Dashboard pointing to `https://your-app.onrender.com/webhooks/stripe`.

## Test Card Numbers

| Card | Result |
|------|--------|
| `4242 4242 4242 4242` | Success |
| `4000 0000 0000 3220` | 3D Secure required |
| `4000 0000 0000 0002` | Decline |
