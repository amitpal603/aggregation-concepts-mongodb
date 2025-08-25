const mongoose = require('mongoose')

const ShopSchema = new mongoose.Schema({
    item:String,
    price:Number,
    category: String,
    isStock:Boolean
},{timestamps:true})

 const Product = mongoose.model('Product',ShopSchema)

 module.exports = Product