const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Usuario = sequelize.define('Usuario', {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        nome: { type: DataTypes.STRING, allowNull: false },
        email: { type: DataTypes.STRING, allowNull: false, unique: true }
    }, { tableName: 'usuarios' });

    Usuario.associate = (models) => {
        Usuario.hasOne(models.Endereco, { foreignKey: 'UsuarioId', as: 'Endereco' });
        Usuario.hasMany(models.Item, { foreignKey: 'UsuarioId', as: 'Items', onDelete: 'CASCADE'});
        Usuario.hasMany(models.Mensagem, { foreignKey: 'RemetenteId', as: 'MensagensEnviadas' });
        Usuario.hasMany(models.Mensagem, { foreignKey: 'DestinatarioId', as: 'MensagensRecebidas' });
        Usuario.hasMany(models.Avaliacao, { foreignKey: 'AvaliadorId', as: 'AvaliacoesFeitas' });
        Usuario.hasMany(models.Comentario, { foreignKey: 'UsuarioId', as: 'AutorComentarios' }
        );
    };

    return Usuario;
};