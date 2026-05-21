const userService = require('../services/userService');

const registerUser = async (req, res, next) => {
    try {
        const dbUser = await userService.registerUser(req.body);
        res.status(201).json(dbUser);
    } catch (err) {
        next(err);
    }
};

const loginUser = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const result = await userService.loginUser(email, password);
        res.status(200).json(result);
    } catch (err) {
        next(err);
    }
};

const logoutUser = (req, res) => {
    // For JWT, logout is handled on the client by deleting the token.
    // If using cookies, clear the cookie here.
    res.status(200).json({ message: 'Logged out successfully' });
};

module.exports = { registerUser, loginUser, logoutUser };