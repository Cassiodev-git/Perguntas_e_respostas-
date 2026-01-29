import Sequelize from 'sequelize'

export const connection = new Sequelize('', '', '', {
    host: '',
    dialect: 'mysql'
})

