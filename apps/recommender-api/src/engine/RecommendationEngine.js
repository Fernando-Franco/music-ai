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

        return dot / (Math.sqrt(normA) * Math.sqrt(normB))
    }

    /**
     * ====================================================
     * Gênero permitido?
     * ====================================================
     *
     * blockedGenres=funk
     *
     * bloqueia:
     *
     * funk
     * brazilian funk
     * funk carioca
     */
    genreAllowed(user, song) {
        const genre = (song.genre || '').toLowerCase()
        const blockedGenres = (user.blockedGenres || '')
            .toLowerCase()
            .split(',')
            .map(item =>
                item.trim()
            )

        return !blockedGenres.some(blocked => genre.includes(blocked)
        )
    }

    /**
     * ====================================================
     * Gênero preferido?
     * ====================================================
     *
     * likedGenres=rock
     *
     * combina:
     *
     * alternative rock
     * indie rock
     * hard rock
     */
    genreLiked(
        user,
        song
    ) {

        const genre = (song.genre || '').toLowerCase()
        const liked = (user.likedGenres || '').toLowerCase()

        if (liked === '*') {
            return true
        }

        const likedGenres = liked
            .split(',')
            .map(item =>
                item.trim()
            )

        return likedGenres.some(item => genre.includes(item)
        )
    }

    /**
     * ====================================================
     * 📌 Boost por preferência
     * ====================================================
     */
    genreBoost(user, song) {
        if (this.genreLiked(user, song)) {
            return 0.15
        }

        return 0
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
        const candidates = this.retrieveCandidates(user, songs, 1000)

        return candidates.map(song => {
            const songVector = this.encodeSong(song)

            console.log('CANDIDATES recommend:',candidates.length)

            let score = this.cosineSimilarity(userVector, songVector)
            score += this.genreBoost(user, song)

            return { ...song, score }
        })
            .sort((a, b) => b.score - a.score)
            .slice(0, limit)
    }


    recommendWithModel(model,user,songs,limit = 10) {
        const predictor = new PredictionEngine()
        const userVector = this.encodeUser(user)
        
        const candidates = this.retrieveCandidates(user,songs,1000)
        console.log(
        'CANDIDATES recommendWithModel:',
        candidates.length
    )
        return candidates.map(song => {
                const songVector = this.encodeSong(song)

                let score = predictor.predict({ model, userVector, songVector })
                score += this.genreBoost(user,song)
                score = Math.min(score, 1)

                return {...song,score}

            })
            .sort((a, b) =>b.score - a.score)
            .slice(0, limit)
    }

    retrieveCandidates(user, songs, limit = 1000) {
            console.log(
        'USER:',
        user.name
    )

    console.log(
        'LIKED:',
        user.likedGenres
    )

    console.log(
        'BLOCKED:',
        user.blockedGenres
    )

    console.log(
        'SONGS TOTAL:',
        songs.length
    )
        let result = songs
            .filter(song =>
                this.genreAllowed(user, song))
            .sort((a, b) => {
                const scoreA = this.genreLiked(user, a) ? 1 : 0
                const scoreB = this.genreLiked(user, b) ? 1 : 0
                return scoreB - scoreA
            })
            .slice(0, limit)

            console.log('SONGS FILTRADAS:',result.length)

        return result    
    }
}

module.exports = RecommendationEngine