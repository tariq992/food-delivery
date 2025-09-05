import React, { useEffect, useRef, useState } from "react";
import { NavLink as LinkR, useNavigate, useLocation } from "react-router-dom";
import styled from "styled-components";
import SearchIcon from "@mui/icons-material/Search";
import FavoriteBorder from "@mui/icons-material/FavoriteBorder";
import ShoppingCartOutlined from "@mui/icons-material/ShoppingCartOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import LogoImg from "../utils/Images/Logo.png";
import { Link } from "react-router-dom";
// import { useAuth0 } from "@auth0/auth0-react";


const Navbar = () => {
  // const { logout } = useAuth0();
  const [showProfile, setShowProfile] = useState(false);
  const [user, setUser] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const savedUser = localStorage.getItem("authUser");
    setUser(savedUser ? JSON.parse(savedUser) : null);
  }, [location]);

  useEffect(() => {
    const handleStorage = () => {
      const savedUser = localStorage.getItem("authUser");
      setUser(savedUser ? JSON.parse(savedUser) : null);
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);


// inside your component
const profileRef = useRef();

useEffect(() => {
  const handleClickOutside = (e) => {
    if (profileRef.current && !profileRef.current.contains(e.target)) {
      setShowProfile(false);
    }
  };
  document.addEventListener("click", handleClickOutside);
  return () => document.removeEventListener("click", handleClickOutside);
}, []);


  const logout = () => {
    localStorage.clear();
    setUser(null);
    navigate("/signin");
  };

  useEffect(() => {
  const updateUserFromStorage = () => {
    const savedUser = localStorage.getItem("authUser");
    setUser(savedUser ? JSON.parse(savedUser) : null);
  };

  updateUserFromStorage();

  window.addEventListener("authUserUpdated", updateUserFromStorage);
  window.addEventListener("storage", updateUserFromStorage); // in case tab changes

  return () => {
    window.removeEventListener("authUserUpdated", updateUserFromStorage);
    window.removeEventListener("storage", updateUserFromStorage);
  };
}, []);

  return (
    <Nav>
      <NavContainer>
        <NavLogo to="/">
          <Logo src={LogoImg} alt="Logo" />
        </NavLogo>

        <NavItems>
          <Navlink to="/">Home</Navlink>
          <Navlink to="/dishes">Dishes</Navlink>
          <Navlink to="/orders">Orders</Navlink>
          <Navlink to="/contact">Contact</Navlink>
        </NavItems>
    <MobileIcons>
                 <Icon><Link to="/favorites"><FavoriteBorder sx={{ fontSize: 24 }} /></Link></Icon>
              <Icon><Link to="/cart"><ShoppingCartOutlined sx={{ fontSize: 24 }} /></Link></Icon>
              <Icon><SearchIcon /></Icon>

            </MobileIcons>
        <ButtonContainer>
          {user ? (
            <>
              <Icon><Link to="/favorites"><FavoriteBorder sx={{ fontSize: 24 }} /></Link></Icon>
              <Icon><Link to="/cart"><ShoppingCartOutlined sx={{ fontSize: 24 }} /></Link></Icon>
              <Icon><SearchIcon /></Icon>
          <UserMenuContainer ref={profileRef}>
  <UserNameButton onClick={() => setShowProfile(!showProfile)}>
    {user?.name || "User"}▼
  </UserNameButton>

  {showProfile && (
    <ProfileCard>
      <p><strong>Name:</strong> {user?.name}</p>
      <p><strong>Email:</strong> {user?.email}</p>
      <p><strong>Role:</strong> {user?.role}</p>
      <LogoutButton onClick={logout}>Logout</LogoutButton>
      {/* <button onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}>Log Out</button> */}
    </ProfileCard>
  )}
</UserMenuContainer>


            </>
          ) : (
            <>
              <Navlink to="/signin">Sign In</Navlink>
              <Navlink to="/signup">Sign Up</Navlink>
            </>
          )}
        </ButtonContainer>

        <MobileIcon onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <CloseIcon /> : <MenuIcon />}
        </MobileIcon>
      </NavContainer>

      <MobileMenu isOpen={isOpen}>
        <Navlink to="/" onClick={() => setIsOpen(false)}>Home</Navlink>
        <Navlink to="/dishes" onClick={() => setIsOpen(false)}>Dishes</Navlink>
        <Navlink to="/orders" onClick={() => setIsOpen(false)}>Orders</Navlink>
        <Navlink to="/contact" onClick={() => setIsOpen(false)}>Contact</Navlink>
        {user ? (
          <>
            <TextButton onClick={logout}>Logout</TextButton>
          </>
        ) : (
          <>
            <Navlink to="/signin" onClick={() => setIsOpen(false)}>Sign In</Navlink>
            <Navlink to="/signup" onClick={() => setIsOpen(false)}>Sign Up</Navlink>
          </>
        )}
      </MobileMenu>
    </Nav>
  );
};

export default Navbar;

const UserMenuContainer = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  #userMenu {
    position: relative;
  }
`;

const UserNameButton = styled.button`
  background-color: #EB0029;
  color: white;
  border: none;
  padding: 10px 16px;
  border-radius: 20px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  &:hover {
    background-color: #c42d46ff;
    color: white;
  }
`;

const ProfileCard = styled.div`
  position: absolute;
  top: 50px;
  right: 0;
  min-width: 200px;
  padding: 16px;
  background-color: white;
  border-radius: 12px;
  box-shadow: 0px 8px 20px rgba(0, 0, 0, 0.1);
  z-index: 100;
  display: flex;
  flex-direction: column;
  gap: 10px;
  p {
    margin: 0;
    font-size: 14px;
    color: #333;
  }
`;

const LogoutButton = styled.button`
  padding: 10px;
  background-color: red;
  color: white;
  border: none;
  font-weight: bold;
  border-radius: 8px;
  cursor: pointer;
  &:hover {
    background-color: #cc0000;
  }
`;

const Nav = styled.div`
  background-color: #ffffffff;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  position: sticky;
  top: 0;
  z-index: 10;
  color: white;
`;

const NavContainer = styled.div`
  width: 100%;
  max-width: 1400px;
  padding: 0 24px;
  display: flex;
  gap: 14px;
  align-items: center;
  justify-content: space-between;
  font-size: 1rem;
`;

const NavLogo = styled(LinkR)`
  width: 100%;
  display: flex;
  align-items: center;
  padding: 0 6px;
  font-weight: 500;
  font-size: 18px;
  text-decoration: none;
  color: inherit;
`;

const Logo = styled.img`
  height: 34px;
`;

const NavItems = styled.ul`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 32px;
  padding: 0 6px;
  list-style: none;

  @media screen and (max-width: 768px) {
    display: none;
  }
`;

const Navlink = styled(LinkR)`
  display: flex;
  align-items: center;
  color: #ef5350;
  font-weight: 500;
  cursor: pointer;
  transition: all 1s slide-in;
  text-decoration: none;
  &:hover {
    color: #EB0029;;
  }
  &.active {
    color: ${({ theme }) => theme.primary};
    border-bottom: 1.8px solid ${({ theme }) => theme.primary};
  }
`;

const ButtonContainer = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: flex-end;
  gap: 28px;
  align-items: center;
  padding: 0 6px;
  color: ${({ theme }) => theme.primary};
  @media screen and (max-width: 768px) {
    display: none;
  }
`;

const Icon = styled.div`
  cursor: pointer;
  display: flex;
  align-items: center;
    svg {
    color: black;
`;

const MobileIcon = styled.div`
  color: ${({ theme }) => theme.text_primary};
  display: none;
  @media screen and (max-width: 768px) {
    display: flex;
    align-items: center;
    `;
    
    const MobileIcons = styled.div`
    color: ${({ theme }) => theme.text_primary};
    display: none;
    @media screen and (max-width: 768px) {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 16px;
      }
      }
          svg {
        color: black; 
      }
`;

const MobileMenu = styled.ul`
  display: flex;
  flex-direction: column;
  align-items: start;
  gap: 16px;
  padding: 0 6px;
  list-style: none;
  width: 80%;
  padding: 12px 40px 24px 40px;
  position: absolute;
  background: white;
  top: 80px;
  right: 0;
  transition: all 0.6s ease-in-out;
  transform: ${({ isOpen }) =>
    isOpen ? "translateY(0)" : "translateY(-100%)"};
  border-radius: 0 0 20px 20px;
  box-shadow: 0 0 10px 0 rgba(0, 0, 0, 0.2);
  opacity: ${({ isOpen }) => (isOpen ? "100%" : "0")};
  z-index: ${({ isOpen }) => (isOpen ? "1000" : "-1000")};
`;

const TextButton = styled.span`
  text-align: end;
  color: ${({ theme }) => theme.secondary};
  background:red;
  padding:12px;
  border-radius: 7px;
  cursor: pointer;
  font-size: 16px;
  transition: all 0.3s ease;
  font-weight: 600;
  &:hover {
    color: ${({ theme }) => theme.primary};
  }
`;
