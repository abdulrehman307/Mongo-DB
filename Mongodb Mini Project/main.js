import express from "express";
import mongoose from "mongoose";
import { Product } from "./models/Product.js";
import { Order } from "./models/Order.js";

const app = express()
const port = 3000
app.use(express.json());
app.get('/',(req,res)=>{
    res.send("Hello world");
})
const connectDB = async () =>{
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/pos_master_db");
        console.log("POS DataBase Connected Successfully!");
    }
    catch(error)
    {
        console.error("Connection Failed!", error.message);
    }
};
connectDB();
app.get('/api/orders', async (req, res) => {
    try {
        // 🔥 JADU: items array ke andar jo 'Productid' hai, uski poori detail le aao
        const orders = await Order.find({}).populate('items.Productid');
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
app.post('/api/products', async (req, res) => {
    try {
        const prod = new Product(req.body);
        await prod.save();
        res.status(201).json(prod);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});
app.post('/api/orders', async (req,res)=>{
    try{
        const neworder = new Order(req.body);
        await neworder.save();
                res.status(201).json({ message: "Order Placed!", Order: neworder });

    }
     catch(error){
        res.status(400).json({error : error.message})
    }
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})