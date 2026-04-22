const router = require('express').Router();
const store = require('../lib/store');

router.get('/', (req, res) => {
  res.render('index', {
    events: store.events,
    connectedAccountId: store.connectedAccountId,
  });
});

module.exports = router;
