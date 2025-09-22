import mongoose, { Schema } from "mongoose";

const AuthorSchema = new Schema({
    nome: { type: String, required: true },
    cognome: { type: String, required: true },
    email: {
        type: String,
        required: true,
        unique: true, // duplicati non accettati
        lowercase: true, // converte il testo in minuscolo
        trim: true,
        match: [
            /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,4})+$/,
            'Please fill a valid email address',
        ], // validazione dell'input attraverso una RegEx
    },
    dataDiNascita: { type: String, required: true },
    avatar: { type: String, required: false },
     password: {
        type: String,
        select: false, // non include la password di default nelle risposte
    },
    profile: {
        type: {
            path: String,
            filename: String,
        },
    },
    googleId: String,
    facebookId: String,

})

const Author = mongoose.model("Author", AuthorSchema)

export default Author
