const mongoose = require('mongoose')

const ShopSchema = new mongoose.Schema({
    item:String,
    price:Number,
    category: String,
    isStock:Boolean
},{timestamps:true})

module.exports = mongoose.model('Product',ShopSchema)