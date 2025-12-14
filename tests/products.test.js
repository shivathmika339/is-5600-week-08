// tests/product.test.js
const { mockDb, mockProducts } = require('./db.mock');
const { list } = require('../products');

// Mock the db module to use our mockDb
jest.mock('../db', () => mockDb);

describe('Product Module', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    // your tests go here
    // tests/products.test.js


// replace your current list test with this below:
  describe('list', () => {
      it('should list products', async () => {
          const products = await list();
          expect(products.length).toBe(2);
          expect(products[0].description).toBe('Product 1');
          expect(products[1].description).toBe('Product 2');
      });
  });

  describe('get', () => {
  it('should get a product by id', async () => {
    const mockProduct = { description: 'Product 1' };

    mockDb.model().findById = jest.fn().mockResolvedValue(mockProduct);

    const { get } = require('../products');
    const product = await get('123');

    expect(product).toBeDefined();
    expect(product.description).toBe('Product 1');
  });
 });

 async function destroy(_id) {
  return await Product.deleteOne({ _id })
}

describe('destroy', () => {
  it('should delete a product', async () => {
    mockDb.model().deleteOne = jest.fn().mockResolvedValue({
      deletedCount: 1
    });

    const { destroy } = require('../products');
    const result = await destroy('123');

    expect(result.deletedCount).toBe(1);
  });
 });


});