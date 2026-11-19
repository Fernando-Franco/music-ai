const PredictionEngine = require('./PredictionEngine')
/**
 * ====================================================
 * Normalização
 * ====================================================
 * Coloca os valores numa escala entre 0 e 1.
 *
 * Exemplo:
 * valor = 5
 * min = 0
 * max = 10
 *
 * resultado = 0.5
 */
function normalize(value, min, max) {
    return (value - min) / ((max - min) || 1)
}

class RecommendationEngine {

    /**
     * ====================================================
     * Similaridade por Cosseno
     * ====================================================
     * Mede o quanto dois vetores são parecidos.
     *
     * Resultado:
     *
     * 1.0 -> iguais
     * 0.0 -> sem relação
     */
    cosineSimilarity(a, b) {
        let dot = 0
        let normA = 0
        let normB = 0

        for (let i = 0; i < a.length; i++) {
            dot += a[i] * b[i]
            normA += a[i] * a[i]
            normB += b[i] * b[i]
        }

        return dot / ( Math.sqrt(normA) * Math.sqrt(normB) )
    }

    /**
     * ====================================================
     * Codificação do Usuário
     * ====================================================
     *
     * O modelo não entende:
     *
     * Fernando
     * Feliz
     *
     * Ele entende vetores:
     *
     * [0.45,0.52,0.50]
     */
    encodeUser(user) {
        return [
            /**
                     * ====================================================
                     * Idade
                     * ====================================================
                     *
                     * Durante o treinamento:
                     *
                     * minAge = 22
                     * maxAge = 39
                     *
                     * Estamos usando uma normalização simples
                     * para manter o mesmo número de features.
                     */
            normalize(user.age, 18, 100),

            normalize(user.valence, 0, 10),
            normalize(user.arousal, 0, 10),
            normalize(user.dominance, 0, 10)
        ]
    }

    /**
     * ====================================================
     * Codificação da Música
     * ====================================================
     */
    encodeSong(song) {
        return [
            normalize(song.valence, 0, 10),
            normalize(song.arousal, 0, 10),
            normalize(song.dominance, 0, 10)
        ]
    }

    /**
     * ====================================================
     * Recomendação
     * ====================================================
     */
    recommend(user, songs, limit = 10) {
        const userVector = this.encodeUser(user)
        return songs.map(song => {
            const songVector = this.encodeSong(song)
            return {
                ...song,
                score: this.cosineSimilarity(
                    userVector,
                    songVector
                )
            }
        })
            .sort((a, b) => b.score - a.score)
            .slice(0, limit)
    }

    recommendWithModel(model, user, songs, limit = 10) {
        const predictor = new PredictionEngine()
        const userVector = this.encodeUser(user)

        return songs.map(song => {
            const songVector = this.encodeSong(song)
            //console.log('USER VECTOR:', userVector.length )
            //console.log( 'SONG VECTOR:', songVector.length )

            const score = predictor.predict({
                model,
                userVector,
                songVector
            })

            return { ...song, score }
        })
            .sort((a, b) => b.score - a.score)
            .slice(0, limit)
    }
}

module.exports = RecommendationEngine