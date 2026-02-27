const mongoose = require('mongoose')
const dotenv = require('dotenv')
dotenv.config()

const MongoUrl = process.env.MONGO_URL
mongoose.connect(MongoUrl)

const db = mongoose.connection;

db.on('connected', ()=> {
    console.log('Connected to MongoDB server')
})
db.on('error', ()=> {
    console.log('Unable to Connect with MongoDB server')
})
db.on('disconnected', ()=> {
    console.log('disconnected to MongoDB server')
})

module.exports = db