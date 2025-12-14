const filmRepository = require('../repositories/filmRepository');

// Get all films
const getAllFilms = async () => {
    return await filmRepository.findAll();
};

// Get film by ID
const getFilmById = async (id) => {
    const film = await filmRepository.findById(id);
    if (!film) {
        throw new Error('Film not found');
    }
    return film;
};

// Create new film
const createFilm = async (filmData) => {
    // Validasi
    if (!filmData.nama || !filmData.deskripsi || !filmData.tanggal_rilis || !filmData.rating) {
        throw new Error('All fields are required');
    }

    if (filmData.rating < 0 || filmData.rating > 10) {
        throw new Error('Rating must be between 0 and 10');
    }

    const result = await filmRepository.create(filmData);
    return result;
};

// Update film
const updateFilm = async (id, filmData) => {
    // Cek apakah film exists
    await getFilmById(id);

    // Validasi
    if (!filmData.nama || !filmData.deskripsi || !filmData.tanggal_rilis || !filmData.rating) {
        throw new Error('All fields are required');
    }

    if (filmData.rating < 0 || filmData.rating > 10) {
        throw new Error('Rating must be between 0 and 10');
    }

    const result = await filmRepository.update(id, filmData);
    return result;
};

// Delete film
const deleteFilm = async (id) => {
    // Cek apakah film exists
    await getFilmById(id);

    const result = await filmRepository.deleteById(id);
    return result;
};

module.exports = {
    getAllFilms,
    getFilmById,
    createFilm,
    updateFilm,
    deleteFilm
};