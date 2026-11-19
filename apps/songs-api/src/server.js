const express = require('express')
const cors = require('cors')

const songRoutes = require('./routes/songRoutes')

const app = express()

app.use(cors())

app.use('/songs', songRoutes)

const PORT = 3002

app.listen(
    PORT,
    () => {

        console.log(
            `Songs API rodando em http://localhost:${PORT}`
        )

    }
)