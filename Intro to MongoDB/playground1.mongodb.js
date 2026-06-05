// 1. Apna database select karein jo humne banaya tha
use('Sigma');

// 2. 'courses' naam ki collection mein boht saara data (array of objects) insert karein
db.getCollection('Courses').insertMany([
  {
    "name": "Python Course",
    "price": 1500,
    "instructor": "Harry"
  },
  {
    "name": "JavaScript Mastery",
    "price": 2500,
    "instructor": "Harry"
  },
  {
    "name": "C++ Basics",
    "price": 1000,
    "instructor": "Harry"
  }
]);

// 3. Console mein message print karwayein taake pata chal jaye ke kaam ho gaya
console.log("Done inserting data");