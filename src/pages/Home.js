// src/pages/Home.jsx
import React from "react";
import styled from "styled-components";
import HeaderImage from "../utils/Images/Header.png";
import CategoryProductSection from "../components/CategoryProductSection";

const Home = () => {
  return (
    <Wrapper>
      <HeroSection>
        <img src={HeaderImage} alt="Hero" />
        <a href="/dishes" className="get-started-overlay">
          Get Started
        </a>
      </HeroSection>

      <SectionTitle>Food Categories</SectionTitle>
      <Subtitle>Explore our wide range of delicious food categories.</Subtitle>

    <CenteredSection>
  <CategoryProductSection />
</CenteredSection>

      <SectionTitle>Top Deals</SectionTitle><Subtitle>Explore our top deals of the week.</Subtitle>

      <DealsContainer>
        {[1, 2, 3].map((deal) => (
          <DealCard key={deal}>
            <img src={`https://i.pinimg.com/736x/fd/4b/1e/fd4b1e9fbbee80cb8528fea54cddcb50.jpg?text=Deal+${deal}`} alt={`Deal ${deal}`} />
            <h4>Special Deal {deal}</h4>
            <p>Save up to 30% on selected items.</p>
          </DealCard>
        ))}
      </DealsContainer>

      <SectionTitle>Trending Now</SectionTitle><Subtitle>Explore our products that are best for your health.</Subtitle>

      <DealsContainer>
        {[1, 2, 3].map((trend) => (
          <DealCard key={trend}>
            <img src={`https://images.unsplash.com/photo-1621800043295-a73fe2f76e2c?q=80&w=874&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Dtext=Trend+${trend}`} alt={`Trending ${trend}`} />
            <h4>Trending Dish {trend}</h4>
            <p>Popular among our users this week.</p>
          </DealCard>
        ))}
      </DealsContainer>

      <SectionTitle>Testimonials</SectionTitle><Subtitle>Here are the our repeated customers views.</Subtitle>

      <TestimonialsSection>
        {[
          {
            name: "Sarah Ali",
            comment: "Absolutely delicious food and quick delivery!",
          },
          {
            name: "Muhammad Ali",
            comment: "Great customer service and amazing meals!",
          },
          {
            name: "John Wick",
            comment: "Tried the spicy chicken burger — 10/10!",
          },
        ].map((review, i) => (
          <TestimonialCard key={i}>
            <p>"{review.comment}"</p>
            <h5>- {review.name}</h5>
          </TestimonialCard>
        ))}
      </TestimonialsSection>
      <FinalCTA>
  <h3>Ready to Order?</h3>
  <a href="/dishes">Explore All Dishes</a>
</FinalCTA>

    </Wrapper>
  );
};

export default Home;

// Styled Components
const FinalCTA = styled.div`
  background: #f6fdf7;
  padding: 40px 20px;
  text-align: center;
  margin-top: 0;

  h3 {
    font-size: 28px;
    margin-bottom: 20px;
  }

  a {
    background-color: #e60023;
    color: white;
    padding: 14px 28px;
    border-radius: 999px;
    text-decoration: none;
    font-weight: 600;
  }
`;

const Subtitle = styled.p`
  text-align: center;
  margin-top: -10px;
  margin-bottom: 30px;
  color: #666;
  font-size: 16px;
`;

const CenteredSection = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
`;

const Wrapper = styled.div`
  width: 100%;
  margin: 0;
  padding: 0;
  box-sizing: border-box;
`;

const HeroSection = styled.div`
position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  padding-top: 0;

  img {
    margin-left: 70px;
    width: 90%;
    height: 100%;
    object-fit: cover;
  }

  .get-started-overlay {
    position: absolute;
    top: 66%;
    left: 5.5%;
    background-color: #e60023;
    color: white;
    padding: 12px 24px;
    border-radius: 999px;
    font-weight: 500;
    text-decoration: none;
    cursor: pointer;
    transition: background 0.3s ease;
    font-size: 25px;
    z-index: 2;
  }

  @media (max-width: 768px) {
    .get-started-overlay {
      top: 64.5%;
      left: 10%;
      font-size: 4px;
      padding: 8px 16px;
    }
        img {
    margin-left: 40px;
      width: 90%;
    height: 100%;
    object-fit: cover;
  }
  }
`;

const SectionTitle = styled.h2`
  font-size: 32px;
  font-weight: 700;
  text-align: center;
  margin: 50px 0 20px;
  color: #080808;
  background-color: #e7f0e8;
  padding: 16px 24px;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05);
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const DealsContainer = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 30px;
  padding: 20px;
`;

const DealCard = styled.div`
  background: #ffffff;
  border-radius: 12px;
  overflow: hidden;
  width: 300px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.07);
  text-align: center;

  img {
    width: 100%;
    height: auto;
    display: block;
  }

  h4 {
    margin: 12px 0 8px;
    font-size: 20px;
  }

  p {
    padding: 0 16px 16px;
    color: #555;
    font-size: 15px;
  }
`;

const TestimonialsSection = styled.div`
  display: flex;
  justify-content: center;
  gap: 30px;
  flex-wrap: wrap;
  padding: 30px 20px;
`;

const TestimonialCard = styled.div`
  background: #f3f3f3;
  padding: 20px;
  max-width: 300px;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  text-align: center;

  p {
    font-style: italic;
    font-size: 16px;
  }

  h5 {
    margin-top: 12px;
    font-weight: bold;
    color: #444;
  }
`;
