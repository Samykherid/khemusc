module.exports = {
  createTransaction: jest.fn().mockResolvedValue({
    token: 'test_token',
    redirect_url: 'https://test.midtrans.com'
  }),
  snap: {
    createTransaction: jest.fn().mockResolvedValue({
      token: 'test_token',
      redirect_url: 'https://test.midtrans.com'
    })
  }
};
