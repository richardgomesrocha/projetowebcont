const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Troca = sequelize.define('Troca', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        status: {
            type: DataTypes.STRING,
            allowNull: false
        },
        ItemOfertadoId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        ItemDesejadoId: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    }, {
        tableName: 'trocas'
    });

    Troca.associate = (models) => {
        Troca.belongsTo(models.Item, { foreignKey: 'ItemOfertadoId', as: 'ItemOferecido' });
        Troca.belongsTo(models.Item, { foreignKey: 'ItemDesejadoId', as: 'ItemDesejado' });
    };

    return Troca;
};