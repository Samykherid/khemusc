const { User, Product, Order, OrderItem, Ticket, Music, sequelize } = require('../src/models');

describe('Model Associations', () => {
  beforeAll(async () => {
    await sequelize.sync({ force: true });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it('should have working associations', async () => {
    const admin = await User.create({ name: 'Admin', email: 'assoc@test.com', password: 'pw', role: 'admin' });
    const product = await Product.create({ name: 'P', price: 10, stock: 1, createdBy: admin.id });
    const order = await Order.create({ userId: admin.id, totalAmount: 10 });
    const orderItem = await OrderItem.create({ orderId: order.id, productId: product.id, quantity: 1, price: 10 });
    
    const fetchedOrder = await Order.findByPk(order.id, { include: ['items', 'user'] });
    expect(fetchedOrder.items.length).toBe(1);
    expect(fetchedOrder.user.name).toBe('Admin');

    const fetchedProduct = await Product.findByPk(product.id, { include: ['creator'] });
    expect(fetchedProduct.creator.name).toBe('Admin');
  });
});
