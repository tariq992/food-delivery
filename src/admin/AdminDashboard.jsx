import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { Logout, Person, Dashboard, ShoppingCart, ListAlt, BarChart, } from "@mui/icons-material";
import AdminProducts from "./AdminProducts"; // 👈 Make sure this path is correct
import AdminOrders from "./AdminOrders"; // ✅ Make sure this path is correct
import AdminUsers from "./AdminUsers"; // ✅ Make sure this path is correct
import AdminAnalytics from "./AdminAnalytics"; // ✅ Make sure this path is correct

// TOP OF FILE
import socket from "../socket"; // adjust if needed
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("dashboard");

  useEffect(() => {
    if (activeTab === "orders");
    if (activeTab === "users") ;
    if (activeTab === "analytics");
  }, [activeTab]);

  const logoutHandler = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("authUser");
    window.location.href = "/signin";
  };

  useEffect(() => {
  // Listen for real-time newOrder events
  socket.on("newOrder", (order) => {
    toast.info(`🛒 New Order Placed! User ID: ${order.userId}`);
  });

  // Cleanup on unmount
  return () => {
    socket.off("newOrder");
  };
}, []);

  return (
    <Container>
      <Sidebar>
        <h3 style={{ marginBottom: "30px" }}>Admin Panel</h3>
        <SidebarItem
          active={activeTab === "dashboard"}
          onClick={() => setActiveTab("dashboard")}
        >
          <Dashboard /> Dashboard
        </SidebarItem>

        <SidebarItem
          active={activeTab === "products"}
          onClick={() => setActiveTab("products")}
        >
          <ShoppingCart /> Products
        </SidebarItem>

        <SidebarItem
          active={activeTab === "orders"}
          onClick={() => setActiveTab("orders")}
        >
          <ListAlt /> Orders
        </SidebarItem>

        <SidebarItem
          active={activeTab === "users"}
          onClick={() => setActiveTab("users")}
        >
          <Person /> Users
        </SidebarItem>

        <SidebarItem
          active={activeTab === "analytics"}
          onClick={() => setActiveTab("analytics")}
        >
          <BarChart /> Analytics
        </SidebarItem>

        <SidebarItem onClick={logoutHandler}>
          <Logout /> Logout
        </SidebarItem>
      </Sidebar>

      <Main>
        <Topbar>
          <h2>Admin Dashboard of Foodeli</h2>
          <p>Welcome Admin</p>
        </Topbar>

        <Content>
          {activeTab === "dashboard" && (
            <Title>Welcome to the Admin Panel</Title>
          )}

          {activeTab === "products" && <AdminProducts />}

          {activeTab === "orders" && <AdminOrders />}

          {activeTab === "users" && <AdminUsers />}

          {activeTab === "analytics" && <AdminAnalytics />}


        </Content>
      </Main>
      <ToastContainer position="top-right" autoClose={5000} />

    </Container>
  );
};

export default AdminDashboard;

const Container = styled.div`
  display: flex;
  height: 100vh;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
`;

const Sidebar = styled.div`
  width: 220px;
  background-color: #2c3e50;
  color: #ecf0f1;
  display: flex;
  flex-direction: column;
  padding: 20px;
`;

const SidebarItem = styled.div`
  margin-bottom: 15px;
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  &:hover {
    color: #f39c12;
  }
  font-weight: ${(props) => (props.active ? "bold" : "normal")};
`;

const Topbar = styled.div`
  height: 60px;
  background-color: #34495e;
  color: white;
  display: flex;
  align-items: center;
  padding: 0 30px;
  justify-content: space-between;
`;

const Main = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
`;

const Content = styled.div`
  flex: 1;
  padding: 20px;
  background-color: #ecf0f1;
  overflow-y: auto;
`;

const Title = styled.h2`
  margin-bottom: 20px;
  color: #2c3e50;
`;
