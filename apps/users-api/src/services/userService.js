const fs = require('fs')
const path = require('path')
const csv = require('csv-parser')

async function getUsers() {

    const users = []
    const filePath = path.resolve(
        __dirname,
        '../../../../data/users.csv'
    )

    return new Promise((resolve, reject) => {

        fs.createReadStream(filePath)
            .pipe(csv())
            .on('data', row => {

                users.push({
                    id: Number(row.id),
                    name: row.name,
                    age: Number(row.age),
                    valence: Number(row.valence),
                    arousal: Number(row.arousal),
                    dominance: Number(row.dominance),
                    likedGenres: row.likedGenres,
                    blockedGenres:row.blockedGenres
                })

            })
            .on('end', () => {
                resolve(users)
            })
            .on('error', reject)

    })
}

module.exports = {
    getUsers
}