const express = require('express')
const router = express.Router()

const {
    getUsers
} = require('../services/userService')

router.get('/', async (_, res) => {
    const users = await getUsers()
    res.json(users)
})

module.exports = router