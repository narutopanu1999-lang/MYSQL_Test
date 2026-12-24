const { DataTypes } = require('sequelize');
const { sequelize } = require('./sqlDatabase.js');

const User = sequelize.define('students', {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    }
}, {
    timestamps: false
});

module.exports = User;
