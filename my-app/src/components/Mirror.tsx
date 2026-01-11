import { useState } from 'react'

const Mirror = () => {

    const [text, setText] = useState('')

    return <>
        <input type="text" value={text} onChange={(event) => { setText(event.target.value) }} placeholder="הזן טקסט בבקשה" />
        <p>{text}</p>
    </>
}

export default Mirror