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

    return (

        <div className="card">

            <h3>
                Treinamento
            </h3>

            <ResponsiveContainer
                width="100%"
                height={300}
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
                    />

                    <Line
                        type="monotone"
                        dataKey="accuracy"
                        stroke="#22c55e"
                    />

                </LineChart>

            </ResponsiveContainer>

        </div>

    )

}

export default MetricsChart