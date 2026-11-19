class ContextBuilder {

    build(users, songs) {

        const ages = users.map( user => user.age )

        const minAge = Math.min(...ages)

        const maxAge = Math.max(...ages)

        return {
            users,
            songs,
            minAge,
            maxAge
        }

    }

}

module.exports = ContextBuilder