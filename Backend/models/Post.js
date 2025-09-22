import mongoose, { Schema } from "mongoose";

const PostSchema = new Schema({
    categoria: { type: String, required: true },
    titolo: { type: String, required: true },
    copertina: { type: String, required: false },
    tempoDiLettura: {
        valore: { type: Number, required: true },
        unità: { type: String, required: true }
    },
    autore: { type: String, required: true },
    contenuto: { type: String, required: true }
})

const Post = mongoose.model("Post", PostSchema)

export default Post