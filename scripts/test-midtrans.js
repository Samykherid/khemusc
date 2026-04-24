const axios = require('axios');
require('dotenv').config();

/**
 * Midtrans Sandbox Testing Script
 * This script attempts to create a dummy transaction to verify 
 * if your MIDTRANS_SERVER_KEY and MIDTRANS_CLIENT_KEY are correct.
 */

async function testMidtrans() {
  console.log('--- Midtrans Sandbox Testing ---');
  console.log('Server Key:', process.env.MIDTRANS_SERVER_KEY ? '*****' + process.env.MIDTRANS_SERVER_KEY.slice(-4) : 'MISSING');
  console.log('Client Key:', process.env.MIDTRANS_CLIENT_KEY ? '*****' + process.env.MIDTRANS_CLIENT_KEY.slice(-4) : 'MISSING');
  console.log('Is Production:', process.env.MIDTRANS_IS_PRODUCTION);

  if (!process.env.MIDTRANS_SERVER_KEY || process.env.MIDTRANS_SERVER_KEY === 'your_server_key') {
    console.error('\nERROR: You haven\'t set your Midtrans Server Key in .env');
    console.log('Get it from: https://dashboard.midtrans.com/ -> Settings -> Access Keys');
    return;
  }

  const midtransClient = require('midtrans-client');
  const snap = new midtransClient.Snap({
    isProduction: false, // Force sandbox
    serverKey: process.env.MIDTRANS_SERVER_KEY,
    clientKey: process.env.MIDTRANS_CLIENT_KEY
  });

  const parameter = {
    transaction_details: {
      order_id: 'TEST-ORDER-' + Date.now(),
      gross_amount: 10000
    },
    customer_details: {
      first_name: 'Tester',
      email: 'test@example.com'
    }
  };

  try {
    console.log('\nCreating test transaction...');
    const transaction = await snap.createTransaction(parameter);
    console.log('\nSUCCESS! ✅');
    console.log('Snap Token:', transaction.token);
    console.log('Redirect URL:', transaction.redirect_url);
    console.log('\nYou can open the Redirect URL in your browser to test the payment UI.');
  } catch (error) {
    console.error('\nFAILED! ❌');
    console.error('Error Message:', error.message);
    if (error.message.includes('401')) {
      console.error('Hint: Unauthorized. Your Server Key is likely incorrect.');
    }
  }
}

testMidtrans();
