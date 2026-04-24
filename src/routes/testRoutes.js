const express = require('express');
const router = express.Router();
const { createTransaction } = require('../utils/payment');

// Dummy endpoint to test Midtrans Snap
router.post('/payment', async (req, res, next) => {
  try {
    const { amount, name, email } = req.body;
    const orderId = 'TEST-' + Date.now();
    
    const user = {
      name: name || 'Test User',
      email: email || 'test@example.com'
    };

    const payment = await createTransaction(orderId, amount || 10000, user);
    
    res.status(200).json({
      status: 'success',
      message: 'Test payment initiated',
      data: {
        orderId,
        snapToken: payment.token,
        redirectUrl: payment.redirect_url
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

module.exports = router;
