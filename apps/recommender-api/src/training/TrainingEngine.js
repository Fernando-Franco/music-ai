const tf = require('@tensorflow/tfjs-node')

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

        await model.fit( xs, ys, {
                epochs: 30,
                callbacks: {
                    onEpochEnd:
                        ( epoch, logs ) => {
                            console.log( `Epoch ${ epoch + 1 }` )
                            console.log( 'Loss:', logs.loss )
                            console.log( 'Accuracy:', logs.acc )
                        }
                }
            }
        )

        return model
    }

}

module.exports = TrainingEngine