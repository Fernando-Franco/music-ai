const axios = require('axios')

const RecommendationEngine = require('../engine/RecommendationEngine')
const training = require('../training/trainingInstance')

async function recommend(userId) {

    const users = await axios.get( 'http://localhost:3001/users' )

    const songs = await axios.get( 'http://localhost:3002/songs' )

    const user = users.data.find( u => u.id === Number(userId) )

    if (!user)
        throw new Error( 'Usuário não encontrado' )

    const model = await training.getModel()
    const engine = new RecommendationEngine()

    return engine.recommendWithModel(
            model,
            user,
            songs.data
        )

}

module.exports = { recommend }