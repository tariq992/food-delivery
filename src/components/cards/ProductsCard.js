import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { Rating } from "@mui/material";
import {
  ShoppingBagOutlined,
  FavoriteBorderOutlined,
  Favorite,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import axios from "axios"; // ✅ added
import { toast } from "react-toastify"; // ✅ added

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const [isFavorite, setIsFavorite] = useState(false);
  const [isInCart, setIsInCart] = useState(false);


  // ✅ Add-to-cart handler
const handleAddToCart = async () => {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("authUser"));

  if (!token || !user) {
    toast.error("You must be logged in to add to cart.");
    return;
  }

  try {
    await axios.post(
      `${process.env.REACT_APP_API_URL}/api/cart/add`,
      {
        userId: user._id,
        productId: product._id,
        quantity: 1,
      },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    setIsInCart(true); // ✅ Mark it as added
    toast.success("Product added to cart!");
  } catch (error) {
    console.error("Add to cart failed:", error);
    toast.error("Failed to add to cart.");
  }
};


  // Load favs on mount
  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favoriteItems")) || [];
    setIsFavorite(favs.includes(product._id));
  }, [product._id]);

  const toggleFavorite = () => {
    const favs = JSON.parse(localStorage.getItem("favoriteItems")) || [];
    let updatedFavs;

    if (isFavorite) {
      updatedFavs = favs.filter(id => id !== product._id);
    } else {
      updatedFavs = [...favs, product._id];
    }

    localStorage.setItem("favoriteItems", JSON.stringify(updatedFavs));
    setIsFavorite(!isFavorite);
  };

  return (
    <Card>
      <Top>
        <Image
          src={
            product.image?.startsWith("http")
              ? product.image
              : `${process.env.REACT_APP_API_URL}/${product.image}`
          }
          alt={product.name}
        />
        <Menu>
          <IconWrapper onClick={toggleFavorite}>
            {isFavorite ? (
              <Favorite sx={{ fontSize: "20px", color: "red" }} />
            ) : (
              <FavoriteBorderOutlined sx={{ fontSize: "20px" }} />
            )}
          </IconWrapper>
           <IconWrapper onClick={handleAddToCart}>
  <ShoppingBagOutlined
    sx={{
      fontSize: "20px",
      color: isInCart ? "red" : "inherit", // ✅ turns red if in cart
      transition: "color 0.3s",
    }}
  />
</IconWrapper>

        </Menu>
        <Rate>
          <Rating
            value={product.rating || 4}
            precision={0.5}
            sx={{ fontSize: "14px" }}
            readOnly
          />
        </Rate>
      </Top>

      <Details onClick={() => navigate(`/dishes/${product._id}`)}>
        <Title>{product.name}</Title>
        <Desc>{product.description}</Desc>
        <Price>
          ${product.price}
          {product.oldPrice && (
            <>
              <Span>${product.oldPrice}</Span>
              <Percent>
                ({Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}% Off)
              </Percent>
            </>
          )}
        </Price>
      </Details>
    </Card>
  );
};

const IconWrapper = styled.div`
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  &:hover svg {
    transform: scale(1.2);
    transition: transform 0.2s ease;
  }
`;


const Card = styled.div`
  width: 300px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  transition: all 0.3s ease-out;
  cursor: pointer;
  @media (max-width: 600px) {
    width: 180px;
  }
`;

const Image = styled.img`
  width: 100%;
  height: 300px;
  border-radius: 6px;
  object-fit: cover;
  transition: all 0.3s ease-out;
  @media (max-width: 600px) {
    height: 180px;
  }
`;

const Menu = styled.div`
  position: absolute;
  top: 14px;
  right: 14px;
  display: none;
  flex-direction: column;
  gap: 12px;
`;

const Top = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  border-radius: 6px;
  transition: all 0.3s ease-out;
  &:hover {
    background-color: ${({ theme }) => theme.black};
  }
  &:hover ${Image} {
    opacity: 0.9;
  }
  &:hover ${Menu} {
    display: flex;
  }
`;


const Rate = styled.div`
  position: absolute;
  bottom: 8px;
  left: 8px;
  padding: 4px 8px;
  border-radius: 4px;
  background: white;
  display: flex;
  align-items: center;
  opacity: 0.9;
`;

const Details = styled.div`
  display: flex;
  gap: 6px;
  flex-direction: column;
  padding: 4px 10px;
`;

const Title = styled.div`
  font-size: 16px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
`;

const Desc = styled.div`
  font-size: 16px;
  font-weight: 400;
  color: ${({ theme }) => theme.text_primary};
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  text-overflow: ellipsis;
  white-space: normal;
`;

const Price = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 18px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_primary};
`;

const Percent = styled.div`
  font-size: 12px;
  font-weight: 500;
  color: green;
`;

const Span = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_secondary + 60};
  text-decoration: line-through;
  text-decoration-color: ${({ theme }) => theme.text_secondary + 50};
`;


export default ProductCard;
