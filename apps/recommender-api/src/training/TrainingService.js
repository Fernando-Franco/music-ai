const axios = require('axios')
const ContextBuilder = require('./ContextBuilder')
const TrainingDatasetBuilder = require('./TrainingDatasetBuilder')
const TrainingEngine = require('./TrainingEngine')

class TrainingService {
    constructor() {
        this.model = null
    }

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

        //console.log(JSON.stringify(dataset, null, 2))

        return dataset
    }

    async train() {
        const dataset = await this.buildDataset()
        const trainer = new TrainingEngine()

        this.model = await trainer.train(dataset)
        await trainer.saveModel(this.model)

        const ModelInfoService = require('../services/ModelInfoService')

        new ModelInfoService().write({
            trained: true,
            lastTraining: new Date().toISOString()
        })

        return this.model
    }

    async getModel() {
        if (this.model)
            return this.model

        const trainer = new TrainingEngine()
        this.model = await trainer.loadModel()
        return this.model
    }
}

module.exports = TrainingService