const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Avaliacao = sequelize.define('Avaliacao', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        nota: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                min: 1, 
                max: 5  
            }
        },
        comentario: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        AvaliadorId: { 
            type: DataTypes.INTEGER,
            references: {
                model: 'Usuarios',
                key: 'id'
            },
            allowNull: false
        },
        ItemId: {
            type: DataTypes.INTEGER,
            references: {
                model: 'Items',
                key: 'id'
            },
            allowNull: true
        }
    }, {
        tableName: 'Avaliacoes'
    });

    Avaliacao.associate = (models) => {

    Avaliacao.belongsTo(models.Usuario, { 
        foreignKey: 'AvaliadorId', 
        as: 'Avaliador' 
    });
    Avaliacao.belongsTo(models.Item, { 
        foreignKey: 'ItemId', 
        as: 'Item',
        allowNull: true
    });
    };

    return Avaliacao;
};