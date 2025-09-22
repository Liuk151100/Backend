import { useEffect, useState } from "react"
import { Button, Container, Form } from "react-bootstrap"
import { createSinglePost, modifySinglePost } from "../../data/post"
import { useParams } from "react-router-dom"
import axios from "../../data/axios";

function AddPost() {

    const { id } = useParams() //prendo l'id dai parametri
    const isModify = !!id // doppia negazione mi serve per settare isModify a 1 quando è presente un id tra i parametri
    console.log(isModify)
    const [datiForm, setDatiForm] = useState({
        categoria: "",
        titolo: "",
        tempoDiLettura: {
            valore: "",
            unità: ""
        },
        autore: "",
        contenuto: ""
    })

    async function getPostModify() {
        try {
            console.log("sono nella get")
            console.log(id)
            const post = await axios.get(`/posts/${id}`);
            console.log(post)
            setDatiForm({
                ...post.data,
                categoria: post.data.categoria,
                titolo: post.data.titolo,
                tempoDiLettura: {
                    ...post.data.tempoDiLettura,
                    valore: post.data.tempoDiLettura.valore,
                    unità: post.data.tempoDiLettura.unità
                },
                autore: post.data.autore,
                contenuto: post.data.contenuto
            })
        } catch (e) {
            console.log(e)
            console.log("Errore nella fetch di ricerca del post")
        }
    }

    useEffect(() => {
        if (isModify && id) {
            getPostModify()
        }
    }, [isModify, id])


    const handleChange = (e) => {
        if (e.target.name === "valore" || e.target.name === "unità") {
            setDatiForm({
                ...datiForm,
                tempoDiLettura: {
                    ...datiForm.tempoDiLettura,
                    [e.target.name]: e.target.value
                }
            })
        } else {
            setDatiForm({
                ...datiForm,
                [e.target.name]: e.target.value
            })
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        let result
        isModify ? result = await modifySinglePost(id, datiForm) : result = await createSinglePost(datiForm)
        console.log(result)


        if (copertina) {
            const fData = new FormData();
            fData.append("copertina", copertina)
            const idPost = result._id;
            const resCover = await axios.patch(`posts/${idPost}/cover`, fData, {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            })
            console.log("sono nell'if")
        }


    }

    const [copertina, setCopertina] = useState()
    const addCopert = async (e) => {

        setCopertina(e.target.files[0])
    }

    return (
        <Container>
            <Form>
                <Form.Group className="mb-3">
                    <Form.Label>Categoria</Form.Label>
                    <Form.Control
                        name="categoria"
                        placeholder="Inserisci la categoria"
                        value={datiForm.categoria}
                        onChange={handleChange} />
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label>Titolo</Form.Label>
                    <Form.Control
                        name="titolo"
                        placeholder="Inserisci il titolo"
                        value={datiForm.titolo}
                        onChange={handleChange} />
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label>Copertina</Form.Label>
                    <Form.Control
                        name="copertina"
                        type="file"
                        onChange={addCopert} />
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label>Valore tempo di lettura</Form.Label>
                    <Form.Control
                        name="valore"
                        placeholder="Inserisci il valore del tempo di lettura"
                        value={datiForm.tempoDiLettura.valore}
                        onChange={handleChange} />
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label>Unità di misura per tempo di lettura</Form.Label>
                    <Form.Control
                        name="unità"
                        placeholder="Inserisci l'unità di misura per tempo di lettura"
                        value={datiForm.tempoDiLettura.unità}
                        onChange={handleChange} />
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label>Autore</Form.Label>
                    <Form.Control
                        name="autore"
                        placeholder="Inserisci il nome dell'autore"
                        value={datiForm.autore}
                        onChange={handleChange} />
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label>Contenuto</Form.Label>
                    <Form.Control
                        name="contenuto"
                        placeholder="Inserisci il contenuto"
                        value={datiForm.contenuto}
                        onChange={handleChange} />
                </Form.Group>
                <Button onClick={handleSubmit}>Crea Post</Button>
            </Form>
        </Container>
    )
}

export default AddPost