const axios = require('axios')
const ContextBuilder = require('./ContextBuilder')
const TrainingDatasetBuilder = require('./TrainingDatasetBuilder')
const TrainingEngine = require('./TrainingEngine')

class TrainingService {

    async loadData() {

        const usersResponse = await axios.get('http://localhost:3001/users')
        const songsResponse = await axios.get('http://localhost:3002/songs')
        const interactionsResponse = await axios.get('http://localhost:3001/interactions')

        return {
            users: usersResponse.data,
            songs: songsResponse.data,
            interactions: interactionsResponse.data
        }
    }

    async buildDataset() {

        const {
            users,
            songs,
            interactions
        } = await this.loadData()

        const context = new ContextBuilder()
            .build(users, songs)

        const dataset = new TrainingDatasetBuilder()
            .build({
                users,
                songs,
                interactions,
                context
            })

        console.log(JSON.stringify(dataset, null, 2))

        return dataset
    }

    async train() {
        const dataset = await this.buildDataset()
        const trainer = new TrainingEngine()
        await trainer.train( dataset )
    }
}

module.exports = TrainingService