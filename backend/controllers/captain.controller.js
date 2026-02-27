const captainModel = require('../model/captain.model')
const captainService = require('../services/captain.service')
const { validationResult } = require('express-validator');
const cookie = require('cookie-parser')
const blacklistToken = require('../model/blacklistToken.model')

module.exports.registerCaptain = async(req, res, next)=>{
  const errors = validationResult(req)
  if(!errors.isEmpty()){
    return res.status(400).json({ errors: errors.array() })
  }

  const {fullname, email, password, vehicle} = req.body
  const isCaptainAlreadyExist = await captainModel.findOne({ email });

    if (isCaptainAlreadyExist) {
        return res.status(400).json({ message: 'Captain already exist' });
    }

   const hashedPassword = await captainModel.hashPassword(password)
   
   const captain = await captainService.createCaptain({
    firstname: fullname.firstname,
    lastname: fullname.lastname,
    email,
    password: hashedPassword,
    color: vehicle.color,
    plate: vehicle.plate,
    capacity: vehicle.capacity,
    vehicleType: vehicle.vehicleType
   })

   const token = captain.generateAuthToken()

   res.status(201).json({
    captain,
    token
   })
}

module.exports.loginCaptain = async(req, res, next)=>{
     const errors = validationResult(req)
  if(!errors.isEmpty()){
    return res.status(400).json({ errors: errors.array() })
  }

  const {email, password} = req.body
  const captain = await  captainModel.findOne({email}).select("+password")
  if(!captain){
    res.status(400).json({message: "Invalide details"})
  }
  const isMatch =  await captain.comparePassword(password)
  if(!isMatch){
    res.status(400).json({message: "Invalide details"})
  }

  const token = captain.generateAuthToken()
  res.cookie('token', token)

  res.status(200).json({
    captain ,
    token
  })
}

module.exports.getCaptainProfile = async(req,res,next)=>{
    res.status(200).json({captain : req.captain.toObject()})
}

module.exports.logoutcaptain = async (req, res, next)=>{
    const token = req.cookies.token || req.headers.authorization?.slipt(' ')[1]

    await blacklistToken.create({token})
    res.clearCookie('token') 
    res.status(200).json({message: "Logout Successfull"})
}