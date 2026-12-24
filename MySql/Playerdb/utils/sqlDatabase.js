
const { Sequelize } = require('sequelize');
require('dotenv').config();

        const sequelize = new Sequelize('student_db', 'root', 'Gaurav@1234567', {
            host: 'localhost',
            dialect: 'mysql'
        });

async function connectToDatabase() {
    try {
        await sequelize.authenticate();
        console.log('Database connected successfully.');
    } catch (err) {
        console.error('Unable to connect:', err);
        throw err;
    }
}

module.exports = { sequelize, connectToDatabase };
