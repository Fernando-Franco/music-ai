const express = require('express')
const router = express.Router()

const { getInteractions } = require( '../services/interactionService' )

router.get('/', async (_, res) => {

    const interactions = await getInteractions()
    res.json(interactions)
})

module.exports = router