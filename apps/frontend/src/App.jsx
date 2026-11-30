import {
    useEffect,
    useState
} from 'react'

import Dashboard
    from './components/Dashboard'

import { socket }
    from './services/socket'

import {
    api,
    usersApi
}
    from './services/api'

function App() {

    const [users, setUsers] =
        useState([])

    const [
        selectedUser,
        setSelectedUser
    ] = useState(1)

    const [
        recommendations,
        setRecommendations
    ] = useState([])

    const [
        metrics,
        setMetrics
    ] = useState([])

    const [
        status,
        setStatus
    ] = useState({
        trained: false
    })

    useEffect(() => {

        loadUsers()
        loadStatus()
        loadMetrics()

        socket.on(
            'training-update',
            data => {
                console.log('SOCKET RECEBIDO',data)
                setMetrics(current => [
                    ...current,
                    data
                ])

            }
        )

        return () => {
            socket.off(
                'training-update'
            )
        }

    }, [])

    async function loadUsers() {

        const response =
            await usersApi.get(
                '/users'
            )

        setUsers(
            response.data
        )

    }

    async function loadStatus() {

        const response =
            await api.get(
                '/recommend/status'
            )

        setStatus(
            response.data
        )

    }

    async function loadMetrics() {

        const response =
            await api.get(
                '/recommend/metrics'
            )

        setMetrics(
            response.data
        )

    }

    async function train() {

        setMetrics([])

        await api.post(
            '/recommend/train'
        )

        loadStatus()

    }

    async function recommend() {

        try {

            const response =
                await api.get(
                    `/recommend/${selectedUser}`
                )

            console.log(
                'API RESPONSE',
                response.data
            )

            setRecommendations(
                response.data
            )

        } catch (error) {

            console.error(
                'ERRO RECOMMEND',
                error
            )

        }

    }

    return (

        <div className="container">

            <h1>
                🎵 Music AI
            </h1>

            <Dashboard
                users={users}
                metrics={metrics}
                status={status}
                recommendations={recommendations}
                selectedUser={selectedUser}
                setSelectedUser={setSelectedUser}
                onTrain={train}
                onRecommend={recommend}
            />

        </div>

    )

}

export default App