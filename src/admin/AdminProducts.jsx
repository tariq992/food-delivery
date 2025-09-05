import React, { useEffect, useState } from "react";
import styled from "styled-components";
import Modal from "react-modal";
import axios from "axios";
import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
  toggleProduct,
} from "../api/adminProducts";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

Modal.setAppElement("#root");

const AdminProducts = () => {
  const [couponForm, setCouponForm] = useState({
    code: "",
    discountType: "flat", // or 'percentage'
    value: "",
    usageLimit: "",
    expiresAt: "",
  });

  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    oldPrice: "",
    discount: "",
    image: "",
    imageSource: "url", // default to url
    restaurant: "",
    category: "",
  });
  
  const [editId, setEditId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [preview, setPreview] = useState("");

  const fetchAll = async () => {
    try {
      const res = await getProducts();
      setProducts(res.data);
    } catch (err) {
      toast.error("Failed to fetch products");
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const openModal = (product = null) => {
    if (product) {
      setEditId(product._id);
      setForm(product);
      setPreview(product.image);
    } else {
      setEditId(null);
      setForm({
        name: "",
        description: "",
        price: "",
        oldPrice: "",
        discount: "",
        image: "",
        imageSource: "url",
        restaurant: "",
        category: "",
      });
      setPreview("");
    }
    setIsModalOpen(true);
  };

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await axios.post(
        `${process.env.REACT_APP_API_URL}/api/admin/upload`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      setForm({ ...form, image: res.data.imageUrl });
      setPreview(res.data.imageUrl);
    } catch (err) {
      toast.error("Image upload failed");
    }
  };

  const handleSubmit = async () => {
    console.log("Submitting form:", form);

    if (form.imageSource === "url" && !form.image) {
      toast.error("Please provide a valid image URL.");
      return;
    }

    if (form.imageSource === "file" && !form.image) {
      toast.error("Please upload an image file.");
      return;
    }

    try {
      if (editId) {
        await updateProduct(editId, form);
        toast.success("Product updated");
      } else {
        const res = await addProduct(form); // ✅ image now contains the uploaded path
        console.log("Product added response:", res);
        await addProduct(form);
        toast.success("Product added");
      }
      setIsModalOpen(false);
      fetchAll();
    } catch (err) {
      toast.error("Failed to save product");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await deleteProduct(id);
      toast.success("Product deleted");
      fetchAll();
    } catch {
      toast.error("Failed to delete product");
    }
  };

  const handleToggle = async (id) => {
    try {
      await toggleProduct(id);
      toast.success("Availability toggled");
      fetchAll();
    } catch {
      toast.error("Failed to toggle availability");
    }
  };

  const handleAddCoupon = async () => {
    try {
      const token = localStorage.getItem("token"); // or however you store it
      await axios.post(
        `${process.env.REACT_APP_API_URL}/api/admin//create-coupon`,
        couponForm,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success("Coupon created!");
      setCouponForm({
        code: "",
        discountType: "flat",
        value: "",
        usageLimit: "",
        expiresAt: "",
      });
    } catch (err) {
      console.error(err);
      toast.error("Failed to create coupon");
    }
  };

  return (
    <Wrapper>
      <Header>
        <h2>🍔 Admin Product Dashboard</h2>
        <AddBtn onClick={() => openModal()}>➕ Add New Product</AddBtn>
      </Header>

      <ProductGrid>
        {products.map((p) => (
          <Card key={p._id}>
            <img src={p.image} alt={p.name} />
            <h4>{p.name}</h4>
            <p>{p.description}</p>
            <span>💰 ${p.price}</span>
            <small>
              Old: ${p.oldPrice || "N/A"} | Disc: {p.discount || 0}%
            </small>
            <small>📦 Category: {p.category}</small>
            <small>🍽️ Restaurant: {p.restaurant}</small>
            <Status available={p.available}>
              {p.available ? "Available" : "Unavailable"}
            </Status>
            <ActionButtons>
              <button onClick={() => openModal(p)}>✏️</button>
              <button onClick={() => handleDelete(p._id)}>🗑️</button>
              <button onClick={() => handleToggle(p._id)}>
                {p.available ? "❌" : "✅"}
              </button>
            </ActionButtons>
          </Card>
        ))}
      </ProductGrid>

      <Modal
        isOpen={isModalOpen}
        onRequestClose={() => setIsModalOpen(false)}
        style={{
          content: { maxWidth: "600px", margin: "auto", borderRadius: "12px" },
        }}
      >
        <ModalContent>
          <h2>{editId ? "Edit Product" : "Add New Product"}</h2>

          <FormGroup>
            <label>Name</label>
            <Input name="name" value={form.name} onChange={handleInputChange} />
          </FormGroup>

          <FormGroup>
            <label>Description</label>
            <Input
              name="description"
              value={form.description}
              onChange={handleInputChange}
            />
          </FormGroup>

          <FormRow>
            <FormGroup>
              <label>Price</label>
              <Input
                type="number"
                name="price"
                value={form.price}
                onChange={handleInputChange}
              />
            </FormGroup>
            <FormGroup>
              <label>Old Price</label>
              <Input
                type="number"
                name="oldPrice"
                value={form.oldPrice}
                onChange={handleInputChange}
              />
            </FormGroup>
            <FormGroup>
              <label>Discount %</label>
              <Input
                type="number"
                name="discount"
                value={form.discount}
                onChange={handleInputChange}
              />
            </FormGroup>
          </FormRow>

          <FormRow>
            <FormGroup>
              <label>Restaurant</label>
              <Input
                name="restaurant"
                value={form.restaurant}
                onChange={handleInputChange}
              />
            </FormGroup>
            <FormGroup>
              <label>Category</label>
              <Input
                name="category"
                value={form.category}
                onChange={handleInputChange}
              />
            </FormGroup>
          </FormRow>

          <FormGroup>
            <label>Image Source</label>
            <select
              value={form.imageSource}
              onChange={(e) =>
                setForm({ ...form, imageSource: e.target.value, image: "" })
              }
            >
              <option value="url">URL</option>
              <option value="file">Upload</option>
            </select>
          </FormGroup>

          {form.imageSource === "url" && (
            <FormGroup>
              <label>Image URL</label>
              <Input
                name="image"
                value={form.image}
                onChange={handleInputChange}
              />
            </FormGroup>
          )}

          {form.imageSource === "file" && (
            <FormGroup>
              <label>Upload Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
              />
            </FormGroup>
          )}

          {preview && <PreviewImg src={preview} alt="Preview" />}

          <SubmitBtn onClick={handleSubmit}>
            {editId ? "Update Product" : "Add Product"}
          </SubmitBtn>
        </ModalContent>
      </Modal>
      <ModalContent>
        <h2>Create Discount Coupon</h2>
        <FormGroup>
          <label>Code</label>
          <Input
            name="code"
            value={couponForm.code}
            onChange={(e) =>
              setCouponForm({ ...couponForm, code: e.target.value })
            }
          />
        </FormGroup>

        <FormGroup>
          <label>Discount Type</label>
          <select
            value={couponForm.discountType}
            onChange={(e) =>
              setCouponForm({ ...couponForm, discountType: e.target.value })
            }
          >
            <option value="flat">Flat</option>
            <option value="percentage">Percentage</option>
          </select>
        </FormGroup>

        <FormRow>
          <FormGroup>
            <label>Value</label>
            <Input
              type="number"
              name="value"
              value={couponForm.value}
              onChange={(e) =>
                setCouponForm({ ...couponForm, value: e.target.value })
              }
            />
          </FormGroup>

          <FormGroup>
            <label>Usage Limit</label>
            <Input
              type="number"
              name="usageLimit"
              value={couponForm.usageLimit}
              onChange={(e) =>
                setCouponForm({ ...couponForm, usageLimit: e.target.value })
              }
            />
          </FormGroup>

          <FormGroup>
            <label>Expires At</label>
            <Input
              type="date"
              name="expiresAt"
              value={couponForm.expiresAt}
              onChange={(e) =>
                setCouponForm({ ...couponForm, expiresAt: e.target.value })
              }
            />
          </FormGroup>
        </FormRow>

        <SubmitBtn onClick={handleAddCoupon}>Create Coupon</SubmitBtn>
      </ModalContent>
    </Wrapper>
  );
};

export default AdminProducts;

const Wrapper = styled.div`
  padding: 20px;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const AddBtn = styled.button`
  background-color: #28a745;
  color: white;
  padding: 10px 14px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  margin-top: 20px;
`;

const Card = styled.div`
  background: white;
  border-radius: 10px;
  box-shadow: 0 2px 8px #ccc;
  padding: 16px;
  text-align: center;
  img {
    width: 100%;
    height: 140px;
    object-fit: cover;
    border-radius: 6px;
  }
  h4 {
    margin: 10px 0 6px;
  }
`;

const Status = styled.div`
  color: ${({ available }) => (available ? "green" : "red")};
  font-weight: bold;
`;

const ActionButtons = styled.div`
  margin-top: 10px;
  button {
    margin: 0 4px;
    padding: 6px;
    border: none;
    background: #f4f4f4;
    cursor: pointer;
    border-radius: 5px;
  }
`;

const Input = styled.input`
  display: block;
  width: 100%;
  padding: 10px;
  margin: 6px 0;
  border: 1px solid #ccc;
  border-radius: 5px;
`;

const SubmitBtn = styled.button`
  margin-top: 10px;
  background-color: #007bff;
  padding: 10px 14px;
  color: white;
  border: none;
  cursor: pointer;
  border-radius: 5px;
`;

const PreviewImg = styled.img`
  margin-top: 10px;
  width: 100%;
  max-height: 150px;
  object-fit: cover;
  border-radius: 8px;
`;

const ModalContent = styled.div`
  padding: 20px;
  max-height: 80vh;
  overflow-y: auto;

  h2 {
    margin-bottom: 20px;
    color: #2c3e50;
  }
`;

const FormGroup = styled.div`
  margin-bottom: 15px;
  label {
    display: block;
    margin-bottom: 5px;
    font-weight: 600;
  }
`;

const FormRow = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;

  ${FormGroup} {
    flex: 1;
    min-width: 150px;
  }
`;
