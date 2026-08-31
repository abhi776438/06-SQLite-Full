using my.shop as db from '../db/schema';
service ShopService @(path:'/shop') {
  entity Products as projection on db.Products;
  entity Orders   as projection on db.Orders;
  action placeOrder(productId: Integer, quantity: Integer) returns String;
}