const tf = require('@tensorflow/tfjs-node')
const MetricLogger = require('./MetricLogger')
const path = require('path')
const SocketManager = require('../socket/SocketManager')

class TrainingEngine {

    async train(dataset) {

        const xs = tf.tensor2d(dataset.xs)
        const ys = tf.tensor2d(dataset.ys)

        /**
         * ====================================================
         * Rede Neural
         * ====================================================
         *
         * Entrada:
         * 7 features
         *
         * Saída:
         * liked = 0 ou 1
         */
        const model = tf.sequential()

        model.add(
            tf.layers.dense({
                inputShape: [7],
                units: 16,
                activation: 'relu'
            })
        )

        model.add(
            tf.layers.dense({
                units: 8,
                activation: 'relu'
            })
        )

        model.add(
            tf.layers.dense({
                units: 1,
                activation: 'sigmoid'
            })
        )

        model.compile({
            optimizer: tf.train.adam(0.01),
            loss: 'binaryCrossentropy',
            metrics: ['accuracy']
        })

        console.log('LIMPANDO CSV')
        const logger = new MetricLogger()
        logger.clear()

        let bestAccuracy = 0
        const losses = []
        await model.fit(xs, ys, {
            epochs: 30,
            callbacks: {
                onEpochEnd: (epoch,logs) => {

                    console.log('LOGS:',logs)
                    const accuracy =  Number((logs.acc ?? logs.accuracy ?? 0 ).toFixed(4))

                    bestAccuracy = Math.max( bestAccuracy, accuracy )
                    losses.push( logs.loss )

                    const movingLoss = losses.reduce( (acc, current) => acc + current,  0 ) / losses.length
                    logger.save( epoch + 1, logs.loss, accuracy )

                    SocketManager.emitTraining({
                        epoch: epoch + 1,
                        loss: Number( logs.loss.toFixed(4) ),
                        accuracy: Number( accuracy.toFixed(4) ),
                        bestAccuracy: Number( bestAccuracy.toFixed(4) ),
                        movingLoss: Number( movingLoss.toFixed(4) )
                    })
                }
            }
        })

        return model
    }

    async saveModel(model) {
        const modelPath = path.resolve(
            __dirname,
            '../../models/recommender-model'
        )

        await model.save(`file://${modelPath}`)
    }

    async loadModel() {
        const modelPath = path.resolve(
            __dirname,
            '../../models/recommender-model/model.json'
        )

        return tf.loadLayersModel(`file://${modelPath}`)
    }
}

module.exports = TrainingEngine