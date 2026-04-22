require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// ── View engine ──
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ── Static assets ──
app.use(express.static(path.join(__dirname, 'public')));

// ── Webhook route MUST come before express.json() (needs raw body) ──
app.use('/webhooks', require('./routes/webhooks'));

// ── Body parsers (after webhook route) ──
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Routes ──
app.use('/', require('./routes/events'));
app.use('/connect', require('./routes/connect'));
app.use('/checkout', require('./routes/checkout'));
app.use('/success', require('./routes/success'));

// ── Start ──
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
