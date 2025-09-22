import { useState, useEffect } from "react";
import { getAllPost } from "../../data/post";
import { Col, Container, Row } from "react-bootstrap";
import SinglePost from "../components/SinglePost";

function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    getPosts();
  }, []);

  async function getPosts() {
    const resultPosts = await getAllPost();
    setPosts(resultPosts);
  }

  return (
    <Container className="my-5">
      <h2 className="mb-5 text-center">Ultimi articoli</h2>
      <Row xs={1} md={1} lg={1} className="g-5">
        {posts.map((post) => (
          <Col key={post._id}>
            <SinglePost post={post} large />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Home;