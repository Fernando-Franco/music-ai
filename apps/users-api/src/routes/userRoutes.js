const express = require('express')
const router = express.Router()

const { getUserInteractions } = require( '../services/interactionService' )
router.get( '/:id/interactions', async (req, res) => {
        const interactions = await getUserInteractions( req.params.id )
        res.json(interactions)
    }
)

const { getUsers } = require('../services/userService')
router.get( '/', async (_, res) => {
    const users = await getUsers()
    res.json(users)
})

module.exports = router