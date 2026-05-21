const express = require("express");
const router = express.Router();
const {registerUser, loginUser, logoutUser} = require('../controllers/usersController');
const { authLimiter } = require('../middleware/rateLimiter');

router.post('/register', registerUser)
router.post('/login', authLimiter, loginUser);
router.post('/logout', logoutUser);


module.exports = router;