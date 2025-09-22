import Footer from "./components/Footer"
import Home from "./pages/Home"
import NavBar from "./components/NavBar"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import PostDetail from "./pages/PostDetail"
import AddPost from "./pages/AddPost"
import AuthPages from "./pages/AuthPages"

function App() {


  return (

    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Login" element={<AuthPages />} />
        <Route path="/NewPost" element={<AddPost />} />
        <Route path="/ModifyPost/:id/" element={<AddPost />} />
        <Route path="/posts/:id/" element={<PostDetail/>}/>
      </Routes>
      <Footer />
    </BrowserRouter>

  )
}

export default App
