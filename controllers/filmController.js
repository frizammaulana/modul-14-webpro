// controllers/filmController.js
const filmService = require('../services/filmService');
const { success, error } = require('../utils/response');

// Get all films
const getAllFilms = async (req, res) => {
    try {
        const films = await filmService.getAllFilms();
        success(res, 200, films, 'Films retrieved successfully');
    } catch (err) {
        error(res, 500, err.message);
    }
};

// Get film by ID
const getFilmById = async (req, res) => {
    try {
        const film = await filmService.getFilmById(req.params.id);
        success(res, 200, film, 'Film retrieved successfully');
    } catch (err) {
        if (err.message === 'Film not found') {
            error(res, 404, err.message);
        } else {
            error(res, 500, err.message);
        }
    }
};

// Create new film
const createFilm = async (req, res) => {
    try {
        const result = await filmService.createFilm(req.body);
        success(res, 201, { id: result.insertId }, 'Film created successfully');
    } catch (err) {
        error(res, 400, err.message);
    }
};

// Update film
const updateFilm = async (req, res) => {
    try {
        await filmService.updateFilm(req.params.id, req.body);
        success(res, 200, null, 'Film updated successfully');
    } catch (err) {
        if (err.message === 'Film not found') {
            error(res, 404, err.message);
        } else {
            error(res, 400, err.message);
        }
    }
};

// Delete film
const deleteFilm = async (req, res) => {
    try {
        await filmService.deleteFilm(req.params.id);
        success(res, 200, null, 'Film deleted successfully');
    } catch (err) {
        if (err.message === 'Film not found') {
            error(res, 404, err.message);
        } else {
            error(res, 500, err.message);
        }
    }
};

module.exports = {
    getAllFilms,
    getFilmById,
    createFilm,
    updateFilm,
    deleteFilm
};