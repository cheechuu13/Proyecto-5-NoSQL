const express = require("express");

const router = express.Router();

const Movie = require("../models/Movie");

router.get("/", async (req, res) => {

    try {

        const movies = await Movie.find();

        return res.status(200).json(movies);

    } catch (err) {

        return res.status(500).json(err);

    }

});

// ID

router.get("/id/:id", async (req, res) => {

    try {

        const movie = await Movie.findById(req.params.id);

        if (movie) {

            return res.status(200).json(movie);

        }

        return res.status(404).json("No movie found by this id");

    } catch (err) {

        return res.status(500).json(err);

    }

});

// Título

router.get("/title/:title", async (req, res) => {

    try {

        const movies = await Movie.find({

            title: req.params.title

        });

        return res.status(200).json(movies);

    } catch (err) {

        return res.status(500).json(err);

    }

});

// Género

router.get("/genre/:genre", async (req, res) => {

    try {

        const movies = await Movie.find({

            genre: req.params.genre

        });

        return res.status(200).json(movies);

    } catch (err) {

        return res.status(500).json(err);

    }

});

// Año

router.get("/year/:year", async (req, res) => {

    try {

        const movies = await Movie.find({

            year: { $gt: req.params.year }

        });

        return res.status(200).json(movies);

    } catch (err) {

        return res.status(500).json(err);

    }

});

// POST

router.post("/", async (req, res) => {

    try {

        const movie = new Movie(req.body);

        const newMovie = await movie.save();

        return res.status(201).json(newMovie);

    } catch (err) {

        return res.status(500).json(err);

    }

});

// PUT

router.put("/:id", async (req, res) => {

    try {

        const movieUpdated = await Movie.findByIdAndUpdate(

            req.params.id,

            req.body,

            { new: true }

        );

        if (!movieUpdated) {

            return res.status(404).json("Movie not found");

        }

        return res.status(200).json(movieUpdated);

    } catch (err) {

        return res.status(500).json(err);

    }

});

// DELETE

router.delete("/:id", async (req, res) => {

    try {

        const movieDeleted = await Movie.findByIdAndDelete(req.params.id);

        if (!movieDeleted) {

            return res.status(404).json("Movie not found");

        }

        return res.status(200).json({

            message: "Movie deleted successfully"

        });

    } catch (err) {

        return res.status(500).json(err);

    }

});

module.exports = router;