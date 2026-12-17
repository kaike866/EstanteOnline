
const mongoose = require('mongoose');

const LivroSchema = new mongoose.Schema({
    titulo: {
        type: String,
        required: true
    },
    autor: {
        type: String,
        required: true
    },
    resumo: {
        type: String,
        required: true
    },
    arquivo: {
        type: String,
        required: true
    },
    capa: {
        type: String,
        required: true
    }
}, {
    collection: 'livros',
    timestamps: true
});

module.exports = mongoose.model('Livro', LivroSchema);
