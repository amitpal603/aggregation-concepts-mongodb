const {insertProducts,getProduct,getProductState} = require('../controllers/productController')
const express = require('express')
const router = express.Router()

router.post('/add',insertProducts)
router.get('/get',getProduct)
router.get('/getItem',getProductState)

module.exports = router