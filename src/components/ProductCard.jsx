import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <Card className="h-100">
      <Card.Img
        variant="top"
        src={product.image}
        alt={product.title}
        style={{ objectFit: "contain", height: "200px", padding: "1rem" }}
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title style={{ fontSize: "0.95rem" }}>{product.title}</Card.Title>
        <Card.Text className="fw-bold mb-2">${product.price}</Card.Text>
        <div className="mt-auto">
          <Button as={Link} to={`/products/${product.id}`} variant="primary">
            View Details
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
