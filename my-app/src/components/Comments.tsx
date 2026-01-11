import {useState, useEffect} from 'react'

type CommentState = {
    postId: number
    id: number
    name: string
    email: string
    body: string
}





const Comments = ({ postId }: { postId: number }) => {

const [comments, setComments] = useState<CommentState[]>([])

    const fetchComments = async () => {
        try {
            const response = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`)
            const commentsJson = await response.json()
            setComments(commentsJson)
        } catch (err) {
            console.log({ err })
        }
    }

    useEffect(() => {
        fetchComments()
    }, [postId])


    return <>
    {comments.map((comment, index) =>
            <div key={comment.id}>
                <p>
                    <strong>comment</strong>: {comment.body}
                    </p>
            </div>)
        }
    </>
}
export default Comments