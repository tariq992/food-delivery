import React, { useState } from "react";
import styled from "styled-components";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import FacebookLogin from 'react-facebook-login/dist/facebook-login-render-props';


import AuthImage from "../utils/Images/AuthImage.jpg";

const SignIn = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post(`${process.env.REACT_APP_API_URL}/api/auth/login`, form);
      const { token, user } = res.data;

      // Save to localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("userId", user._id);
      localStorage.setItem("email", user.email);
      localStorage.setItem("name", user.name);
      localStorage.setItem("role", user.role);
      localStorage.setItem("authUser", JSON.stringify(user));

      // Redirect based on role
      if (user.role === "admin") {
        navigate("/admin");
      } else if (user.role === "delivery_person") {
        navigate("/delivery-dashboard");
      } else {
        navigate("/");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      // const decoded = jwt_decode(credentialResponse.credential);
const decoded = jwtDecode(credentialResponse.credential);
      const res = await axios.post(`${process.env.REACT_APP_API_URL}/api/auth/google`, {
        token: credentialResponse.credential,
      });

      const { token, user } = res.data;

      // Save to localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("userId", user._id);
      localStorage.setItem("email", user.email);
      localStorage.setItem("name", user.name);
      localStorage.setItem("role", user.role);
      localStorage.setItem("authUser", JSON.stringify(user));

      // Redirect based on role
      if (user.role === "admin") {
        navigate("/admin");
      } else if (user.role === "delivery_person") {
        navigate("/delivery-dashboard");
      } else {
        navigate("/");
      }
    } catch (err) {
      console.error(err);
      setError("Google login failed");
    }
  };

  const handleFacebookResponse = async (response) => {
    console.log("Facebook Response: ", response);
  
    if (!response.accessToken || !response.userID) {
      setError("Invalid Facebook login response");
      return;
    }
  
    try {
      const res = await axios.post(`${process.env.REACT_APP_API_URL}/api/auth/facebook`, {
        accessToken: response.accessToken,
        userID: response.userID,
      });
  
      const { token, user } = res.data;
  
      // Save in localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("userId", user._id);
      localStorage.setItem("email", user.email);
      localStorage.setItem("name", user.name);
      localStorage.setItem("role", user.role);
      localStorage.setItem("authUser", JSON.stringify(user));
  
      // Role-based navigation
      if (user.role === "admin") {
        navigate("/admin");
      } else if (user.role === "delivery_person") {
        navigate("/delivery-dashboard");
      } else {
        navigate("/");
      }
    } catch (err) {
      console.error("Facebook Login Error:", err.response?.data || err.message);
      setError("Facebook login failed. Please try again.");
    }
  };
  
  return (
    <Container>
      <FormSection>
        <FormWrapper>
          <h2>Sign In</h2>
          <form onSubmit={handleSubmit}>
            <Input
              name="email"
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
            />
            <Input
              name="password"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
            />
            <Button type="submit">Login</Button>
            <Divider>OR</Divider>
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={() => setError("Google Login Failed")}
            />
                           <FacebookLogin
  appId="1765074497428985"
  autoLoad={false}
  callback={handleFacebookResponse}
  fields="name,email,picture"
  render={(renderProps) => (
    <Button onClick={renderProps.onClick} style={{ background: '#4267B2' }}>
      Continue with Facebook
    </Button>
  )}
/>
            {error && <ErrorMsg>{error}</ErrorMsg>}
          </form>
        </FormWrapper>
      </FormSection>

      <ImageSection>
        <img src={AuthImage} alt="Auth Visual" />
      </ImageSection>
    </Container>
  );
};

export default SignIn;

// Styled Components
const Container = styled.div`
  display: flex;
  height: 100vh;
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const FormSection = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 60px;
`;

const FormWrapper = styled.div`
  width: 100%;
  max-width: 400px;
`;

const ImageSection = styled.div`
  flex: 1;
  background: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 90%;
    max-height: 80%;
    object-fit: contain;
    border-radius: 10px;
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

const Input = styled.input`
  width: 100%;
  padding: 12px;
  margin-top: 15px;
`;

const Button = styled.button`
  width: 100%;
  padding: 12px;
  background: #4caf50;
  color: white;
  border: none;
  margin-top: 20px;
  cursor: pointer;
`;

const ErrorMsg = styled.div`
  margin-top: 15px;
  color: red;
`;

const Divider = styled.div`
  text-align: center;
  margin: 20px 0;
  font-weight: bold;
  color: #999;
`;
