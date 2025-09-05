import React, { useEffect, useState } from "react";
import styled from "styled-components";
import {
  getAllUsers,
  toggleUserStatus,
  getUserOrders,
} from "../api/adminUser";
import {CircularProgress } from "@mui/material";
import { Block, CheckCircle } from "@mui/icons-material";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [selectedUserOrders, setSelectedUserOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showOrders, setShowOrders] = useState(false);

  const fetchUsers = async () => {
    try {
      const res = await getAllUsers();
      setUsers(res.data);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

const handleToggleStatus = async (id) => {
  try {
    await toggleUserStatus(id);
    setUsers((prev) =>
      prev.map((user) =>
        user._id === id ? { ...user, isBlocked: !user.isBlocked } : user
      )
    );
  } catch (err) {
    console.error("Error toggling user status:", err);
  }
};




  const handleViewOrders = async (user) => {
    try {
      setSelectedUser(user);
      setLoading(true);
      const res = await getUserOrders(user._id);
      setSelectedUserOrders(res.data);
      setShowOrders(true);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching user orders:", err);
      setLoading(false);
    }
  };

  return (
    <Container>
      <Title>Admin - Users Management</Title>

      <Table>
        <thead>
          <tr>
            <th>User</th>
            <th>Email</th>
            <th>Status</th>
            <th>Orders</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id}>
              <td>{user.name || "N/A"}</td>
              <td>{user.email}</td>
              <td>{user.isBlocked ? "Blocked" : "Active"}</td>
              <td>
                <SmallButton onClick={() => handleViewOrders(user)}>
                  View Orders
                </SmallButton>
              </td>
              <td>
                <ToggleButton
                  blocked={user.isBlocked}
                  onClick={() => handleToggleStatus(user._id)}
                >
                  {user.isBlocked ? <CheckCircle /> : <Block />}
                </ToggleButton>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {showOrders && selectedUser && (
        <ModalOverlay onClick={() => setShowOrders(false)}>
          <ModalContent onClick={(e) => e.stopPropagation()}>
            <h3>Orders of {selectedUser.name || selectedUser.email}</h3>
            {loading ? (
              <CircularProgress />
            ) : selectedUserOrders.length === 0 ? (
              <p>No orders found.</p>
            ) : (
              <OrderList>
                {selectedUserOrders.map((order) => (
                  <li key={order._id}>
                    <strong>Order ID:</strong> {order._id} <br />
                    <strong>Status:</strong> {order.status} <br />
                    <strong>Total:</strong> ${order.totalPrice}
                  </li>
                ))}
              </OrderList>
            )}
            <CloseBtn onClick={() => setShowOrders(false)}>Close</CloseBtn>
          </ModalContent>
        </ModalOverlay>
      )}
    </Container>
  );
};

export default AdminUsers;

// Styled Components
const Container = styled.div`
  padding: 2rem;
`;

const Title = styled.h2`
  font-size: 28px;
  margin-bottom: 1.5rem;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;

  th,
  td {
    border: 1px solid #ddd;
    padding: 12px;
    text-align: center;
  }

  th {
    background-color: #f0f0f0;
  }
`;

const SmallButton = styled.button`
  padding: 6px 12px;
  font-size: 14px;
  background-color: #6a5acd;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
`;

const ToggleButton = styled.button`
  padding: 6px 10px;
  background-color: ${(props) => (props.blocked ? "#4CAF50" : "#f44336")};
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
`;

const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.45);
  display: flex;
  justify-content: center;
  align-items: center;
`;

const ModalContent = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 10px;
  width: 90%;
  max-width: 500px;
`;

const OrderList = styled.ul`
  list-style: none;
  padding: 0;

  li {
    padding: 12px 0;
    border-bottom: 1px solid #eee;
  }
`;

const CloseBtn = styled.button`
  margin-top: 1rem;
  background-color: #444;
  color: white;
  padding: 6px 14px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
`;
