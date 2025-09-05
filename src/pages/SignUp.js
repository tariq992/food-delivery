import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import axios from "axios";
import AuthImage from "../utils/Images/AuthImage.jpg";
import { GoogleLogin } from "@react-oauth/google";
// import { jwtDecode } from "jwt-decode";
import FacebookLogin from 'react-facebook-login/dist/facebook-login-render-props';



const SignUp = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "customer",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await axios.post(`${process.env.REACT_APP_API_URL}/api/auth/register`, form);
      navigate("/signin");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  const handleGoogleSuccess = async (response) => { 
    const handleGoogleSuccess = async (credentialResponse) => {
      try {
        // const decoded = jwt_decode(credentialResponse.credential);
  // const decoded = jwtDecode(credentialResponse.credential);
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
    try {
      const res = await axios.post(`${process.env.REACT_APP_API_URL}/api/auth/google`, {
        token: response.credential,
      });

      // Save token and redirect (or navigate)
      localStorage.setItem("token", res.data.token);
      navigate("/signin"); // or dashboard
       alert("Google Sign-up successful! Please sign in to continue.");
    } catch (err) {
      console.error("Google login failed:", err);
      setError("Google login failed. Try again.");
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
      <ImageContainer>
        <Image src={AuthImage} alt="Auth Illustration" />
      </ImageContainer>
      <FormContainer>
        <FormBox>
          <Title>Sign Up</Title>
          <form onSubmit={handleSubmit}>
            <Input
              name="name"
              placeholder="Name"
              onChange={handleChange}
              required
            />
            <Input
              name="email"
              type="email"
              placeholder="Email"
              onChange={handleChange}
              required
            />
            <Input
              name="password"
              type="password"
              placeholder="Password"
              onChange={handleChange}
              required
            />
            <Select
              name="role"
              onChange={handleChange}
              value={form.role}
              required
            >
              <option value="customer">Customer</option>
              <option value="delivery_person">Delivery Person</option>
              <option value="admin">Admin</option>
            </Select>
            <Button type="submit">Register</Button>
            {error && <ErrorMsg>{error}</ErrorMsg>}
          </form>

          <Divider>or sign up with</Divider>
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

        </FormBox>
      </FormContainer>
    </Container>
  );
};

export default SignUp;

// Styled Components (same as before)
const Container = styled.div`
  display: flex;
  min-height: 100vh;
`;

const ImageContainer = styled.div`
  flex: 1;
  background: #f9f9f9;
`;

const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const FormContainer = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 40px;
`;

const FormBox = styled.div`
  width: 100%;
  max-width: 400px;
  background: #fff;
  padding: 40px;
  border-radius: 10px;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.08);
`;

const Title = styled.h2`
  text-align: center;
  margin-bottom: 25px;
  font-weight: 600;
  color: #333;
`;

const Input = styled.input`
  width: 100%;
  padding: 10px 12px;
  margin-top: 15px;
  border: 1px solid #ccc;
  border-radius: 6px;
`;

const Select = styled.select`
  width: 100%;
  padding: 10px 12px;
  margin-top: 15px;
  border: 1px solid #ccc;
  border-radius: 6px;
`;

const Button = styled.button`
  width: 100%;
  padding: 12px;
  background: #2196f3;
  color: white;
  border: none;
  margin-top: 20px;
  border-radius: 6px;
  font-weight: bold;
  cursor: pointer;

  &:hover {
    background: #1976d2;
  }
`;

const ErrorMsg = styled.div`
  margin-top: 15px;
  color: red;
  text-align: center;
`;

const Divider = styled.div`
  text-align: center;
  margin: 20px 0;
  font-size: 14px;
  color: #999;
`;

