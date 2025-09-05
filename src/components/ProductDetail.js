import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import styled from "styled-components";
import { Rating } from "@mui/material";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/products/${id}`);
        setProduct(res.data);

        const favorites = JSON.parse(localStorage.getItem("favoriteItems")) || [];
        setIsFavorite(favorites.includes(res.data._id));
      } catch (err) {
        console.error("Error fetching product:", err);
      }
    };
    fetchProduct();
  }, [id]);

  if (!product) return <CenteredMessage>Loading product details...</CenteredMessage>;

  const oldPrice = (product.price * 1.2).toFixed(2);
  const discount = ((1 - product.price / oldPrice) * 100).toFixed(0);

  const toggleFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem("favoriteItems")) || [];
    const updatedFavorites = isFavorite
      ? favorites.filter(fid => fid !== product._id)
      : [...favorites, product._id];

    localStorage.setItem("favoriteItems", JSON.stringify(updatedFavorites));
    setIsFavorite(!isFavorite);
  };

  const handleAddToCart = async () => {
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("authUser"));
    const userId = user?._id;

    if (!userId || !token) {
      alert("Please log in to add items to cart.");
      return;
    }

    try {
      await axios.post(
        `${process.env.REACT_APP_API_URL}/api/cart/add`,
        {
          userId,
          productId: product._id,
          quantity: 1,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      alert("Product added to cart!");
    } catch (error) {
      console.error("Error adding to cart:", error);
      alert("Failed to add product to cart.");
    }
  };

  return (
    <Wrapper>
      <Card>
        <ImageWrapper>
          <img src={product.image} alt={product.name} />
        </ImageWrapper>

        <Details>
          <Title>{product.name}</Title>
          <Description>{product.description}</Description>

          <PriceRow>
            <OldPrice>${oldPrice}</OldPrice>
            <NewPrice>${product.price.toFixed(2)}</NewPrice>
            <Discount>({discount}% OFF)</Discount>
          </PriceRow>

          <Info><strong>Category:</strong> {product.category}</Info>
          <Info><strong>Status:</strong> In Stock</Info>

          <Rating value={product.rating || 4.5} precision={0.5} readOnly />

          <Buttons>
            <PrimaryButton onClick={handleAddToCart}>Add to Cart</PrimaryButton>
            <SecondaryButton
              onClick={toggleFavorite}
              isFavorite={isFavorite}
            >
              {isFavorite ? "Favorited ❤️" : "Add to Favorites"}
            </SecondaryButton>
            <a href="/orders">
              <OrderNowButton>Order Now</OrderNowButton>  </a>
          </Buttons>
        </Details>
      </Card>
    </Wrapper>
  );
};

export default ProductDetail;

// Styled Components
const Wrapper = styled.div`
  padding: 60px 20px;
  background: #f5f7fb;
  min-height: 100vh;
  display: flex;
  justify-content: center;
`;

const CenteredMessage = styled.div`
  text-align: center;
  font-size: 1.3rem;
  color: #555;
  padding: 100px 20px;
`;

const Card = styled.div`
  display: flex;
  flex-wrap: wrap;
  max-width: 1100px;
  width: 100%;
  background: white;
  border-radius: 16px;
  box-shadow: 0 8px 30px rgba(0,0,0,0.08);
  overflow: hidden;
`;

const ImageWrapper = styled.div`
  flex: 1 1 400px;
  background: #fff;
  padding: 30px;

  img {
    width: 100%;
    height: auto;
    object-fit: contain;
    border-radius: 12px;
  }
`;

const Details = styled.div`
  flex: 1 1 500px;
  padding: 30px;
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const Title = styled.h1`
  font-size: 2.2rem;
  color: #222;
`;

const Description = styled.p`
  font-size: 1rem;
  color: #555;
  line-height: 1.6;
`;

const PriceRow = styled.div`
  display: flex;
  align-items: baseline;
  gap: 12px;
`;

const OldPrice = styled.span`
  text-decoration: line-through;
  color: #999;
  font-size: 1rem;
`;

const NewPrice = styled.span`
  color: #e53935;
  font-size: 1.6rem;
  font-weight: 700;
`;

const Discount = styled.span`
  color: #43a047;
  font-weight: 600;
  font-size: 1rem;
`;

const Info = styled.p`
  font-size: 0.95rem;
  color: #333;
`;

const Buttons = styled.div`
  margin-top: 20px;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`;

const PrimaryButton = styled.button`
  background: #e53935;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s;

  &:hover {
    background: #d32f2f;
  }
`;

const SecondaryButton = styled.button`
  background: ${({ isFavorite }) => (isFavorite ? "#e53935" : "transparent")};
  color: ${({ isFavorite }) => (isFavorite ? "#fff" : "#e53935")};
  border: 2px solid #e53935;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s;

  &:hover {
    background: #e53935;
    color: white;
  }
`;

const OrderNowButton = styled(PrimaryButton)`
  background: #1e88e5;

  &:hover {
    background: #1565c0;
  }
`;
