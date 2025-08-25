const express = require('express')
require('dotenv').config()
const productRouter = require('./routers/productRouter')
const connectDB = require('./config/db')

const app = express()
connectDB()
app.use(express.json())
app.use('/api/product',productRouter)

app.get('/',(req,res) => {
    res.status(200).json({
        success: true,
        message:'Home page'
    })
})

const PORT = process.env.PORT || 4000
 app.listen(PORT,()=> {
    console.log(`server listen on port no : ${PORT}`);
    
 })