import React, { useEffect, useState } from "react";
import axios from "axios";
import styled from "styled-components";
import ProductCard from "./cards/ProductsCard";

const CategoryProductSection = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/products`);
        const all = res.data;
        setProducts(all);

        const uniqueCategories = [...new Set(all.map((item) => item.category))];
        setCategories(uniqueCategories);
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };

    fetchProducts();
  }, []);

  const getFirstProduct = (category) =>
    products.find((product) => product.category === category);

  return (
    <Wrapper>
      <CategoryGrid>
        {categories.map((category) => {
          const product = getFirstProduct(category);
          return (
            product && (
              <CategoryCard key={category} onClick={() => setSelectedCategory(category)}>
                <ProductCard product={product} />
                <CategoryName>{category}</CategoryName>
              </CategoryCard>
            )
          );
        })}
      </CategoryGrid>

      {selectedCategory && (
        <>
          <SelectedHeading>Showing all products in "{selectedCategory}"</SelectedHeading>
          <ProductGrid>
            {products
              .filter((product) => product.category === selectedCategory)
              .map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
          </ProductGrid>
        </>
      )}
    </Wrapper>
  );
};

export default CategoryProductSection;

// Styled Components

const Wrapper = styled.div`
  padding: 30px 50px;
  background-color: #fff;
`;

const CategoryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;

  @media (max-width: 992px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 576px) {
    grid-template-columns: 1fr;
  }
`;

const CategoryCard = styled.div`
  cursor: pointer;
  text-align: center;
`;

const CategoryName = styled.div`
  margin-top: 10px;
  font-weight: bold;
  color: #555;
`;

const SelectedHeading = styled.h2`
  margin-top: 50px;
  margin-bottom: 20px;
  font-size: 24px;
  color: #222;
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;

  @media (max-width: 992px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 576px) {
    grid-template-columns: 1fr;
  }
`;
