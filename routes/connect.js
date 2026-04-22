const router = require('express').Router();
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const store = require('../lib/store');

// Show onboarding page
router.get('/', (req, res) => {
  res.render('onboard', { connectedAccountId: store.connectedAccountId });
});

// Create a connected Express account and redirect to Stripe onboarding
router.post('/onboard', async (req, res) => {
  try {
    const account = await stripe.accounts.create({ type: 'express' });
    store.connectedAccountId = account.id;

    const accountLink = await stripe.accountLinks.create({
      account: account.id,
      refresh_url: `${process.env.BASE_URL}/connect/refresh`,
      return_url: `${process.env.BASE_URL}/connect/complete`,
      type: 'account_onboarding',
    });

    res.redirect(accountLink.url);
  } catch (err) {
    console.error('Connect onboard error:', err.message);
    res.status(500).send('Failed to start onboarding.');
  }
});

// Handle expired onboarding link — regenerate
router.get('/refresh', async (req, res) => {
  try {
    if (!store.connectedAccountId) return res.redirect('/connect');

    const accountLink = await stripe.accountLinks.create({
      account: store.connectedAccountId,
      refresh_url: `${process.env.BASE_URL}/connect/refresh`,
      return_url: `${process.env.BASE_URL}/connect/complete`,
      type: 'account_onboarding',
    });

    res.redirect(accountLink.url);
  } catch (err) {
    console.error('Connect refresh error:', err.message);
    res.status(500).send('Failed to refresh onboarding link.');
  }
});

// Onboarding complete
router.get('/complete', (req, res) => {
  res.render('onboard-complete', { connectedAccountId: store.connectedAccountId });
});

module.exports = router;
