const express = require('express')
const cors = require('cors')
const http = require('http')
const { Server } = require('socket.io')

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


const SocketManager = require('./socket/SocketManager')
const recommendRoutes = require('./routes/recommendRoutes')

const app = express()

app.use(cors())
app.use('/recommend', recommendRoutes)

const server = http.createServer(app)
const io = new Server(server, {
        cors: {
            origin: '*'
        }
    })

SocketManager.initialize(io)

server.listen(3003, () => {
    console.log(
        'Recommender API rodando na porta 3003'
    )
})
