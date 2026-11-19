const express = require('express')
const cors = require('cors')

// Teste para ver os vetores
// const TrainingService = require('./training/TrainingService')
// const training = new TrainingService()
// training
//     .buildDataset()
//     .then(dataset => {
//         console.log( 'XS:', dataset.xs.length )
//         console.log( 'YS:', dataset.ys.length )
//     }).catch(console.error)
// Teste para ver os vetores

// Teste Treinamento
// const TrainingService = require('./training/TrainingService')
// const training = new TrainingService()
// training.train()
// Teste Treinamento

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
