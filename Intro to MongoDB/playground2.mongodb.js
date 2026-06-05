use('SmartStore');
db.createCollection('products');

db.getCollection('products').insertMany([
    {
        Name: "Gaming Mouse",
         Price: 1500,
         Category: "Electronics",
          Stock: 50
    },
    {
        Name: "Mechanical Keyboard",
         Price: 4500,
          Category: "Electronics",
           Stock: 20.
    },
    {
        Name: "Office Chair",
         Price: 12000,
          Category: "Furniture",
           Stock: 10
    }
]);
console.log("Done inserting data");