import React from "react";
import styled from "styled-components";
import { Facebook, Instagram, Twitter, YouTube, Room, Email, Phone } from "@mui/icons-material";
import { Link } from "react-router-dom";
import LogoImg from "../utils/Images/Logo.png";

const FooterContainer = styled.footer`
  background-color: #405569;
  padding: 20px 20px 40px;
  color: #fff;
  font-size: 14px;
  height: auto;

  @media (max-width: 480px) {
    padding: 30px 15px;
    font-size: 13px;
    display: grid;
    flex-direction: column;
  }
`;

const FooterWrapper = styled.div`
  max-width: 1200px;
  margin: auto;
  display: flex;
  grid-template-columns: repeat(1fr);
  gap: 30px;

  @media (max-width: 480px) {
    gap: 20px;
    display: grid;  
  }
`;

const Column = styled.div`
  display: flex;
  width: 90%;
  flex-direction: column;

  &:first-child {
    grid-column: span 2;

    @media (max-width: 768px) {
      grid-column: span 2;
    }

    @media (max-width: 480px) {
      grid-column: span 2;
    }
  }

  &:last-child {
    @media (max-width: 768px) {
      grid-column: span 2;
    }

    @media (max-width: 480px) {
      grid-column: span 2;
    }
  }
`;

const LogoImage = styled.img`
  width: 140px;
  margin-bottom: 15px;
    @media (max-width: 480px) {
    width: 120px;
  }
`;

const Desc = styled.p`
  margin-bottom: 20px;
  color: #ccc;
`;

const Title = styled.h4`
  margin-bottom: 10px;
  color: #ff4d4f; /* red */
`;

const LinkItem = styled(Link)`
  color: #ccc;
  text-decoration: none;
  margin-bottom: 8px;
  transition: all 0.3s ease;

  &:hover {
    color: #ff4d4f;
  }
`;
const ContactText = styled.p`
  display: flex;
  align-items: center;
  gap: 8px;
  color: #ccc;
  margin: 6px 0;

  a {
    color: #ccc;
    text-decoration: none;
    transition: color 0.3s ease;

    &:hover {
      color: #ff4d4f;
    }
  }

  svg {
    color: #ff4d4f;
    flex-shrink: 0;
  }

  @media (max-width: 480px) {
    font-size: 13px;
    flex-wrap: wrap;
  }
`;


const SocialIcons = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 10px;

  svg {
    font-size: 22px;
    cursor: pointer;
    color: #ccc;
    transition: 0.3s ease;

    &:hover {
      color: #ff4d4f;
    }
  }
`;

const BottomBar = styled.div`
  text-align: center;
  padding-top: 30px;
  margin-top: 40px;
  border-top: 1px solid #444;
  font-size: 13px;
  color: #aaa;
`;
  
const Footer = () => {
  return (
    <FooterContainer>
      <FooterWrapper>
        <Column>
            <a href="/" > <LogoImage src={LogoImg} alt="GoFood Logo" /></a>
          <Desc>Delicious food delivered to your doorstep. Fast, hot, and tasty – always.</Desc>
          <SocialIcons>
            <a href="https://web.facebook.com/tariq.mehmood.731663" ><Facebook /></a>
            <a href="https://www.instagram.com/tariqmeh.mood/" ><Instagram /></a>
            <a href="https://x.com/iamtariq09" ><Twitter /></a>
            <a href="https://www.youtube.com" ><YouTube /></a>
          </SocialIcons>
        </Column>

        <Column>
          <Title>Quick Links</Title>
          <LinkItem to="/">Home</LinkItem>
          <LinkItem to="/about">About Us</LinkItem>
          <LinkItem to="/menu">Menu</LinkItem>
          <LinkItem to="/cart">Cart</LinkItem>
          <LinkItem to="/signin">Login</LinkItem>
        </Column>

        <Column>
          <Title>Categories</Title>
          <LinkItem to="/dishes">Pizza</LinkItem>
          <LinkItem to="/dishes">Burger</LinkItem>
          <LinkItem to="/dishes">Pastas</LinkItem>
          <LinkItem to="/dishes">Sandwiches</LinkItem>
          <LinkItem to="/dishes">Desserts</LinkItem>
          <LinkItem to="/dishes">Tacos</LinkItem>
          <LinkItem to="/dishes">Bevarages</LinkItem>

        </Column>

        <Column>
          <Title>Help & Info</Title>
          <LinkItem to="/faq">FAQs</LinkItem>
          <LinkItem to="/contact">Contact</LinkItem>
          <LinkItem to="/terms">Terms & Conditions</LinkItem>
          <LinkItem to="/privacy">Privacy Policy</LinkItem>
          <LinkItem to="/refund">Refund Policy</LinkItem>
        </Column>

        <Column>
          <Title>Contact Us</Title>
          <ContactText><Room />Al Aziz Hotel, Dera Ghazi Khan, Pakistan</ContactText>
          <ContactText><Phone />+92 3325293542</ContactText>
          <ContactText><Email /><a href="mailto:tmtariq110@gmail.com">tmtariq110@gmail.com</a>
</ContactText>
        </Column>
      </FooterWrapper>

      <BottomBar>
        &copy; {new Date().getFullYear()} Foodeli. All rights reserved. <br />
        Made with ❤️ by <strong style={{ color: "#ff4d4f" }}>Tariq Mehmood</strong>
      </BottomBar>
    </FooterContainer>
  );
};

export default Footer;
