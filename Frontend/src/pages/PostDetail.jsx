import { useParams } from "react-router"
import { getSinglePost } from "../../data/post"
import SinglePost from "../components/SinglePost"
import { useState } from "react"
import { useEffect } from "react"

function PostDetail() {

    const { id } = useParams()
    const [post, setPost] = useState()

    useEffect(() => {
        getPost()
    }, [id])

    async function getPost() {
        const resultSinglePost = await getSinglePost(id)
        setPost(resultSinglePost)
    }

    return (
        <>
        { post &&
        <SinglePost post={post} withLink/>
        }
        </>
    )
}

export default PostDetail