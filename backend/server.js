require('dotenv').config();
const mongoose = require('mongoose');
const app = require('./app');

const PORT = process.env.PORT;
const uri = process.env.MONGODB_URI;

async function startServer() {
    try {
        await mongoose.connect(uri);
        console.log("MongoDB connected");
        app.listen(PORT, () => {
            console.log(`Server is listening on PORT: ${PORT}`);
        });
    } catch (err) {
        console.error("Failed to connect to MongoDB", err);
    }
}

startServer();
