const fs = require('fs')
const path = require('path')
const csv = require('csv-parser')

async function getInteractions() {

    const interactions = []
    const filePath = path.resolve(
        __dirname,
        '../../../../data/interactions.csv'
    )

    return new Promise((resolve, reject) => {
        fs.createReadStream(filePath)
            .pipe(csv())
            .on('data', row => {
                interactions.push({
                    userId: Number(row.userId),
                    spotifyId: row.spotifyId,
                    liked: Number(row.liked)
                })
            })
            .on('end', () => resolve(interactions))
            .on('error', reject)

    })

}

async function getUserInteractions( userId ) {
    const interactions = await getInteractions()
    return interactions.filter( interaction => interaction.userId === Number(userId) )
}

module.exports = {
    getInteractions,
    getUserInteractions
}