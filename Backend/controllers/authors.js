import mongoose from "mongoose"
import Author from "../models/Author.js"

export async function getAll(request, response) {
    try {
        const authors = await Author.find()
        response.status(200).json(authors)
    } catch (error) {
        response.status(500).json({ message: "Errore nel recupero degli autori", error })
    }
}

export async function createAuthors(request, response) {
    try {
        //response.status(200).json(request.body)
        const { nome, cognome, email, dataDiNascita, avatar } = request.body
        if (!nome || !cognome || !email || !dataDiNascita) {
            return response.status(400).json({ message: "I campi nome, cognome, email e data DiNascita sono obbligatori" })
        }
        const newAuthor = new Author({ nome, cognome, email, dataDiNascita, avatar })
        const authorSaved = await newAuthor.save()
        response.status(201).json(authorSaved)
    } catch (error) {
        if (error.code === 11000) {
            return response.status(400).json({ message: "Email già esistente" })
        }
        response.status(500).json({ message: "Errore nella creazione degli autori", error })
    }

}

export async function get(request, response) {
    try {
        const { id } = request.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return response.status(400).json({ message: "Id non valido" })
        }
        const author = await Author.findById(id)
        if (!author) {
            response.status(404).json({ message: "Autore non trovato" })

        }
        response.status(200).json(author)

    } catch (error) {
        response.status(500).json({ message: "Errore nel recupero del singolo autore", error })
    }
}

export async function put(request, response) {
    try {
        const { id } = request.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return response.status(400).json({ message: "Id non valido" })
        }
        const { nome, cognome, email, dataDiNascita, avatar } = request.body
        if (!nome || !cognome || !email || !dataDiNascita) {
            return response.status(400).json({ message: "I campi nome, cognome, email e data DiNascita sono obbligatori" })
        }
        const updatedAuthor = await Author.findByIdAndUpdate(
            id,
            {
                nome, cognome, email, dataDiNascita, avatar
            },

            { new: true }
        )
        if (!updatedAuthor) {
            response.status(404).json({ message: "Autore non trovato" })

        }
        response.status(200).json(updatedAuthor)

    } catch (error) {
        response.status(500).json({ message: "Errore nella modifica del singolo autore", error })
    }
}

export async function deleteAuthor(request, response) {
    try {
        const { id } = request.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return response.status(400).json({ message: "Id non valido" })
        }
        const deletedAuthor = await Author.findByIdAndDelete(id)
        if (!deletedAuthor) {
            response.status(404).json({ message: "Autore non trovato" })

        }
        response.status(200).json("Autore eliminato")
    } catch (error) {
        response.status(500).json({ message: "Errore nella cancellazione del singolo autore", error })
    }
}
