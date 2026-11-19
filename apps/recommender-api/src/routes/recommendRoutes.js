const express = require('express')
const router = express.Router()
const { recommend } = require('../services/recommendService')
const training = require( '../training/trainingInstance' )
const MetricsService = require( '../services/MetricsService' )
const ModelInfoService = require( '../services/ModelInfoService' )

router.get( '/status', (_, res) => {
        res.json( new ModelInfoService().read() )
    }
)

router.get( '/metrics', async (_, res) => {
        const metrics = await new MetricsService() .getMetrics()
        res.json(metrics)
    }
)

router.post( '/train', async (_, res) => {
        await training.train()
        res.json({ message: 'Treinamento concluído' })
    }
)

router.get('/:userId', async (req, res) => {
    try {
        const recommendations = await recommend(req.params.userId)
        res.json(recommendations)
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
})

module.exports = router