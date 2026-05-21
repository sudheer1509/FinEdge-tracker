const usersModel = require('../models/usersModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { NotFoundError, UnauthorizedError, ConflictError } = require('../errors/AppError');
const saltRounds = 10;

const registerUser = async (userData) => {
    const user = { ...userData };
    user.password = bcrypt.hashSync(user.password, saltRounds);
    return await usersModel.create(user);
};

const loginUser = async (email, password) => {
    const dbUser = await usersModel.findOne({ email });
    if (!dbUser) {
        throw new NotFoundError('User not found');
    }
    const isPasswordMatch = bcrypt.compareSync(password, dbUser.password);
    if (!isPasswordMatch) {
        throw new UnauthorizedError('Invalid password');
    }
    const token = jwt.sign(
        { id: dbUser._id, email: dbUser.email, role: dbUser.role },
        process.env.JWT_KEY,
        { expiresIn: '15m' }
    );
    return { token };
};

module.exports = { registerUser, loginUser };
