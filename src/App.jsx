import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Modal, Button, Form } from "react-bootstrap";
import "./App.css";

function App() {
  const [show, setShow] = useState(false);
  const [formData, setFormData] = useState(null);

  // Modal control
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    setFormData({ name, email });
    handleClose();
  };

  return (
    <div className="app-container d-flex flex-column align-items-center justify-content-center min-vh-100">
      {/* Open Modal Button */}
      <Button variant="primary" onClick={handleShow}>
        Open Modal
      </Button>

      {/* Bootstrap Modal */}
      <Modal show={show} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Enter Your Details</Modal.Title>
        </Modal.Header>
        <Modal.Body className="">
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="name">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                placeholder="Enter your name"
                required
              />
            </Form.Group>
            <Form.Group className="mb-3 " controlId="email">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                placeholder="Enter your email"
                required
              />
            </Form.Group>
            <Button variant="success" type="submit" className="w-100">
              Submit
            </Button>
          </Form>
        </Modal.Body>
      </Modal>

      {/* Submitted Data */}
      {formData && (
        <div className="result-box mt-4 p-3 rounded shadow bg-info text-center">
          <h5 className="fw-bold">Submitted Data</h5>
          <p className="mb-1">Name: {formData.name}</p>
          <p className="mb-0">Email: {formData.email}</p>
        </div>
      )}
    </div>
  );
}

export default App;
