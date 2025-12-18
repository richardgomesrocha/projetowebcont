const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Item = sequelize.define('Item', {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        nome: { type: DataTypes.STRING, allowNull: false },
        descricao: { type: DataTypes.TEXT, allowNull: true },
        UsuarioId: { type: DataTypes.INTEGER, allowNull: false },
        CategoriaId: { type: DataTypes.INTEGER, allowNull: false }
    }, { tableName: 'items' });

    Item.associate = (models) => {
        Item.belongsTo(models.Usuario, { foreignKey: 'UsuarioId', as: 'Dono' });
        Item.belongsTo(models.Categoria, { foreignKey: 'CategoriaId' });
        Item.hasMany(models.Comentario, { foreignKey: 'ItemId', as: 'Comentarios' });
        Item.hasMany(models.Avaliacao, { foreignKey: 'ItemId', as: 'AvaliacoesRecebidas' });
        Item.hasMany(models.Troca, { foreignKey: 'ItemOfertadoId', as: 'TrocasOfertadas' });
        Item.hasMany(models.Troca, { foreignKey: 'ItemDesejadoId', as: 'TrocasDesejadas' });
    };

    return Item;
};