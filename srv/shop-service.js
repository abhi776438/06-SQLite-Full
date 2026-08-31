const cds = require('@sap/cds');
module.exports = class ShopService extends cds.ApplicationService {
  async init() {
    const {Products, Orders} = this.entities;
    this.on('placeOrder', async (req) => {
      const {productId, quantity} = req.data;
      const [product] = await SELECT.from(Products).where({ID: productId});
      if (!product) return req.error(404, 'Product not found');
      if (product.stock < quantity) return req.error(400, 'Insufficient stock');
      const newId = Date.now() % 100000;
      await INSERT.into(Orders).entries({
        ID: newId, product_ID: productId, quantity,
        totalPrice: product.price * quantity,
        orderedAt: new Date().toISOString(), status: 'Pending'
      });
      await UPDATE(Products).set({stock: product.stock - quantity}).where({ID: productId});
      return `Order #${newId} placed: ${quantity}x ${product.name} = $${(product.price*quantity).toFixed(2)}`;
    });
    return super.init();
  }
};