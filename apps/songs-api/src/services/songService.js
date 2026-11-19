const fs = require('fs')
const path = require('path')
const csv = require('csv-parser')

async function getSongs(limit = 100) {

    const songs = []

    const filePath = path.resolve(
        __dirname,
        '../../../../data/muse_v3.csv'
    )

    return new Promise((resolve, reject) => {

        fs.createReadStream(filePath)
            .pipe(csv())
            .on('data', row => {

                if (songs.length >= limit)
                    return

                songs.push({
                    spotifyId: row.spotify_id,
                    track: row.track,
                    artist: row.artist,
                    genre: row.genre,
                    valence: Number(row.valence_tags),
                    arousal: Number(row.arousal_tags),
                    dominance: Number(row.dominance_tags)
                })
            })
            .on('end', () => {
                resolve(songs)
            })
            .on('error', reject)

    })

}

async function getSongById(spotifyId) {
    const songs = await getSongs(100)
    return songs.find(song =>
        song.spotifyId === spotifyId
    )

}

async function searchSongs({
    genre,
    artist,
    limit = 20
}) {

    const songs = await getSongs(1000)

    let result = songs

    if (genre) {

        result = result.filter(song =>
            song.genre &&
            song.genre
                .toLowerCase()
                .includes(
                    genre.toLowerCase()
                )
        )

    }

    if (artist) {

        result = result.filter(song =>
            song.artist &&
            song.artist
                .toLowerCase()
                .includes(
                    artist.toLowerCase()
                )
        )

    }

    return result.slice(
        0,
        Number(limit)
    )
}

module.exports = {
    getSongs,
    getSongById,
    searchSongs
}