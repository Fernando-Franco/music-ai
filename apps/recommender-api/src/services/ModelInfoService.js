const fs = require('fs')
const path = require('path')

class ModelInfoService {

    constructor() {
        this.filePath = path.resolve(
            __dirname,
            '../../../../data/model-info.json'
        )
    }

    read() {
        return JSON.parse(
            fs.readFileSync(
                this.filePath,
                'utf-8'
            )
        )
    }

    write(data) {
        fs.writeFileSync(
            this.filePath,
            JSON.stringify(
                data,
                null,
                2
            )
        )
    }
}

module.exports = ModelInfoService