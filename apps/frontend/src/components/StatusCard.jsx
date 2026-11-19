function StatusCard({ status }) {

    return (
        <div className="card">

            <h3>Status Modelo</h3>

            <p>
                Treinado:
                {status.trained
                    ? ' Sim'
                    : ' Não'}
            </p>

            <p>
                Último treino:
                {
                    status.lastTraining ??
                    'Nunca'
                }
            </p>

        </div>
    )
}

export default StatusCard