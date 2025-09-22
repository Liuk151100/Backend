import axios from "./axios";

export async function getAllPost() {
    try {
        const response = await axios.get('/posts')
        //console.log(response.data)
        return response.data
    } catch (error) {
        console.log(error);
    }
}

export async function getSinglePost(id) {
    try {
        const response = await axios.get(`/posts/${id}`)
        console.log(response)
        return response.data    
    } catch (error) {
        console.log(error);
    }
}

export async function createSinglePost(newPost) {
    try {
        const response = await axios.post("/posts/",newPost)
        console.log(response)
        return response.data    
    } catch (error) {
        console.log(error);
    }
}

export async function modifySinglePost(id,modifPost) {
    try {
        const response = await axios.put(`/posts/${id}`,modifPost)
        console.log(response)
        return response.data    
    } catch (error) {
        console.log(error);
    }
}

