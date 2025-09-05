import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { toast } from "react-toastify";
import { getAllOrders, updateOrderStatus } from "../api/adminOrder";
import socket from "../socket"; // Make sure you have this exported from a socket.js file

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [filterEmail, setFilterEmail] = useState("");
  const [expandedOrderId, setExpandedOrderId] = useState(null);

  const fetchOrders = async () => {
    try {
      const res = await getAllOrders();
      setOrders(res.data);
    } catch (err) {
      toast.error("Failed to fetch orders");
      console.error("Fetch Orders Error:", err.response?.data || err.message);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await updateOrderStatus(id, status);
      toast.success("Status updated");
      fetchOrders();
    } catch (err) {
      toast.error("Failed to update status");
    }
  };

  const toggleExpand = (orderId) => {
    setExpandedOrderId(expandedOrderId === orderId ? null : orderId);
  };

  const filteredOrders = orders.filter((order) =>
    order.user?.email?.toLowerCase()?.includes(filterEmail.toLowerCase())
  );

  useEffect(() => {
    // fetchOrders();

    // Real-time update listener
    socket.on("orderPlaced", (newOrder) => {
      toast.info("📦 New order placed!");
      setOrders((prev) => [newOrder, ...prev]); // Add new order to top
    });
    setTimeout(() => {
      fetchOrders(); // Initial fetch
    }, 1000); // Delay to ensure socket connection is established
    // Cleanup socket listener on unmount
    return () => {
      socket.off("orderPlaced");
    };
  }, []);

  return (
    <Container>
      <TopBar>
        <h2>📦 Admin Orders Management</h2>
        <SearchInput
          type="text"
          placeholder="Filter by user email"
          value={filterEmail}
          onChange={(e) => setFilterEmail(e.target.value)}
        />
      </TopBar>

      {filteredOrders.map((order) => {
        // const total = order.items.reduce(
        // (sum, item) => sum + item.product.price * item.quantity,
        // 0
        // );

        return (
          <OrderCard key={order._id}>
            <OrderHeader onClick={() => toggleExpand(order._id)}>
              <div>
                <strong>{order.user?.name}</strong> - {order.user?.email}
                <br />
                <small>{new Date(order.createdAt).toLocaleString()}</small>
              </div>
              <div>
                <p>
                  <strong>Total: ${order.totalPrice?.toFixed(2)}</strong>
                </p>
                <Select
                  value={order.status}
                  onChange={(e) =>
                    handleStatusChange(order._id, e.target.value)
                  }
                >
                  <option value="pending">Pending</option>
                  <option value="processing">Processing</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </Select>
              </div>
            </OrderHeader>

            {expandedOrderId === order._id && (
              <>
                <ItemContainer>
                  {order.items.map((item, idx) => (
                    <ItemCard key={idx}>
                      <img src={item.product.image} alt={item.product.title} />
                      <div>
                        <h4>{item.product.title}</h4>
                        <p>Qty: {item.quantity}</p>
                        <p>Price: ${item.product.price}</p>
                        <p>
                          Total: $
                          {(item.product.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </ItemCard>
                  ))}
                </ItemContainer>

                <Summary>
                  <h4>Order Summary</h4>
                  <p>Subtotal: ${order.subtotal?.toFixed(2)}</p>
                  <p>Tax: ${order.taxAmount?.toFixed(2)}</p>
                  <p>Delivery Fee: ${order.deliveryFee?.toFixed(2)}</p>
                  <p>Discount: -${order.discountAmount?.toFixed(2)}</p>
                  <p></p>
                  <p>Delivery Address: {order.deliveryAddress}</p>
                  <p>
                    <strong>Total: ${order.totalPrice?.toFixed(2)}</strong>
                  </p>
                </Summary>
              </>
            )}
          </OrderCard>
        );
      })}
    </Container>
  );
};

export default AdminOrders;

// ================== Styled Components ==================

const Container = styled.div`
  padding: 30px;
`;

const TopBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
`;

const SearchInput = styled.input`
  padding: 10px;
  font-size: 16px;
  border-radius: 8px;
  width: 250px;
  border: 1px solid #ccc;
`;

const OrderCard = styled.div`
  border: 1px solid #ddd;
  border-radius: 12px;
  margin-bottom: 20px;
  overflow: hidden;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
`;

const OrderHeader = styled.div`
  padding: 16px;
  background: #f8f9fa;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;

  div {
    font-size: 14px;
  }
`;

const Select = styled.select`
  padding: 6px 10px;
  border-radius: 6px;
  border: 1px solid #ccc;
`;

const ItemContainer = styled.div`
  padding: 16px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
  background: #fff;
`;

const ItemCard = styled.div`
  border: 1px solid #eee;
  border-radius: 10px;
  padding: 12px;
  background: #fcfcfc;
  display: flex;
  gap: 10px;

  img {
    width: 60px;
    height: 60px;
    object-fit: cover;
    border-radius: 8px;
  }

  h4 {
    margin: 0;
    font-size: 15px;
  }

  p {
    margin: 2px 0;
    font-size: 13px;
  }
`;
const Summary = styled.div`
  padding: 16px;
  background: #fafafa;
  border-top: 1px solid #eee;

  h4 {
    margin-bottom: 10px;
    font-size: 16px;
  }

  p {
    margin: 4px 0;
    font-size: 14px;
  }

  strong {
    font-size: 15px;
  }
`;
