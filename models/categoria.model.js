const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Categoria = sequelize.define('Categoria', {
        nome: DataTypes.STRING
    }, {
        tableName: 'categorias'
    });

    Categoria.associate = (models) => {
        Categoria.hasMany(models.Item, { foreignKey: 'CategoriaId' });
    };

    return Categoria;
};