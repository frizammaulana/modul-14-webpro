const { query } = require('../config/database');

// Get all films
const findAll = async () => {
    const films = await query('SELECT * FROM films ORDER BY created_at DESC');
    return films;
};

// Get film by ID
const findById = async (id) => {
    const films = await query('SELECT * FROM films WHERE id = ?', [id]);
    return films[0];
};

// Create new film
const create = async (filmData) => {
    const { nama, deskripsi, tanggal_rilis, rating } = filmData;
    const result = await query(
        'INSERT INTO films (nama, deskripsi, tanggal_rilis, rating) VALUES (?, ?, ?, ?)',
        [nama, deskripsi, tanggal_rilis, rating]
    );
    return result;
};

// Update film
const update = async (id, filmData) => {
    const { nama, deskripsi, tanggal_rilis, rating } = filmData;
    const result = await query(
        'UPDATE films SET nama = ?, deskripsi = ?, tanggal_rilis = ?, rating = ? WHERE id = ?',
        [nama, deskripsi, tanggal_rilis, rating, id]
    );
    return result;
};

// Delete film
const deleteById = async (id) => {
    const result = await query('DELETE FROM films WHERE id = ?', [id]);
    return result;
};

module.exports = {
    findAll,
    findById,
    create,
    update,
    deleteById
};