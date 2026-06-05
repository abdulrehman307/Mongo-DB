use('Sigma');

// Ek single document daalne ke liye
db.courses.insertOne({
  "name": "Harrys Web Dev Free Course",
  "price": 0,
  "assignments": 12,
  "projects": 45
});

// Ek sath bohat saare documents (Array of Objects) daalne ke liye
db.courses.insertMany([
  { "name": "React JS", "price": 0, "assignments": 10 },
  { "name": "Node JS", "price": 0, "assignments": 15 }
]);

//Find Or Read Data
// Wo saare courses nikalo jinki price 0 hai
let a = db.courses.find({ price: 0 });

// Find hamesha ek 'cursor' return karta hai, usko array mein convert karne ke liye:
console.log(a.toArray()); 

// Sirf count dekhne ke liye ke kitne results hain
console.log(a.count());

// Agar sirf pehla match hone wala result chahiye
let b = db.courses.findOne({ price: 0 });
console.log(b);


//Update Data

// Kisi ek course ki price update karna jiska price abhi 0 hai, usko 100 kar do
db.courses.updateOne({ price: 0 }, { $set: { price: 100 } });

// Saare courses jinki price 0 hai, un sab ki price 1000 kar do
db.courses.updateMany({ price: 0 }, { $set: { price: 1000 } });


//Delete Data

// Wo pehla course delete kar do jiski price 100 hai
db.courses.deleteOne({ price: 100 });

// Wo saare courses uRa do jinki price 1000 hai
db.courses.deleteMany({ price: 1000 });

use('Sigma');
db.courses.find({ price: { $eq : 1500 } })

