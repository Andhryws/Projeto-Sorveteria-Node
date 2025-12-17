const {Sequelize} = require('sequelize')
const bd = require('../config/database')
const Funcionario = require('./Funcionario.model')
const Funcao = require("./Funcao.model")
const Sorvete = require('./Sorvete.model')


Funcionario.hasOne(Funcao,{
    foreignKey: 'funcionarioId',
    as : 'funcao'
}
)

Funcao.belongsTo(Funcionario, {
    foreignKey: 'funcionarioId',
    as: 'funcionario'
})


Funcionario.hasMany(Sorvete,{
    foreignKey: 'funcionarioId',
    as : 'sorvete'
}
)

Sorvete.belongsTo(Funcionario, {
    foreignKey: 'funcionarioId',
    as: 'funcionario'
})