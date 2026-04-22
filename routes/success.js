const router = require('express').Router();
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

router.get('/', async (req, res) => {
  const sessionId = req.query.session_id;
  let session = null;

  if (sessionId) {
    try {
      session = await stripe.checkout.sessions.retrieve(sessionId);
    } catch (err) {
      console.error('Failed to retrieve session:', err.message);
    }
  }

  res.render('success', { session });
});

module.exports = router;
