const mongoose = require('mongoose');
const colors = require('colors');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL);
        console.log(`DB Connected: ${mongoose.connection.host}`.bgBlue.cyan.bold);
    } catch (error) {
        console.log(`Error in DB connection: ${error}`);
    }
}

module.exports = connectDB;
