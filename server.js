const express = require('express');
const exphbs = require('express-handlebars');
const app = express();
const port = 3000;
const db = require('./models');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const hbs = exphbs.create({
    defaultLayout: false,
    helpers: {
        eq: (v1, v2) => v1 === v2
    }
});

app.engine('handlebars', hbs.engine);
app.set('view engine', 'handlebars');
app.use(express.static('public'));

const toJSON = (data) => {
    if (!data) return null;
    if (Array.isArray(data)) {
        return data.map(item => typeof item.toJSON === 'function' ? item.toJSON() : item);
    }
    return typeof data.toJSON === 'function' ? data.toJSON() : data;
};

app.get('/', (req, res) => res.render('home'));

app.get('/usuarios', async (req, res) => {
    try {
        const usuarios = await db.Usuario.findAll();
        res.render('listarUsuarios', { usuarios: toJSON(usuarios) });
    } catch (err) { res.status(500).send(err.message); }
});
app.get('/usuarios/novo', (req, res) => res.render('cadastrarUsuario'));
app.post('/usuarios', async (req, res) => {
    try {
        await db.Usuario.create(req.body);
        res.redirect('/usuarios');
    } catch (err) { res.status(500).send(err.message); }
});
app.get('/usuarios/editar/:id', async (req, res) => {
    try {
        const usuario = await db.Usuario.findByPk(req.params.id);
        res.render('editarUsuario', { usuario: toJSON(usuario) });
    } catch (err) { res.status(500).send(err.message); }
});
app.post('/usuarios/editar/:id', async (req, res) => {
    try {
        const usuario = await db.Usuario.findByPk(req.params.id);
        if (usuario) await usuario.update(req.body);
        res.redirect('/usuarios');
    } catch (err) { res.status(500).send(err.message); }
});
app.post('/usuarios/excluir/:id', async (req, res) => {
    try {
        const usuario = await db.Usuario.findByPk(req.params.id);
        if (usuario) await usuario.destroy();
        res.redirect('/usuarios');
    } catch (err) { res.status(500).send(err.message); }
});

app.get('/items', async (req, res) => {
    try {
        const items = await db.Item.findAll({
            include: [
                { model: db.Usuario, as: 'Dono' },
                { model: db.Categoria, as: 'Categoria' }
            ]
        });
        res.render('listarItems', { items: toJSON(items) });
    } catch (err) { res.status(500).send(err.message); }
});
app.get('/items/novo', async (req, res) => {
    try {
        const usuarios = await db.Usuario.findAll();
        const categorias = await db.Categoria.findAll();
        res.render('cadastraritem', { usuarios: toJSON(usuarios), categorias: toJSON(categorias) });
    } catch (err) { res.status(500).send(err.message); }
});
app.post('/items', async (req, res) => {
    try {
        await db.Item.create(req.body);
        res.redirect('/items');
    } catch (err) { res.status(500).send(err.message); }
});
app.get('/items/editar/:id', async (req, res) => {
    try {
        const item = await db.Item.findByPk(req.params.id);
        const usuarios = await db.Usuario.findAll();
        const categorias = await db.Categoria.findAll();
        res.render('editarItem', { item: toJSON(item), usuarios: toJSON(usuarios), categorias: toJSON(categorias) });
    } catch (err) { res.status(500).send(err.message); }
});
app.post('/items/editar/:id', async (req, res) => {
    try {
        const item = await db.Item.findByPk(req.params.id);
        if (item) await item.update(req.body);
        res.redirect('/items');
    } catch (err) { res.status(500).send(err.message); }
});
app.post('/items/excluir/:id', async (req, res) => {
    try {
        const item = await db.Item.findByPk(req.params.id);
        if (item) await item.destroy();
        res.redirect('/items');
    } catch (err) { res.status(500).send(err.message); }
});

app.get('/enderecos', async (req, res) => {
    try {
        const enderecos = await db.Endereco.findAll({
            include: [{ model: db.Usuario, as: 'Usuario' }]
        });
        res.render('listarEnderecos', { enderecos: toJSON(enderecos) });
    } catch (err) { res.status(500).send(err.message); }
});
app.get('/enderecos/novo', async (req, res) => {
    try {
        const usuarios = await db.Usuario.findAll();
        res.render('cadastrarEndereco', { usuarios: toJSON(usuarios) });
    } catch (err) { res.status(500).send(err.message); }
});
app.post('/enderecos', async (req, res) => {
    try {
        await db.Endereco.create(req.body);
        res.redirect('/enderecos');
    } catch (err) { res.status(500).send(err.message); }
});
app.get('/enderecos/editar/:id', async (req, res) => {
    try {
        const endereco = await db.Endereco.findByPk(req.params.id);
        const usuarios = await db.Usuario.findAll();
        res.render('editarEndereco', { endereco: toJSON(endereco), usuarios: toJSON(usuarios) });
    } catch (err) { res.status(500).send(err.message); }
});
app.post('/enderecos/editar/:id', async (req, res) => {
    try {
        const endereco = await db.Endereco.findByPk(req.params.id);
        if (endereco) await endereco.update(req.body);
        res.redirect('/enderecos');
    } catch (err) { res.status(500).send(err.message); }
});
app.post('/enderecos/excluir/:id', async (req, res) => {
    try {
        const endereco = await db.Endereco.findByPk(req.params.id);
        if (endereco) await endereco.destroy();
        res.redirect('/enderecos');
    } catch (err) { res.status(500).send(err.message); }
});

app.get('/categorias', async (req, res) => {
    try {
        const categorias = await db.Categoria.findAll();
        res.render('listarCategorias', { categorias: toJSON(categorias) });
    } catch (err) { res.status(500).send(err.message); }
});
app.get('/categorias/novo', (req, res) => res.render('cadastrarCategoria'));
app.post('/categorias', async (req, res) => {
    try {
        await db.Categoria.create(req.body);
        res.redirect('/categorias');
    } catch (err) { res.status(500).send(err.message); }
});

app.get('/trocas', async (req, res) => {
    try {
        const trocas = await db.Troca.findAll({
            include: [
                { model: db.Item, as: 'ItemOfertado' },
                { model: db.Item, as: 'ItemDesejado' }
            ]
        });
        res.render('listarTrocas', { trocas: toJSON(trocas) });
    } catch (err) { res.status(500).send(err.message); }
});
app.get('/trocas/novo', async (req, res) => {
    try {
        const itens = await db.Item.findAll();
        res.render('cadastrarTroca', { itens: toJSON(itens) });
    } catch (err) { res.status(500).send(err.message); }
});
app.post('/trocas', async (req, res) => {
    try {
        await db.Troca.create(req.body);
        res.redirect('/trocas');
    } catch (err) { res.status(500).send(err.message); }
});
app.get('/trocas/editar/:id', async (req, res) => {
    try {
        const troca = await db.Troca.findByPk(req.params.id);
        const itens = await db.Item.findAll();
        res.render('editarTroca', { troca: toJSON(troca), itens: toJSON(itens) });
    } catch (err) { res.status(500).send(err.message); }
});
app.post('/trocas/editar/:id', async (req, res) => {
    try {
        const troca = await db.Troca.findByPk(req.params.id);
        if (troca) await troca.update(req.body);
        res.redirect('/trocas');
    } catch (err) { res.status(500).send(err.message); }
});
app.post('/trocas/excluir/:id', async (req, res) => {
    try {
        const troca = await db.Troca.findByPk(req.params.id);
        if (troca) await troca.destroy();
        res.redirect('/trocas');
    } catch (err) { res.status(500).send(err.message); }
});

app.get('/avaliacoes', async (req, res) => {
    try {
        const avaliacoes = await db.Avaliacao.findAll({
            include: [
                { model: db.Usuario, as: 'Avaliador' },
                { model: db.Item, as: 'Item' }
            ]
        });
        res.render('listarAvaliacoes', { avaliacoes: toJSON(avaliacoes) });
    } catch (err) { res.status(500).send(err.message); }
});
app.get('/avaliacoes/novo', async (req, res) => {
    try {
        const usuarios = await db.Usuario.findAll();
        const itens = await db.Item.findAll();
        res.render('cadastrarAvaliacao', { usuarios: toJSON(usuarios), itens: toJSON(itens) });
    } catch (err) { res.status(500).send(err.message); }
});
app.post('/avaliacoes', async (req, res) => {
    try {
        await db.Avaliacao.create(req.body);
        res.redirect('/avaliacoes');
    } catch (err) { res.status(500).send(err.message); }
});
app.post('/avaliacoes/excluir/:id', async (req, res) => {
    try {
        const avaliacao = await db.Avaliacao.findByPk(req.params.id);
        if (avaliacao) await avaliacao.destroy();
        res.redirect('/avaliacoes');
    } catch (err) { res.status(500).send(err.message); }
});

app.get('/mensagens', async (req, res) => {
    try {
        const mensagens = await db.Mensagem.findAll({
            include: [
                { model: db.Usuario, as: 'Remetente' },
                { model: db.Usuario, as: 'Destinatario' }
            ]
        });
        res.render('listarMensagens', { mensagens: toJSON(mensagens) });
    } catch (err) { res.status(500).send(err.message); }
});
app.get('/mensagens/novo', async (req, res) => {
    try {
        const usuarios = await db.Usuario.findAll();
        res.render('cadastrarMensagem', { usuarios: toJSON(usuarios) });
    } catch (err) { res.status(500).send(err.message); }
});
app.post('/mensagens', async (req, res) => {
    try {
        const { conteudo, RemetenteId, DestinatarioId } = req.body;
        await db.Mensagem.create({ conteudo, RemetenteId, DestinatarioId });
        res.redirect('/mensagens');
    } catch (err) { res.status(500).send(err.message); }
});
app.post('/mensagens/excluir/:id', async (req, res) => {
    try {
        const msg = await db.Mensagem.findByPk(req.params.id);
        if (msg) await msg.destroy();
        res.redirect('/mensagens');
    } catch (err) { res.status(500).send(err.message); }
});

app.get('/itens', (req, res) => res.redirect('/items'));
app.get('/endereco', (req, res) => res.redirect('/enderecos'));

db.sequelize.sync().then(() => {
    app.listen(port, () => console.log(`Servidor rodando em http://localhost:${port}`));
});