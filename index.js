const express = require('express');
const sequelize = require('./models');
const Author = require('./models/Author');
const Post = require('./models/Post');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Hybridge Blog API'
  });
});

// ==================== AUTHORS ====================

// POST - Crear autor
app.post('/api/authors', async (req, res) => {
  const { name } = req.body;

  const author = await Author.create({
    name
  });

  res.status(201).json(author);
});

// GET - Obtener todos los autores
app.get('/api/authors', async (req, res) => {
  const authors = await Author.findAll();

  res.json(authors);
});

// GET - Obtener autor por ID
app.get('/api/authors/:id', async (req, res) => {
  const author = await Author.findByPk(req.params.id);

  if (!author) {
    return res.status(404).json({
      error: 'Autor no encontrado'
    });
  }

  res.json(author);
});

// PATCH - Actualizar autor
app.patch('/api/authors/:id', async (req, res) => {
  const author = await Author.findByPk(req.params.id);

  if (!author) {
    return res.status(404).json({
      error: 'Autor no encontrado'
    });
  }

  author.name = req.body.name;

  await author.save();

  res.json(author);
});

// DELETE - Eliminar autor
app.delete('/api/authors/:id', async (req, res) => {
  const author = await Author.findByPk(req.params.id);

  if (!author) {
    return res.status(404).json({
      error: 'Autor no encontrado'
    });
  }

  await author.destroy();

  res.json({
    message: 'Autor eliminado correctamente'
  });
});

// ==================== POSTS ====================

// POST - Crear publicación
app.post('/api/posts', async (req, res) => {
  const { title, content } = req.body;

  const post = await Post.create({
    title,
    content
  });

  res.status(201).json(post);
});

// GET - Obtener todas las publicaciones
app.get('/api/posts', async (req, res) => {
  const posts = await Post.findAll();

  res.json(posts);
});

// GET - Obtener publicación por ID
app.get('/api/posts/:id', async (req, res) => {
  const post = await Post.findByPk(req.params.id);

  if (!post) {
    return res.status(404).json({
      error: 'Post no encontrado'
    });
  }

  res.json(post);
});

// PATCH - Actualizar publicación
app.patch('/api/posts/:id', async (req, res) => {
  const post = await Post.findByPk(req.params.id);

  if (!post) {
    return res.status(404).json({
      error: 'Post no encontrado'
    });
  }

  post.title = req.body.title;
  post.content = req.body.content;

  await post.save();

  res.json(post);
});

// DELETE - Eliminar publicación
app.delete('/api/posts/:id', async (req, res) => {
  const post = await Post.findByPk(req.params.id);

  if (!post) {
    return res.status(404).json({
      error: 'Post no encontrado'
    });
  }

  await post.destroy();

  res.json({
    message: 'Post eliminado correctamente'
  });
});

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log('Conexión a PostgreSQL exitosa');

    await sequelize.sync();
    console.log('Tablas sincronizadas');

    const PORT = 3000;

    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Error al iniciar la aplicación:', error);
  }
}

startServer();