class SocketManager {

    constructor() {
        this.io = null
    }

    initialize(io) {
        this.io = io
    }

    emitTraining(data) {

        if (!this.io)
            return

        this.io.emit('training-update',data)

        console.log('EVENTO ENVIADO:', data )
    }
}

module.exports = new SocketManager()