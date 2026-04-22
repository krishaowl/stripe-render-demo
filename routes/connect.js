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
    console.log('BASE_URL:', process.env.BASE_URL);
    console.log('Creating connected account...');
    const account = await stripe.accounts.create({ type: 'express' });
    console.log('Account created:', account.id);
    store.connectedAccountId = account.id;

    console.log('Creating account link...');
    const accountLink = await stripe.accountLinks.create({
      account: account.id,
      refresh_url: `${process.env.BASE_URL}/connect/refresh`,
      return_url: `${process.env.BASE_URL}/connect/complete`,
      type: 'account_onboarding',
    });
    console.log('Account link created');

    res.redirect(accountLink.url);
  } catch (err) {
    console.error('Connect onboard error:', err.message);
    console.error('Full error:', JSON.stringify(err, null, 2));
    res.status(500).send(`Failed: ${err.message}`);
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
