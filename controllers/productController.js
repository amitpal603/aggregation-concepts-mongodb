const Product = require('../models/shopSchema')


const insertProducts = async(req,res) => {
    try {
        const products = [
    {
        item:'watch',
        price:1200,
        category:" Electronic",
        isStock: true
    },
    {
        item:'i phone',
        price:12000,
        category:" Electronic",
        isStock: true
    },
    {
        item:'t-shirt',
        price:500,
        category:"cloth",
        isStock: true
    },
    {
        item:'Papaya',
        price:60,
        category:" Vegetable",
        isStock: false
    },
    {
        item:'orange',
        price:200,
        category:"Fruit",
        isStock: true
    }
]
        const insert = await Product.insertMany(products)

        res.status(201).json({
            success:true,
            message:`insert your products products count ${insert.length}`
        })
        
    } catch (error) {
        res.status(500).json({
            success:false,
            message:'Internal server Error'
        })
    }
}

const getProduct = async(req,res) => {
    try {
        const getItem = await Product.find()
        res.status(200).json({
            success:true,
            data:getItem
        })
    } catch (error) {
         res.status(500).json({
            success:false,
            message:'Internal server Error'
        })
    }
}

const getProductState = async(req,res) => {
    try {
        const getItem = await Product.aggregate([
            {
                $match:{
                    isStock: true,
                    price: {
                        $les: 100
                    }
                }
            }
        ])
        res.status(200).json({
            success:true,
            data:getItem
        })
    } catch (error) {
         res.status(500).json({
            success:false,
            message:'Internal server Error'
        })
    }
}
module.exports = {insertProducts,getProduct,getProductState}