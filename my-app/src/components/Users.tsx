import { useState, useEffect } from 'react'

type User = {
    userName: string
    name: string
    email: string
}
const Users = () => {
    const [users, setUsers] = useState<User[]>([])
    const fetchUsers = async () => {
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/users')
            const usersJson = await response.json()
            setUsers(usersJson)
        } catch (err) {
            console.log({ err })
        }
    }


    useEffect(() => {
        fetchUsers()
    }, [])
    return <>
        {users.map((user, index) =>
            <div key={'user_' + index}>
                <h2>Name: {user.name}</h2>
                <p>Email: {user.email}</p>
            </div>)
        }
    </>
}
export default Users
