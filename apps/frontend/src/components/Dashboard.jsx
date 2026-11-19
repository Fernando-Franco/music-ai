import UsersSelect from './UsersSelect'
import MetricsChart from './MetricsChart'
import Recommendations from './Recommendations'
import StatusCard from './StatusCard'

function Dashboard(props) {

    return (
        <>

            <div className="topbar">

                <button
                    onClick={
                        props.onTrain
                    }
                >
                    Treinar Modelo
                </button>

                <button
                    onClick={
                        props.onRecommend
                    }
                >
                    Recomendar
                </button>

            </div>

            <UsersSelect
                users={props.users}
                value={props.selectedUser}
                onChange={
                    props.setSelectedUser
                }
            />

            <StatusCard
                status={props.status}
            />

            <MetricsChart
                metrics={props.metrics}
            />

            <Recommendations
                songs={
                    props.recommendations
                }
            />

        </>
    )

}

export default Dashboard