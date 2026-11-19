const express = require('express')
const cors = require('cors')

const userRoutes = require('./routes/userRoutes')
const interactionRoutes = require('./routes/interactionRoutes')

const app = express()
app.use(cors())

app.use('/users', userRoutes)

app.use('/interactions', interactionRoutes)

const PORT = 3001

app.listen(PORT, () => {
    console.log( `Users API rodando em http://localhost:${PORT}` )
})