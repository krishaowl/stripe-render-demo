// In-memory store — sufficient for POC, no database needed.

const store = {
  // Connected Stripe account ID for the demo provider
  connectedAccountId: null,

  // Sample events
  events: [
    {
      id: 'evt-1',
      title: 'Rooftop Jazz Night',
      description: 'Live jazz under the stars with cocktails and city views.',
      price: 4500, // cents
      image: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=400&h=250&fit=crop',
    },
    {
      id: 'evt-2',
      title: 'Sunrise Yoga Retreat',
      description: 'Morning yoga session with breakfast by the lake.',
      price: 2500,
      image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=250&fit=crop',
    },
    {
      id: 'evt-3',
      title: 'Weekend Cooking Workshop',
      description: 'Hands-on Italian cooking class with a professional chef.',
      price: 7500,
      image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400&h=250&fit=crop',
    },
  ],

  // Bookings (populated after successful checkout)
  bookings: [],
};

module.exports = store;
