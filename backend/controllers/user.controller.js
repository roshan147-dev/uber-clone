const userModel = require('../model/user.model')
const userService = require('../services/user.service')
const {validationResult} = require('express-validator')
const cookie = require('cookie-parser')
const blacklistTokenModel = require('../model/blacklistToken.model')


module.exports.registerUser = async (req, res, next)=>{
const errors = validationResult(req)

if (!errors.isEmpty()){
    return res.status(400).json({errors: errors.array()})
}

const {fullname: {firstname, lastname}, email, password} = req.body
const isUserAlready = await userModel.findOne({email})
if(isUserAlready){
    return res.status(400).json({message: "User allready exist"})
}

const hashedPassword = await userModel.hashPassword(password)

const user = await userService.createUser({
    firstname,
     lastname,
     email,
     password: hashedPassword
    })

  const token = user.generateAuthToken()
  res.status(201).json({
    user,
    token
  })  

}

module.exports.loginUser = async (req, res, next)=>{
 const errors = validationResult(req)

 if (!errors.isEmpty()){
    return res.status(400).json({errors: errors.array()})
}  
const {email, password} = req.body 
 const user = await userModel.findOne({email}).select('+password')

 if(!user){
    return res.status(400).json({message: "Invalide credentials"})
 }

const isMatch = await user.comparePassword(password);

if(!isMatch){
    return res.status(400).json({message: "Invalide credentials"})
}

const token = user.generateAuthToken()
res.cookie('token', token)
res.status(200).json({
    user,
    token
})

}

module.exports.getUserProfile = async(req, res,next)=>{
     res.status(200).json(req.user)
}

module.exports.userLogout = async(req, res, next)=>{
    res.clearCookie('token')
    const token = req.cookies.token || req.headers.authorization?.split(' ')[1]
 
    await blacklistTokenModel.create({token})

    res.status(200).json({message: "Logged Out Successfull"})
} 