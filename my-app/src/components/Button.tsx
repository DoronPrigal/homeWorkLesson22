import { useState } from 'react'

const Button = () => {
    const [state, setState] = useState(true)

    return <>
        <button onClick={() => {
            setState(!state)
        }}>

        { state === true ? 'OFF' : 'ON' }
        
        </button>
    </>
}

export default Button