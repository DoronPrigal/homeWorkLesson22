import { useState } from 'react'
import User from './User'
import Comments from './Comments'


const Post = ({ postData }: any) => {

    const [state, setState] = useState(false)

    return <div className="post">
        <h3 className="title">{postData.title}</h3>
        <button onClick={() => {
            setState(!state)
        }}>
            {state === true ? 'Hide' : 'Show'}
        </button>

        <div>{state === true ? postData.body : ''}</div>

        <User userId={postData.userId} />
        <Comments postId={postData.id} />

    </div>
}

export default Post