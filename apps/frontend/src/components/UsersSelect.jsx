function UsersSelect({
    users,
    value,
    onChange
}) {

    return (
        <select
            value={value}
            onChange={e =>
                onChange(
                    Number(
                        e.target.value
                    )
                )
            }
        >

            {users.map(user => (

                <option
                    key={user.id}
                    value={user.id}
                >
                    {user.name}
                </option>

            ))}

        </select>
    )
}

export default UsersSelect