const {DataTypes} = require('sequelize')
const sequelize = require('../config/database')

const Funcao = sequelize.define('funcao', {
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement : true,
        allowNull : false
    },

    cargo:{
        type : DataTypes.STRING,
        allowNull : false 
    },
    ch:{
        type : DataTypes.INTEGER,
        allowNull : false
    },

    salario:{
        type : DataTypes.FLOAT,
        allowNull : false 
    },

    descricao: {
        type : DataTypes.STRING,
        allowNull : false 
    }
})

module.exports = Funcao