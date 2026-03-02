const captainModel = require('../model/captain.model')

module.exports.createCaptain = ({firstname, lastname, email, password, color, plate, capacity, type})=>{
     if (!firstname || !email || !password || !color || !plate || !capacity || !type) {
        throw new Error('All fields are required');
    }

    const captain = captainModel.create({
        fullname:{
            firstname,
            lastname
        },
        email,
        password,
        vehicle: {
             color,
             plate,
             capacity,
             type
        }
    })
    return captain
}

