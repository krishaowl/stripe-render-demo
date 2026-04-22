const router = require('express').Router();
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const store = require('../lib/store');

// Create a Stripe Checkout Session with payment splitting
router.post('/create', async (req, res) => {
  try {
    const { eventId, customerEmail } = req.body;
    const event = store.events.find((e) => e.id === eventId);
    if (!event) return res.status(404).send('Event not found.');

    if (!store.connectedAccountId) {
      return res.status(400).send(
        'No connected account set up yet. <a href="/connect">Onboard a provider first.</a>'
      );
    }

    const platformFee = Math.round(event.price * 0.15); // 15% platform cut

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: { name: event.title },
            unit_amount: event.price,
          },
          quantity: 1,
        },
      ],
      payment_intent_data: {
        application_fee_amount: platformFee,
        transfer_data: {
          destination: store.connectedAccountId,
        },
      },
      customer_email: customerEmail || undefined,
      success_url: `${process.env.BASE_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.BASE_URL}`,
      metadata: {
        eventId: event.id,
        eventTitle: event.title,
      },
    });

    res.redirect(303, session.url);
  } catch (err) {
    console.error('Checkout error:', err.message);
    res.status(500).send('Failed to create checkout session.');
  }
});

module.exports = router;
