const {Router} = require('express');
const validate  = require("../middleware/validate");
const router = Router();
require('dotenv').config()
const bcrypt = require('bcrypt');
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const { registerSchema, loginSchema } = require('../validators/schemas');



router.post('/auth/register', validate(registerSchema),async(req, res)=>{
    try {
        const {body:{
            name, email, password
        }} = req;

        const passwordHash = await bcrypt.hash(password, 10)

        const newUser = {name, email, passwordHash, role: 'customer'}

        await User.create(newUser)

        return res.status(201).json({message: 'User created successfully'})


    } catch (error) {

        if(error.name === 'SequelizeUniqueConstraintError'){
            return res.status(409).json({message: 'Email already registered'})
        }

        res.status(500).json({message: error.message})
    }
})

router.post('/auth/login', validate(loginSchema),async(req, res)=>{
    try {
        const {body:{
            email, password
        }} = req;

        const user = await User.findOne({where: {email}})

        if(!user){
            return res.status(401).json({message: 'Invalid email or password'})
        }

        const match = await bcrypt.compare(password, user.passwordHash)

          if(!match){
            return res.status(401).json({message: 'Invalid email or password'})
        }

        const token = jwt.sign({id: user.id, role: user.role}, process.env.JWT_SECRET, {expiresIn: '2h'})



        return res.status(200).json({token})


    } catch (error) {

        res.status(500).json({message: error.message})
    }
})


module.exports = router