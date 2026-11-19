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

        await model.fit(xs, ys, {
            epochs: 30,
            callbacks: {
                onEpochEnd:
                    (epoch, logs) => {
                        console.log('SALVANDO CSV')
                        logger.save(epoch + 1, logs.loss, logs.acc)

                        SocketManager.emitTraining({
                            epoch: epoch + 1,
                            loss: logs.loss,
                            accuracy:
                                logs.acc ??
                                logs.accuracy
                        })

                        console.log(`Epoch ${epoch + 1}`)
                        console.log('Loss:', logs.loss)
                        console.log('Accuracy:', logs.acc)
                    }

            }
        }
        )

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