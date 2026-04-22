const router = require('express').Router();
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const { sendBookingConfirmation } = require('../lib/mailer');
const store = require('../lib/store');

// Stripe requires the raw body for signature verification
router.post(
  '/stripe',
  require('express').raw({ type: 'application/json' }),
  async (req, res) => {
    const sig = req.headers['stripe-signature'];
    let event;

    try {
      event = stripe.webhooks.constructEvent(
        req.body,
        sig,
        process.env.STRIPE_WEBHOOK_SECRET
      );
    } catch (err) {
      console.error('Webhook signature verification failed:', err.message);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object;
      console.log('Payment succeeded:', session.id);

      // Record booking
      store.bookings.push({
        sessionId: session.id,
        eventTitle: session.metadata?.eventTitle,
        amount: session.amount_total,
        customerEmail: session.customer_email || session.customer_details?.email,
        createdAt: new Date().toISOString(),
      });

      // Send confirmation email
      const email = session.customer_email || session.customer_details?.email;
      if (email) {
        await sendBookingConfirmation({
          to: email,
          eventName: session.metadata?.eventTitle || 'Event',
          amount: session.amount_total,
        });
      }
    }

    res.json({ received: true });
  }
);

module.exports = router;
