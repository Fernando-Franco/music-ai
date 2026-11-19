const fs = require('fs')
const path = require('path')

class MetricLogger {

    constructor() {
        this.filePath = path.resolve(
            __dirname,
            '../../../../data/training-history.csv'
        )
    }

    clear() {
        fs.writeFileSync(
            this.filePath,
            'epoch,loss,accuracy\n'
        )
    }

    save(epoch, loss, accuracy) {
        fs.appendFileSync(
            this.filePath,
            `${epoch},${loss},${accuracy}\n`
        )
    }
}

module.exports = MetricLogger