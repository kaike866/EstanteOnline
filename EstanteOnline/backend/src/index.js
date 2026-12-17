
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const livroRoutes = require('./routes/livrosRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Arquivos PDF e capas
app.use('/uploads', express.static(
    path.join(__dirname, '../uploads')
));

// Rotas
app.use('/livros', livroRoutes);

app.get('/', (req, res) => {
    res.send('API funcionando 🚀');
});

async function conectarBanco() {
    try {
        console.log('Iniciando conexão com MongoDB...');

        if (!process.env.MONGO_URI) {
            throw new Error('MONGO_URI não encontrada!');
        }

        await mongoose.connect(process.env.MONGO_URI);

        console.log('MongoDB conectado com sucesso!');

        const PORT = process.env.PORT || 3000;

        app.listen(PORT, () => {
            console.log(`Servidor rodando na porta ${PORT}`);
        });

    } catch (error) {
        console.error('Erro:', error);
        process.exit(1);
    }
}

conectarBanco();
