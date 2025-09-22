import mongoose from "mongoose"
import Post from "../models/Post.js"

export async function getAllPost(request, response) {
    try {
        const posts = await Post.find()
        response.status(200).json(posts)
    } catch (error) {
        response.status(500).json({ message: "Errore nel recupero degi post", error })
    }
}

export async function createPost(request, response) {
    try {
        //response.status(200).json(request.body)
        const { categoria, titolo, copertina, tempoDiLettura, autore, contenuto } = request.body
        if (!categoria || !titolo /*|| !copertina*/ || !tempoDiLettura || !autore || !contenuto) {
            return response.status(400).json({ message: "I campi categoria, copertina, tempoDiLettura autore e contenuto sono obbligatori" })
        }
        const newPost = new Post({ categoria, titolo, copertina, tempoDiLettura, autore, contenuto })
        const postSaved = await newPost.save()
        response.status(201).json(postSaved)
    } catch (error) {
        response.status(500).json({ message: "Errore nella creazione del post", error })
    }

}

export async function getPost(request, response) {
    try {
        console.log("sono nella getPost")
        const { id } = request.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return response.status(400).json({ message: "Id non valido" })
        }
        const post = await Post.findById(id)
        if (!post) {
            response.status(404).json({ message: "Post non trovato" })

        }
        response.status(200).json(post)

    } catch (error) {
        response.status(500).json({ message: "Errore nel recupero del singolo post", error })
    }
}

export async function putPost(request, response) {
    try {
        const { id } = request.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return response.status(400).json({ message: "Id non valido" })
        }
        const { categoria, titolo, copertina, tempoDiLettura, autore, contenuto } = request.body
        if (!categoria || !titolo || !copertina || !tempoDiLettura || !autore || !contenuto) {
            return response.status(400).json({ message: "I campi categoria, copertina, tempoDiLettura autore e contenuto sono obbligatori" })
        }
        const updatedPost = await Post.findByIdAndUpdate(
            id,
            {
                categoria, titolo, copertina, tempoDiLettura, autore, contenuto
            },

            { new: true }
        )
        if (!updatedPost) {
            response.status(404).json({ message: "Post non trovato" })

        }
        response.status(200).json(updatedPost)

    } catch (error) {
        response.status(500).json({ message: "Errore nella modifica del singolo post", error })
    }
}

export async function deletePost(request, response) {
    try {
        const { id } = request.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return response.status(400).json({ message: "Id non valido" })
        }
        const deletedPost = await Post.findByIdAndDelete(id)
        if (!deletedPost) {
            response.status(404).json({ message: "Post non trovato" })

        }
        response.status(200).json("Post eliminato")
    } catch (error) {
        response.status(500).json({ message: "Errore nella cancellazione del singolo post", error })
    }
}

export async function modifyCopertina(request, response) {
    try {
        const filePath = request.file.path
        const { id } = request.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return response.status(400).json({ message: "Id non valido" })
        }
        const updateCopertinaPost = await Post.findByIdAndUpdate(id, { copertina: filePath }, { new: true })
        if (!updateCopertinaPost) {
            response.status(404).json({ message: "Post non trovato" })

        }
        response.status(200).json("Copertina modificata")
    } catch (error) {
        response.status(500).json({ message: "Errore nella modifica della copertina del post", error })
    }
}
