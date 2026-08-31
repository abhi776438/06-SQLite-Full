namespace my.shop;
entity Products {
  key ID          : Integer;
      name        : String(100);
      category    : String(50);
      price       : Decimal(10,2);
      stock       : Integer default 0;
      description : String(500);
      createdAt   : DateTime;
}
entity Orders {
  key ID         : Integer;
      product    : Association to Products;
      quantity   : Integer;
      totalPrice : Decimal(10,2);
      orderedAt  : DateTime;
      status     : String(20) default 'Pending';
}