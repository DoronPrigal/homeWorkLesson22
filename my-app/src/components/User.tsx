import {useState, useEffect} from 'react'

const User = ({userId}:any) => {

const [user, setUser] = useState({})

    const fetchUser = async() => {
        try{
            const response = await fetch('https://jsonplaceholder.typicode.com/users/'+userId)
            const userData = await response.json()
            setUser(userData)
        } catch(err) {
            console.log({err})
        }
    }

    useEffect(()=>{
        fetchUser()
    },[])

    return <div className='user'>
        <h5>Email: {user.email}</h5>
        <h5>ID: {user.id}</h5>
    </div>
}

export default User