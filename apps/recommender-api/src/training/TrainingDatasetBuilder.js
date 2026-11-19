/**
 * ====================================================
 * Normalização
 * ====================================================
 */
function normalize(value, min, max) {
    return (value - min) / ((max - min) || 1)
}

class TrainingDatasetBuilder {

    /**
     * ====================================================
     * Codificação do Usuário
     * ====================================================
     */
    encodeUser(user, context) {

        return [
            normalize(
                user.age,
                context.minAge,
                context.maxAge
            ),

            normalize(
                user.valence,
                0,
                10
            ),

            normalize(
                user.arousal,
                0,
                10
            ),

            normalize(
                user.dominance,
                0,
                10
            )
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
     * Criação do Dataset
     * ====================================================
     */
    build({
        users,
        songs,
        interactions,
        context
    }) {

        const xs = []
        const ys = []

        interactions.forEach(interaction => {

            const user =
                users.find(
                    u =>
                        u.id === interaction.userId
                )

            const song =
                songs.find(
                    s =>
                        s.spotifyId === interaction.spotifyId
                )

            if (!user || !song)
                return

            const userVector =
                this.encodeUser(
                    user,
                    context
                )

            const songVector =
                this.encodeSong(song)

            xs.push([
                ...userVector,
                ...songVector
            ])

            ys.push([
                interaction.liked
            ])

        })

        return {
            xs,
            ys
        }

    }

}

module.exports = TrainingDatasetBuilder