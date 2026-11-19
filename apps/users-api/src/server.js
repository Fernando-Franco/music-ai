const express = require('express')
const cors = require('cors')

const userRoutes = require('./routes/userRoutes')

const app = express()

app.use(cors())

app.use('/users', userRoutes)

const PORT = 3001

app.listen(PORT, () => {

    console.log(
        `Users API rodando em http://localhost:${PORT}`
    )

})