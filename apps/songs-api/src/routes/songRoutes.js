const express = require('express')

const router = express.Router()

const {
    getSongs,
    getSongById
} = require('../services/songService')

router.get('/', async (_, res) => {
        const songs = await getSongs()
        res.json(songs)
    }
)

router.get('/:spotifyId', async (req, res) => {
        const song = await getSongById(req.params.spotifyId)
        if (!song) {
            return res.status(404).json({ error: 'Música não encontrada' })
        }
        res.json(song)
    }
)

module.exports = router
