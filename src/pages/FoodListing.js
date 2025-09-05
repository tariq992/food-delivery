import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/cards/ProductsCard";

import { CircularProgress } from "@mui/material";
import styled from "styled-components";

const FoodListing = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/products`);
        setProducts(res.data); // assuming the backend returns an array
      } catch (err) {
        console.error("Error fetching products:", err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <Loader><CircularProgress /></Loader>;

  return (
    <Container>
      {products.length === 0 ? (
        <p>No products available.</p>
      ) : (
        products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))
      )}
    </Container>
  );
};

const Container = styled.div`
  display: flex;
  padding-left: 35px;
  flex-wrap: wrap;
  gap: 20px;
`;

const Loader = styled.div`
  height: 60vh;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export default FoodListing;
