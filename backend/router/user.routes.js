const router = require('express').Router()
const {body}= require('express-validator')
const userController = require('../controllers/user.controller')
const authMiddleware = require('../middlewares/auth')

router.post('/register', [
    body('email').isEmail().withMessage('Invalide email'),
    body('fullname.firstname').isLength({min:3}).withMessage('firstname must be at least 3 characters'),
    body('password').isLength({min:6}).withMessage("password must be at least 6 length")
],userController.registerUser)

router.post('/login',[
     body('email').isEmail().withMessage('Invalide email'),
     body('password').isLength({min:6}).withMessage("password must be at least 6 length")
],userController.loginUser)

router.get('/Profile', authMiddleware.authUser , userController.getUserProfile)
router.get('/logout', authMiddleware.authUser , userController.userLogout)

module.exports = router
