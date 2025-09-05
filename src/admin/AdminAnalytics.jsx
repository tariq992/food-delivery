import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { getAnalyticsData } from "../api/adminAnalytics";
import { CircularProgress } from "@mui/material";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { TrendingUp, Group, AttachMoney, Star } from "@mui/icons-material";

const AdminAnalytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await getAnalyticsData();
        console.log("📊 Analytics response:", res); // 👈 Add this
        setAnalytics(res);
      } catch (error) {
        console.error("Error fetching analytics:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  if (loading) return <LoaderContainer><CircularProgress /></LoaderContainer>;
  if (!analytics) return <ErrorMsg>Failed to load analytics.</ErrorMsg>;

  return (
    <Container>
      <Title>📊 Admin Dashboard - Analytics</Title>

      <StatGrid>
        <StatCard>
          <Group className="icon" />
          <h2>{analytics.totalUsers}</h2>
          <p>Total Users</p>
        </StatCard>
        <StatCard>
          <TrendingUp className="icon" />
          <h2>{analytics.totalOrders}</h2>
          <p>Total Orders</p>
        </StatCard>
   <StatCard>
  <AttachMoney className="icon" />
  <h2>Rs. {analytics.totalRevenue.toFixed(2) ?? 0}</h2>

  <p>Total Revenue</p>
</StatCard>


      </StatGrid>

      <SectionTitle>🔥 Popular Products</SectionTitle>
      <ProductGrid>
        {analytics.popularProducts.map((item) => (
          <ProductCard key={item._id}>
            <img src={item.productDetails.image} alt={item.productDetails.name} />
            <div>
              <h4>{item.productDetails.name}</h4>
              <p>Price: Rs. {item.productDetails.price}</p>
              <p>Ordered: {item.count}x</p>
              <Star style={{ color: "#ffcc00" }} /> {item.productDetails.rating || "N/A"}
            </div>
          </ProductCard>
        ))}
      </ProductGrid>

      <SectionTitle>📈 Orders Bar Chart</SectionTitle>
      <ChartWrapper>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={analytics.popularProducts.map(p => ({
            name: p.productDetails.name,
            orders: p.count
          }))}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="orders" fill="#82ca9d" />
          </BarChart>
        </ResponsiveContainer>
      </ChartWrapper>
    </Container>
  );
};

export default AdminAnalytics;

// Styled Components
const Container = styled.div`
  padding: 2rem;
`;

const Title = styled.h1`
  font-size: 2rem;
  margin-bottom: 2rem;
  color: #333;
`;

const StatGrid = styled.div`
  display: flex;
  gap: 1.5rem;
  flex-wrap: wrap;
`;

const StatCard = styled.div`
  flex: 1;
  min-width: 200px;
  background-color: #f6f9fc;
  padding: 1.5rem;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 3px 6px rgba(0,0,0,0.1);
  .icon {
    font-size: 2rem;
    color: #4a90e2;
    margin-bottom: 0.5rem;
  }
  h2 {
    margin: 0;
    font-size: 2rem;
  }
  p {
    margin: 0.3rem 0;
    color: #555;
  }
`;

const SectionTitle = styled.h2`
  margin: 2rem 0 1rem;
  color: #444;
`;

const ProductGrid = styled.div`
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
`;

const ProductCard = styled.div`
  background-color: #ffffff;
  padding: 1rem;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  display: flex;
  gap: 1rem;
  align-items: center;

  img {
    width: 80px;
    height: 80px;
    object-fit: cover;
    border-radius: 10px;
  }

  h4 {
    margin: 0;
    font-size: 1.1rem;
  }

  p {
    margin: 0.2rem 0;
    color: #666;
    font-size: 0.9rem;
  }
`;

const ChartWrapper = styled.div`
  margin-top: 2rem;
`;

const LoaderContainer = styled.div`
  height: 300px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const ErrorMsg = styled.div`
  padding: 2rem;
  text-align: center;
  color: red;
`;
