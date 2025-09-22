import express from "express"
import { createPost, deletePost, getAllPost, getPost, modifyCopertina, putPost } from "../controllers/posts.js"
import uploadCloudinary from "../uploadCloudinary.js"


const postRouter = express.Router()
postRouter.get("/", getAllPost)

postRouter.patch("/:id/cover",uploadCloudinary.single("copertina"), modifyCopertina)

postRouter.post("/", createPost)

postRouter.get("/:id", getPost)

postRouter.put("/:id", putPost)

postRouter.delete("/:id", deletePost)

export default postRouter