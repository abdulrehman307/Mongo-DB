use('vibeCoderDB');
db.createCollection('posts');

db.posts.insertMany([
  {
    title: "Late night coding vibes 🌙",
    likes: 120,
    isPublished: true,
    tags: ["coding", "javascript", "night"]
  },
  {
    title: "Debugging took 3 hours… found a missing semicolon 😑",
    likes: 340,
    isPublished: true,
    tags: ["coding", "debugging", "programming"]
  },
  {
    title: "Frontend looking clean today ✨",
    likes: 215,
    isPublished: false,
    tags: ["frontend", "design", "ui"]
  },
  {
    title: "Learning backend like a boss 💻",
    likes: 98,
    isPublished: true,
    tags: ["backend", "nodejs", "learning"]
  },
  {
    title: "Coffee + Code = Productivity ☕",
    likes: 450,
    isPublished: true,
    tags: ["coding", "coffee", "lifestyle"]
  }
]);

//Read Operations
use('VibeCoderDB');
let l = db.posts.find({ likes : {$gt : 100}});
console.log(l.toArray()); 