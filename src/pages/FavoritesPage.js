import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/cards/ProductsCard"; // adjust path if needed
import styled from "styled-components";

const FavoritesPage = () => {
  const [favProducts, setFavProducts] = useState([]);

  useEffect(() => {
    const fetchFavorites = async () => {
      const favoriteIds = JSON.parse(localStorage.getItem("favoriteItems")) || [];

      if (favoriteIds.length === 0) return;

      try {
        const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/products`);
        const allProducts = res.data;
        const filtered = allProducts.filter(p => favoriteIds.includes(p._id));
        setFavProducts(filtered);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      }
    };

    fetchFavorites();
  }, []);

  return (
    <Wrapper>
      <h2>Your Favorite Dishes</h2>
      <Grid>
        {favProducts.map(product => (
          <ProductCard key={product._id} product={product} />
        ))}
      </Grid>
    </Wrapper>
  );
};

export default FavoritesPage;

const Wrapper = styled.div`
  padding: 40px;
  background: #f9f9fb;
  min-height: 100vh;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 30px;
`;
