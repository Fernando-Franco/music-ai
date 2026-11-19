const axios = require('axios')


/** Aqui estou criando os vetores da mesma forma feita
 * pelo Erick, exemplo User Vector + Product Vector = Ranking
 * Na minha versão eu faço  User Vector + Song Vector = Ranking
*/

function normalize(v, min, max) {
    return (v - min) / ((max - min) || 1)
}

function cosineSimilarity(a, b) {
    let dot = 0
    let normA = 0
    let normB = 0

    for (let i = 0; i < a.length; i++) {
        dot += a[i] * b[i]
        normA += a[i] * a[i]
        normB += b[i] * b[i]
    }

    return dot / (Math.sqrt(normA) * Math.sqrt(normB))
}

async function recommend(userId) {
    const userResponse = await axios.get(`http://localhost:3001/users`)
    const songsResponse = await axios.get(`http://localhost:3002/songs`)

    const user = userResponse.data.find(
        u => u.id === Number(userId)
    )

    if (!user)
        throw new Error('Usuário não encontrado')

    const userVector = [
        normalize(user.valence, 0, 10),
        normalize(user.arousal, 0, 10),
        normalize(user.dominance, 0, 10)
    ]

    const recommendations = songsResponse.data
        .map(song => {

            const songVector = [
                normalize(song.valence, 0, 10),
                normalize(song.arousal, 0, 10),
                normalize(song.dominance, 0, 10)
            ]

            return {
                ...song,
                score: cosineSimilarity(
                    userVector,
                    songVector
                )
            }
        })
        .sort((a, b) => b.score - a.score)
        .slice(0, 10)

    return recommendations
}

module.exports = { recommend }