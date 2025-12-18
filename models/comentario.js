const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Comentario = sequelize.define('Comentario', {
        conteudo: DataTypes.STRING
    }, {
        tableName: 'comentarios'
    });

    Comentario.associate = (models) => {
        Comentario.belongsTo(models.Item, { foreignKey: 'ItemId' });
        Comentario.belongsTo(models.Usuario, { foreignKey: 'UsuarioId', as: 'Autor' });
    };

    return Comentario;
};