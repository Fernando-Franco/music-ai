const fs = require('fs')
const path = require('path')
const csv = require('csv-parser')

class MetricsService {

    async getMetrics() {
        const metrics = []
        const filePath = path.resolve(
            __dirname,
            '../../../../data/training-history.csv'
        )

        return new Promise((resolve, reject) => {

            fs.createReadStream(filePath)
                .pipe(csv())
                .on('data', row => {
                    metrics.push({
                        epoch: Number(row.epoch),
                        loss: Number(row.loss),
                        accuracy: Number(row.accuracy)
                    })

                })
                .on('end', () => { resolve(metrics) })
                .on('error', reject)
        })
    }
}

module.exports = MetricsService