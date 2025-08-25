const mongoose  = require('mongoose')
require('dotenv').config()

const connectDB = async() => {
    try {
        mongoose.connect(process.env.MONGODB_URI)
        console.log('connect mongodb to node js..');
        
    } catch (e) {
        console.log(e);
    }
}
module.exports = connectDB