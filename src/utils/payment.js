const midtransClient = require('midtrans-client');

const snap = new midtransClient.Snap({
  isProduction: process.env.MIDTRANS_IS_PRODUCTION === 'true',
  serverKey: process.env.MIDTRANS_SERVER_KEY,
  clientKey: process.env.MIDTRANS_CLIENT_KEY
});

const createTransaction = async (orderId, totalAmount, user) => {
  const parameter = {
    transaction_details: {
      order_id: orderId,
      gross_amount: totalAmount
    },
    customer_details: {
      first_name: user.name,
      email: user.email
    }
  };

  try {
    const transaction = await snap.createTransaction(parameter);
    return transaction;
  } catch (error) {
    throw new Error('Midtrans transaction creation failed: ' + error.message);
  }
};

module.exports = {
  snap,
  createTransaction
};
