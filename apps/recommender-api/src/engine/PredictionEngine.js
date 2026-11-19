const tf = require('@tensorflow/tfjs-node')

class PredictionEngine {

    predict({ model, userVector, songVector }) {
        const input = tf.tensor2d([
            [
                ...userVector,
                ...songVector
            ]
        ])

        const prediction = model.predict(input)
        return prediction.dataSync()[0]
    }
}

module.exports = PredictionEngine