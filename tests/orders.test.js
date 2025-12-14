// tests/orders.test.js
const { create, get, list, edit } = require('../orders');
const orderData = require('../data/order1.json');
const productTestHelper = require('./test-utils/productTestHelper');

describe('Orders Module', () => {
 
  let createdProduct;
  let createdOrder;

  // Populate the database with dummy data
  beforeAll(async () => {
    await productTestHelper.setupTestData();
    await productTestHelper.createTestOrders(5);
  });

  afterAll(async () => {
    await productTestHelper.cleanupTestData();
  });

  async function edit(_id, change) {
  const order = await get(_id)
  Object.keys(change).forEach(key => {
    order[key] = change[key]
  })
  await order.save()
  return order
  }


  describe('list', () => {
    it('should list orders', async () => {
      const orders = await list();
      expect(orders.length).toBeGreaterThan(4);
    });
  });

  // tests/orders.test.js

  describe('create', () => {
    it('should create an order', async () => {
      createdOrder = await create(orderData);
      expect(createdOrder).toBeDefined();
      expect(createdOrder.buyerEmail).toBe(orderData.buyerEmail);
    });
  });

  describe('get', () => {
  it('should get an order by id', async () => {
    const order = await get(createdOrder._id);

    expect(order).toBeDefined();
    expect(order._id).toBe(createdOrder._id);
  });
  });

  describe('edit', () => {
  it('should edit an order', async () => {
    const change = { status: 'COMPLETED' };

    const editedOrder = await edit(createdOrder._id, change);

    expect(editedOrder).toBeDefined();
    expect(editedOrder.status).toBe('COMPLETED');
  });
  });


});