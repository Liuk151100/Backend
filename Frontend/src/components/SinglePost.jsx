import { Card, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import styles from "./SinglePost.module.css";

// Importa Bootstrap Icons (da index.html oppure via npm)
import "bootstrap-icons/font/bootstrap-icons.css";

function SinglePost({ post, withLink, large, showActions }) {

  showActions = true
  return (
    <Card
      className={`h-100 border-0 shadow-sm overflow-hidden ${styles.hoverScale} ${large ? styles.largeCard : ""
        }`}
    >
      <div className="d-flex flex-column h-100">
        {/* Immagine */}
        <Card.Img
          variant="top"
          src={post.copertina}
          alt={post.titolo}
          className={styles.cardImage}
        />

        {/* Corpo */}
        <Card.Body className="d-flex flex-column justify-content-between">
          <div>
            <Card.Subtitle className="mb-2 text-muted small">
              {post.categoria}
            </Card.Subtitle>
            <Card.Title className="fw-bold fs-5">{post.titolo}</Card.Title>
            <Card.Text className="text-secondary small mt-2">
              {post.contenuto.length > 120
                ? post.contenuto.substring(0, 120) + "..."
                : post.contenuto}
            </Card.Text>
          </div>

          <div className="d-flex justify-content-between align-items-center mt-3">
            <div className="text-muted small">
              {post.autore} · ⏱️ {post.tempoDiLettura.valore}{" "}
              {post.tempoDiLettura.unità}
            </div>

            {/* Pulsanti Azione (solo se showActions === true) */}
            {showActions && (
              <div className="d-flex gap-2">
                <Link
                  variant="outline-primary"
                  size="md"
                  title="Modifica"
                  to={`/ModifyPost/${post._id}`}
                >
                  <i className="bi bi-pencil"></i>
                </Link>
                <Link
                  variant="outline-danger"
                  size="md"
                  title="Elimina"
                  to={() => console.log("Elimina post", post._id)}
                >
                  <i className="bi bi-trash"></i>
                </Link>
              </div>
            )}
          </div>
        </Card.Body>

        {!withLink && (
          <Card.Footer className="bg-transparent border-0">
            <Link
              to={`/posts/${post._id}`}
              className="text-decoration-none fw-semibold text-primary"
            >
              Leggi di più →
            </Link>
          </Card.Footer>
        )}
      </div>
    </Card>
  );
}

export default SinglePost;