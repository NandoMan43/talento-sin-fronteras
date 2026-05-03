const User = require('./User')
const Project = require('./Project')

// Un usuario tiene muchos proyectos; cada proyecto pertenece a un creador
User.hasMany(Project, { foreignKey: 'userId', as: 'proyectos' })
Project.belongsTo(User, { foreignKey: 'userId', as: 'creador' })

module.exports = { User, Project }
