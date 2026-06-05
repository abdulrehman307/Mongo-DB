import mongoose, { mongo } from "mongoose";
import { Product } from "./Product.js";
import { ref } from "node:process";

const orderschema = new mongoose.Schema({
    CustomerName :{type: String, required : true},
    CustomerPhone : {type :String, required : true},
    items :[
        {
            Productid:{
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Product',
                required: true
            },
            Quantitypurchased:   { type: Number, required: true, min: 1 },
            
        }
    ],
    totalAmount: { type: Number, required: true }, 
    orderdate : { type:Date, default : Date.now}},{timestamp: true})

    export const Order = mongoose.model('Order', orderschema);
