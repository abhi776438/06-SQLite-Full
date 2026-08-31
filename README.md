# 06 - SQLite Persistence

## Run
```
npm install
npm run watch
```
Data persists in db.sqlite file. Delete the file to reset.

## Test
- http://localhost:4004/shop/Products
- http://localhost:4004/shop/Orders
- POST http://localhost:4004/shop/placeOrder  Body: {"productId":1,"quantity":2}
