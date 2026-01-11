import Child from './Child'
import { useState } from 'react'
const Parent = () => {
    const [userName, setUsername] = useState('')

    return <>
        <h3>Parent</h3>
        <input type="text" placeholder='Set Username...' value={userName} onChange={(event) => { setUsername(event?.target.value) }} />
        <Child userName={userName} />
    </>
}

export default Parent