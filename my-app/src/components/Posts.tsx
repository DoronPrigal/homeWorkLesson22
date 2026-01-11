import { useState, useEffect } from 'react'

import Post from './Post'

type PostState = {
    id: number
    userId: number
    title: string
    body: string
}

const Posts = () => {

    const [posts, setPosts] = useState<PostState[]>([])

    const fetchPosts = async () => {
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/posts')
            const postsJson = await response.json()
            setPosts(postsJson)
        } catch (err) {
            console.log({ err })
        }
    }

    useEffect(() => {
        fetchPosts()
    }, [])


    return <div id='posts'>
        {posts.map((postData) => {
             return <Post key={postData.id} postData={postData}/>
        })}
    </div>
}
export default Posts