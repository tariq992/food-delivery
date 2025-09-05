import React, { useEffect, useState } from "react";
import axios from "axios";
import styled from "styled-components";

const OrderPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

useEffect(() => {
  const fetchOrders = async () => {
    if (!token) {
      console.error("No token found.");
      setLoading(false);
      return;
    }

    try {
      const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/orders`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.status === 200) {
        setOrders(res.data);
      } else {
        console.error("Failed to fetch orders:", res.statusText);
      }
    } catch (err) {
      console.error("Failed to fetch orders:", err);
    } finally {
      setLoading(false);
    }
  };

  fetchOrders();
}, [token]);


  if (loading) return <Message>Loading your orders...</Message>;
  if (orders.length === 0) return <Message>No orders found. Start shopping!</Message>;

  return (
    <Container>
      <Heading>Your Orders</Heading>
      <OrderGrid>
        {orders.map((order) => (
          <OrderCard key={order._id}>
            <Header>
              <span><strong>Order ID:</strong> {order._id.slice(-6)}</span>
              <Status>{order.status}</Status>
            </Header>
        <OrderInfo>
  <p><strong>Subtotal:</strong> ${order.subtotal?.toFixed(2) ?? "0.00"}</p>
  <p><strong>Tax:</strong> ${order.taxAmount?.toFixed(2) ?? "0.00"}</p>
  <p><strong>Delivery Fee:</strong> ${order.deliveryFee?.toFixed(2) ?? "0.00"}</p>
  <p><strong>Discount:</strong> -${order.discountAmount?.toFixed(2) ?? "0.00"}</p>
  <p><strong>Total:</strong> <strong style={{ color: "#e53935" }}>${order.totalPrice?.toFixed(2) ?? "0.00"}</strong></p>

  <p><strong>Address:</strong> {order.deliveryAddress}</p>
  <p><strong>Date:</strong> {new Date(order.createdAt).toLocaleString()}</p>
</OrderInfo>

            <ItemList>
              {order.items.map(({ product, quantity }, i) => (
                <Item key={i}>
                  <Image src={product.image} alt={product.name} />
                  <ItemInfo>
                    <p><strong>{product.name}</strong></p>
                    <p>Qty: {quantity}</p>
                    <p>Price: ${product.price.toFixed(2)}</p>
                  </ItemInfo>
                </Item>
              ))}
            </ItemList>
          </OrderCard>
        ))}
      </OrderGrid>
    </Container>
  );
};

export default OrderPage;

// Styled Components
const Container = styled.div`
  max-width: 1200px;
  margin: auto;
  padding: 2rem 1rem;
`;

const Heading = styled.h2`
  text-align: center;
  font-size: 2.4rem;
  margin-bottom: 2rem;
  color: #333;
`;

const OrderGrid = styled.div`
  display: grid;
  gap: 2rem;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
`;

const OrderCard = styled.div`
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.06);
  padding: 1.5rem;
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-4px);
  }
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 1rem;
  font-size: 1rem;
  color: #444;
`;

const Status = styled.span`
  font-weight: 600;
  color: #28a745;
`;

const OrderInfo = styled.div`
  font-size: 0.95rem;
  margin-bottom: 1rem;
  color: #555;

  p {
    margin: 0.25rem 0;
  }
`;

const ItemList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const Item = styled.div`
  display: flex;
  align-items: center;
  border-top: 1px solid #eee;
  padding-top: 1rem;
`;

const Image = styled.img`
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 10px;
`;

const ItemInfo = styled.div`
  margin-left: 1rem;
  color: #333;
  font-size: 0.9rem;

  p {
    margin: 0.2rem 0;
  }
`;

const Message = styled.div`
  text-align: center;
  padding: 4rem 1rem;
  font-size: 1.2rem;
  color: #666;
`;
