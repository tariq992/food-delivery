import React, { useEffect, useState } from "react";
import styled from "styled-components";
import axios from "axios";
import ProductCard from "../components/cards/ProductsCard";
import { Slider, Typography, CircularProgress } from "@mui/material";

const DishesPage = () => {
  const [selectedRating, setSelectedRating] = useState(null);

  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [categories] = useState([
    "Noodles", "Burgers", "Pizzas", "Pastas",
    "Sushi", "Tacos", "Salads", "Sandwiches",
    "Desserts", "Beverages","Biriyanis"
  ]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [priceLimits, setPriceLimits] = useState([0, 1000]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [products, selectedCategory, priceRange, selectedRating]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/products`);
      const all = res.data;
      setProducts(all);
      setFiltered(all);

      // Set dynamic price range based on fetched products
      const prices = all.map((p) => p.price);
      const minPrice = Math.min(...prices);
      const maxPrice = Math.max(...prices);
      setPriceLimits([minPrice, maxPrice]);
      setPriceRange([minPrice, maxPrice]);

      setLoading(false);
    } catch (err) {
      console.error("Error fetching products:", err);
      setLoading(false);
    }
  };

const filterProducts = () => {
  let temp = [...products];

  if (selectedCategory) {
    temp = temp.filter((item) => item.category === selectedCategory);
  }

  temp = temp.filter(
    (item) =>
      item.price >= priceRange[0] && item.price <= priceRange[1]
  );

  if (selectedRating !== null) {
    temp = temp.filter((item) => Math.floor(item.rating) === selectedRating);
  }

  setFiltered(temp);
};


  return (
    <PageContainer>
      <FixedFilter>
        <Typography variant="h6" sx={{ mt: 3, mb: 1 }}>Filter by Rating</Typography>
<RatingFilter>
  {[1, 2, 3, 4, 5].map((star) => (
    <StarButton
      key={star}
      selected={selectedRating === star}
      onClick={() => setSelectedRating(selectedRating === star ? null : star)}
    >
      {"★".repeat(star)}{"☆".repeat(5 - star)}
    </StarButton>
  ))}
</RatingFilter>

        <Typography variant="h6" sx={{ mb: 1 }}>Food Categories</Typography>
        <CategoryList>
          {categories.map((cat) => (
            <CategoryButton
              key={cat}
              onClick={() => setSelectedCategory(cat === selectedCategory ? "" : cat)}
              selected={selectedCategory === cat}
            >
              {cat}
            </CategoryButton>
          ))}
        </CategoryList>

        <Typography variant="h6" sx={{ mt: 3, mb: 1 }}>
          Filter by Price
        </Typography>
        <Slider
          value={priceRange}
          min={priceLimits[0]}
          max={priceLimits[1]}
          onChange={(e, newValue) => setPriceRange(newValue)}
          valueLabelDisplay="auto"
          sx={{ width: "90%" }}
        />
        <PriceRangeText>
          ${priceRange[0]} — ${priceRange[1]}
        </PriceRangeText>
      </FixedFilter>

      <ScrollableProducts>
        {loading ? (
          <CircularProgress />
        ) : filtered.length > 0 ? (
          <Grid>
            {filtered.map((item) => (
              <ProductCard key={item._id} product={item} />
            ))}
          </Grid>
        ) : (
          <p>No products found.</p>
        )}
      </ScrollableProducts>
    </PageContainer>
  );
};

export default DishesPage;

// ======================== Styled Components ========================

const RatingFilter = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  flex-wrap: wrap;
`;

const StarButton = styled.button`
  background: ${(props) => (props.selected ? "#ffd700" : "#eee")};
  color: ${(props) => (props.selected ? "#000" : "#555")};
  border: none;
  padding: 4px 8px;
  font-size: 16px;
  cursor: pointer;
  border-radius: 5px;
  transition: 0.3s;

  &:hover {
    background: #ffdb58;
  }
`;

const PageContainer = styled.div`
  display: flex;
  background: #fff;
  height: calc(100vh - 80px);
  overflow: hidden;
  padding-bottom: 50px;
`;

const FixedFilter = styled.div`
  width: 250px;
  padding: 20px;
  border-right: 1px solid #eee;
  height: 100%;
  overflow-y: auto;
  position: sticky;
  top: 0;
  background-color: #fafafa;
  @media (max-width: 768px) {
  margin-top:0px;
    width: 180px;
    padding: 15px;
}
`;

const ScrollableProducts = styled.div`
  flex: 1;
  padding: 30px;
  height: 100%;
  overflow-y: auto;
`;

const CategoryList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  @media (max-width: 768px) {
    flex-direction: flex;
    align-items: flex-start;
    gap: 8px;
    margin-bottom: 20px;
  }
`;

const CategoryButton = styled.button`
  padding: 6px 14px;
  border-radius: 6px;
  border: 1px solid #ccc;
  background: ${(props) => (props.selected ? "#007bff" : "#f1f1f1")};
  color: ${(props) => (props.selected ? "#fff" : "#000")};
  cursor: pointer;
  font-size: 13px;
  transition: all 0.3s ease;

  &:hover {
    background: #007bff;
    color: #fff;
  }
`;

const PriceRangeText = styled.div`
  font-size: 14px;
  margin-top: 10px;
  color: #555;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  padding-right: 10px;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;
