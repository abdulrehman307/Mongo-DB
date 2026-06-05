import mongoose from "mongoose";

const productschema = new mongoose.Schema({
    name: {
    type: String,
    required: true, // Ye field lazmi hai, iske bina product save nahi hoga
    trim: true 
  },
  price:{
    type: Number,
    required: true,
    min: [0, 'Price negative nahi ho sakti!']
  },
  category: {
    type: String,
    default: 'General' // Agar frontend se category na aaye tou 'General' set ho jayegi
  },
  inStock: {
    type: Boolean,
    default: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 0
  }
}, { timestamps: true });


export const Product = mongoose.model('Product', productschema);