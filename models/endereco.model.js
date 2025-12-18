const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Endereco = sequelize.define('Endereco', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        logradouro: {
            type: DataTypes.STRING,
            allowNull: false
        },
cep: {
type: DataTypes.STRING,
            allowNull: false
        },
        cidade: {
        type: DataTypes.STRING,
        allowNull: false
        },
    
        UsuarioId: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
     },  {
        tableName: 'enderecos'
    });

    Endereco.associate = (models) => {
     Endereco.belongsTo(models.Usuario, { foreignKey: 'UsuarioId' });
    };

    return Endereco;
};