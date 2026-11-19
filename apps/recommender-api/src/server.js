const express = require('express')
const cors = require('cors')

const recommendRoutes =
    require('./routes/recommendRoutes')

const app = express()

app.use(cors())
app.use('/recommend', recommendRoutes)

app.listen(3003, () => {
    console.log(
        'Recommender API rodando na porta 3003'
    )
})