import { Button, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

function Home() {
  return (
    <Row className="align-items-center">
      <Col md={6}>
        <h1>Welcome to My Somewhat FakeStore</h1>
        <p>
          This is a demo e-commerce app built with React, React Router,
          FakeStoreAPI, Axios, and React Bootstrap. You can browse products,
          view details, and simulate adding, editing, and deleting products.
        </p>
        <Button as={Link} to="/products" variant="primary">
          View Products
        </Button>
      </Col>
    </Row>
  );
}

export default Home;
