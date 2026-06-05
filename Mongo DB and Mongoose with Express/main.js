import express from "express";
import mongoose from 'mongoose';
import { Todo } from "./models/Todo.js";
import { Product } from "./models/Products.js";
const app = express()
const port = 3000
app.use(express.json());
const connectdb = async()=>{
    try{
       await mongoose.connect("mongodb://localhost:27017/storepos");
       console.log("Database connection successfull!");
    }
    catch(error){
        console.error("Database connection failed!");
    }
};
connectdb();

app.get('/', async (req, res) => {
    const todo = new Todo({  desc: "Description of this todo", isDone: false, days: Math.floor(Math.random() * 45 + 5* Math.random()) })
    todo.save();
    res.send('Hello World!')
})
app.get('/a', async (req, res) => { 
    let todo = await Todo.findOne({})
    console.log(todo)
    res.json({title: todo.title, desc: todo.desc})
})
//Read Operation
// Saare products list karna
app.get('/api/products', async (req, res) => {
  try {
    // .find({}) baghair kisi filter ke sab kuch le aayega
    const products = await Product.find({});
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ error: "Products fetch karne mein masla aaya." });
  }
});
//Min-Max price products
app.get('/api/products/search/price', async (req,res)=>{
    try{
        let min = req.query.min;
        let max = req.query.max;
        const searchedproduct = await Product.find({price : {$gte : min, $lte :max}});
        res.status(200).json(searchedproduct);

    }
    catch(error){
        res.status(500).json({error : "Product fetch krny mn msla aa gya!"})
    }

})
//Low Stock Get-Route
app.get('/api/products/low-stock', async (req,res)=>{
    try{
        const lowstock = await Product.find({quantity : {$lte : 5}});
        res.status(200).json(lowstock);
    }
    catch(error)
    {
        res.status(500).json({ error: "Products fetch karne mein masla aaya." });
    }
});
//Get Route to get sorted products according to price
app.get('/api/products/sorted/price', async (req,res)=>{
    try{
        const sortedproducts = await Product.find({}).sort({price: -1}); // 1 for low to high and -1 for high to low
        res.status(200).json(sortedproducts);
    }
    catch(error){
       res.status(500).json({ error: "Products fetch karne mein masla aaya." });

    
    }
})
// Kisi ek specific product ko uski MongoDB '_id' se dhoondna
app.get('/api/products/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product nahi mila!" });
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
//Adding Product
app.post('/api/products', async (req,res)=>{
    try{
        const newProduct = new Product(
            {
                name : req.body.name,
                price: req.body.price,
                category: req.body.category,
               quantity: req.body.quantity
            }
        );
        await newProduct.save();
        res.status(201).json({ message: "Product add ho gaya!", product: newProduct });
    }
    catch(error){
        res.status(400).json({error : error.message})
    }
})

//Updating Products
app.put('/api/products/:id', async (req, res) => {
  try {
    // findByIdAndUpdate: Pehla parameter ID, doosra updated data, teesra options
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { 
        new: true, // true ka matlab hai ke response mein NAYA update shuda data bhejo, purana nahi
        runValidators: true // Boht Zaroori! Taake update karte waqt bhi rules (jaise min price) check hon
      } 
    );
    
    if (!updatedProduct) return res.status(404).json({ message: "Product nahi mila" });
    res.status(200).json({ message: "Product update ho gaya!", updatedProduct });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

//Delete Prodcuts
app.delete('/api/products/:id', async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);
    if (!deletedProduct) return res.status(404).json({ message: "Pehle se deleted hai ya mila nahi." });
    
    res.status(200).json({ message: "Product successfully delete ho gaya." });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})