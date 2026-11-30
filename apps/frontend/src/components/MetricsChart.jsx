import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend
} from 'recharts'

function MetricsChart({
    metrics
}) {

    const last =
        metrics.length > 0
            ? metrics[metrics.length - 1]
            : null

    return (

        <div className="card">

            <h3>
                Treinamento
            </h3>

            <div className="stats">

                <div className="card-mini">
                    <strong>Epoch</strong>
                    <div>
                        {last?.epoch ?? '-'}
                    </div>
                </div>

                <div className="card-mini">
                    <strong>Loss</strong>
                    <div>
                        {last?.loss ?? '-'}
                    </div>
                </div>

                <div className="card-mini">
                    <strong>Accuracy</strong>
                    <div>
                        {last?.accuracy ?? '-'}
                    </div>
                </div>

                <div className="card-mini">
                    <strong>Best Accuracy</strong>
                    <div>
                        {last?.bestAccuracy ?? '-'}
                    </div>
                </div>

                <div className="card-mini">
                    <strong>Moving Loss</strong>
                    <div>
                        {last?.movingLoss ?? '-'}
                    </div>
                </div>

            </div>

            <ResponsiveContainer
                width="100%"
                height={350}
            >

                <LineChart
                    data={metrics}
                >

                    <CartesianGrid
                        strokeDasharray="3 3"
                    />

                    <XAxis
                        dataKey="epoch"
                    />

                    <YAxis />

                    <Tooltip />

                    <Legend />

                    <Line
                        type="monotone"
                        dataKey="loss"
                        stroke="#ef4444"
                        strokeWidth={2}
                        name="Loss"
                    />

                    <Line
                        type="monotone"
                        dataKey="accuracy"
                        stroke="#22c55e"
                        strokeWidth={2}
                        name="Accuracy"
                    />

                    <Line
                        type="monotone"
                        dataKey="bestAccuracy"
                        stroke="#2563eb"
                        strokeWidth={2}
                        name="Best Accuracy"
                    />

                    <Line
                        type="monotone"
                        dataKey="movingLoss"
                        stroke="#f59e0b"
                        strokeWidth={2}
                        name="Moving Loss"
                    />

                </LineChart>

            </ResponsiveContainer>

        </div>

    )

}

export default MetricsChart