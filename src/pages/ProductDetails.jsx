import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Row, Col, Button, Alert, Modal, Badge } from "react-bootstrap";
import { api } from "../api";
import LoadingSpinner from "../components/LoadingSpinner.jsx";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/products/${id}`);
        setProduct(response.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load product. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleDelete = async () => {
    try {
      setDeleting(true);
      setDeleteError("");
      await api.delete(`/products/${id}`);
      navigate("/products");
    } catch (err) {
      console.error(err);
      setDeleteError("Failed to delete product. Please try again.");
    } finally {
      setDeleting(false);
      setShowDeleteModal(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <Alert variant="danger">{error}</Alert>;
  if (!product) return <Alert variant="warning">Product not found.</Alert>;

  return (
    <>
      <Row className="mb-3">
        <Col md={5} className="text-center">
          <img
            src={product.image}
            alt={product.title}
            style={{ maxHeight: "350px", objectFit: "contain" }}
            className="img-fluid"
          />
        </Col>
        <Col md={7}>
          <h2>{product.title}</h2>
          <p>
            <Badge bg="secondary" className="me-2">
              {product.category}
            </Badge>
          </p>
          <h4 className="text-success mb-3">${product.price}</h4>
          <p>{product.description}</p>

          {message && <Alert variant="success">{message}</Alert>}
          {deleteError && <Alert variant="danger">{deleteError}</Alert>}

          <div className="d-flex gap-2 mt-3 flex-wrap">
            <Button
              variant="success"
              onClick={() => setMessage("Added to cart (demo only).")}
            >
              Add to Cart (demo)
            </Button>

            <Button
              as={Link}
              to={`/edit-product/${product.id}`}
              variant="warning"
            >
              Edit Product
            </Button>

            <Button variant="danger" onClick={() => setShowDeleteModal(true)}>
              Delete Product
            </Button>

            <Button variant="secondary" onClick={() => navigate("/products")}>
              Back to Products
            </Button>
          </div>
        </Col>
      </Row>

      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete this product? This is a demo API, so
          the deletion will appear successful but will not persist.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDelete} disabled={deleting}>
            {deleting ? "Deleting..." : "Delete"}
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default ProductDetails;
