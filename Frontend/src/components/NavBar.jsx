import { Navbar, Container, Nav, Button, Dropdown } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useState } from "react";

function NavBar() {
  // Stato fittizio per gestire login (poi lo sostituirai con il tuo contesto/autenticazione reale)
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const user = { name: "Luca" }; // esempio utente

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  return (
    <Navbar expand="lg" bg="light" className="shadow-sm">
      <Container>
        {/* Brand */}
        <Navbar.Brand as={Link} to="/" className="fw-bold fs-4 text-primary">
          Strive Blog
        </Navbar.Brand>

        {/* Toggle per mobile */}
        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          {/* Nav sinistra */}
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/NewPost" className="fw-semibold">
              Create Post
            </Nav.Link>
          </Nav>

          {/* Nav destra → gestione login */}
          <Nav>
            {!isLoggedIn ? (
              <Button
                variant="outline-primary"
                as={Link}
                to="/Login"
                className="px-3 fw-semibold"
              >
                Login
              </Button>
            ) : (
              <Dropdown align="end">
                <Dropdown.Toggle
                  variant="outline-secondary"
                  id="dropdown-user"
                  className="d-flex align-items-center gap-2"
                >
                  <i className="bi bi-person-circle fs-5"></i>
                  <span className="fw-semibold">{user.name}</span>
                </Dropdown.Toggle>

                <Dropdown.Menu>
                  <Dropdown.Item as={Link} to="/profile">
                    Profilo
                  </Dropdown.Item>
                  <Dropdown.Item as={Link} to="/settings">
                    Impostazioni
                  </Dropdown.Item>
                  <Dropdown.Divider />
                  <Dropdown.Item onClick={handleLogout} className="text-danger">
                    <i className="bi bi-box-arrow-right me-2"></i> Logout
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;