const dotenv = require('dotenv')
dotenv.config()
const cors = require('cors')
const express = require('express')
const cookieParser = require('cookie-parser')
const app = express()
const db = require('./db/config')
const userRouter = require('./router/user.routes')
const captainRouter = require('./router/captain.routes')






app.use(cors())
app.use(cookieParser())
app.use(express.json())
app.use('/users',userRouter)
app.use('/captains',captainRouter)

app.use('/', (req,res)=>{
    res.send("Hii..")
})


module.exports = app