const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Mensagem = sequelize.define('Mensagem', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        conteudo: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        RemetenteId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        DestinatarioId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
    }, {
        tableName: 'mensagens'
    });

    Mensagem.associate = (models) => {
        Mensagem.belongsTo(models.Usuario, { foreignKey: 'RemetenteId', as: 'Remetente' });
        Mensagem.belongsTo(models.Usuario, { foreignKey: 'DestinatarioId', as: 'Destinatario' });
    };

    return Mensagem;
};