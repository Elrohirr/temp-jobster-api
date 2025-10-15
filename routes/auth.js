const express = require('express')
const router = express.Router()

const rateLimiter = require('express-rate-limit')
const apiLimiter = rateLimiter({
    windowMs: 15 * 60 * 100,
    max: 10,
    message: {
        msg: 'Too many requests from this IP, try again after 15 minutes'
    }
})

// middlewares
const authenticateUser = require('../middleware/authentication')
const testUser = require('../middleware/testUser')

// controllers
const { register, login, updateUser } = require('../controllers/auth')

// request methods
router.post('/register', apiLimiter, register)
router.post('/login', apiLimiter, login)
router.patch('/updateUser', authenticateUser, testUser, updateUser)

module.exports = router
