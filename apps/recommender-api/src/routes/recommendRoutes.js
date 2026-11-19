const express = require('express')
const router = express.Router()

const { recommend } = require('../services/recommendService')

router.get('/:userId', async (req, res) => {
    try {
        const recommendations =
            await recommend(req.params.userId)

        res.json(recommendations)
    } catch (error) {
        res.status(400).json({
            message: error.message
        })
    }
})

module.exports = router