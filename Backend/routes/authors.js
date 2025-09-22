import express from "express"
import { createAuthors, deleteAuthor, get, getAll, put } from "../controllers/authors.js"

const authorsRouter = express.Router()
authorsRouter.get("/", getAll)

authorsRouter.post("/", createAuthors)

authorsRouter.get("/:id", get)

authorsRouter.put("/:id", put)

authorsRouter.delete("/:id", deleteAuthor)

export default authorsRouter