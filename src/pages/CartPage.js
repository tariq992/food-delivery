import { useEffect, useState, useMemo } from "react";
import styled from "styled-components";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import MapSelector from "../components/MapSelector";

import {  useJsApiLoader, StandaloneSearchBox } from '@react-google-maps/api'
import { useRef } from "react";

// Base location: Pull Daat (DGK)
const BASE_LOCATION = { lat: 30.0335, lng: 70.6467 };
const DELIVERY_RATE_PER_KM = 1;

const CartPage = () => {
  const libraries = ['places'];

  const inputref = useRef(null);
    const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: 'AIzaSyBD3BLOkikS7bbiVQjxaaDetS0tqXZaWg8',
    libraries,
  })
  console.log(isLoaded);

  const [searchBox, setSearchBox] = useState(null);
const [addressInput, setAddressInput] = useState("");

  const [mapOpen, setMapOpen] = useState(false);
  const [streetAddress, setStreetAddress] = useState("");
  const [coords, setCoords] = useState(null);
  const [couponCode, setCouponCode] = useState("");
  const [discountAmount, setDiscountAmount] = useState(0);
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();


  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("authUser"));

  useEffect(() => {
    if (!user || !token) return;
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const res = await axios.get(
        `${process.env.REACT_APP_API_URL}/api/cart/${user._id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setCartItems((res.data.items || []).filter((item) => item.product));
    } catch (error) {
      toast.error("Failed to fetch cart");
    } finally {
      setLoading(false);
    }
  };

  const handleQuantityChange = (productId, delta) => {
    const updated = cartItems.map((item) => {
      if (item.product._id === productId) {
        const newQty = item.quantity + delta;
        if (newQty < 1) return item;
        return { ...item, quantity: newQty };
      }
      return item;
    });
    setCartItems(updated);
  };

  const handleRemove = async (productId) => {
    if (!window.confirm("Remove this item?")) return;
    try {
      await axios.delete(`${process.env.REACT_APP_API_URL}/api/cart/remove`, {
        headers: { Authorization: `Bearer ${token}` },
        data: { userId: user._id, productId },
      });
      setCartItems(cartItems.filter((item) => item.product._id !== productId));
      toast.success("Item removed");
    } catch (error) {
      toast.error("Failed to remove item");
    }
  };

  const subtotal = useMemo(
    () =>
      cartItems.reduce(
        (acc, item) => acc + (item.product?.price || 0) * item.quantity,
        0
      ),
    [cartItems]
  );

  const tax = useMemo(
    () => parseFloat((0.1 * subtotal).toFixed(2)),
    [subtotal]
  );

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const toRad = (v) => (v * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const deliveryDistance = coords
    ? calculateDistance(
        BASE_LOCATION.lat,
        BASE_LOCATION.lng,
        coords.lat,
        coords.lng
      )
    : 0;

  const deliveryFee = deliveryDistance * DELIVERY_RATE_PER_KM;

  const total = subtotal + tax + deliveryFee - discountAmount;

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return toast.error("Enter a coupon code");

    try {
      const res = await axios.post(
        `${process.env.REACT_APP_API_URL}/api/cart/apply-coupon`,
        {
          code: couponCode,
          cartTotal: subtotal,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const { discountAmount, message } = res.data;
      setDiscountAmount(discountAmount);
      toast.success(message || "Coupon applied!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Invalid coupon");
      setDiscountAmount(0);
    }
  };

  const handlePlaceOrder = async () => {
    if (!streetAddress || !coords) {
      toast.error("Select a delivery location");
      return;
    }
    if (cartItems.length === 0) {
      toast.error("Your cart is empty.");
      return;
    }

    try {
      await axios.post(
        `${process.env.REACT_APP_API_URL}/api/orders/place`,
        {
          items: cartItems.map((item) => ({
            product: item.product._id,
            quantity: item.quantity,
            price: item.product.price,
          })),
          subtotal,
          taxAmount: tax,
          deliveryFee,
          deliveryAddress: streetAddress,
          discountAmount,
          totalPrice: total,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success("Order placed successfully!");
      navigate("/orders");
    } catch (err) {
      toast.error("Failed to place order");
    }
  };

const handleOnPlacesChanged = () => {
  const places = searchBox.getPlaces();
  if (places && places.length > 0) {
    const place = places[0];
    const location = place.geometry?.location;
    if (location) {
      const lat = location.lat();
      const lng = location.lng();
      setCoords({ lat, lng });
      setStreetAddress(place.formatted_address || place.name);
      setAddressInput(place.formatted_address || place.name);
    }
  }
};


  if (loading) return <Wrapper>Loading cart...</Wrapper>;

  return (
    <Wrapper>
      {cartItems.length === 0 ? (
        <EmptyCart>
          <h2>Your cart is empty.</h2>
          <button onClick={() => navigate("/dishes")}>Browse Products</button>
        </EmptyCart>
      ) : (
        <Container>
          <CartList>
            {cartItems.map((item) => (
              <StyledCartItem key={item.product._id}>
                <img src={item.product.image} alt={item.product.name} />
                <div className="info">
                  <h3>{item.product.name}</h3>
                  <p>${item.product.price.toFixed(2)} each</p>
                  <div className="quantity">
                    <button
                      onClick={() => handleQuantityChange(item.product._id, -1)}
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => handleQuantityChange(item.product._id, 1)}
                    >
                      +
                    </button>
                  </div>
                  <p>
                    <strong>Subtotal:</strong> $
                    {(item.quantity * item.product.price).toFixed(2)}
                  </p>
                </div>
                <RemoveButton onClick={() => handleRemove(item.product._id)}>
                  ✖
                </RemoveButton>
              </StyledCartItem>
            ))}
          </CartList>

          <CenteredArea>
            <AddressContainer>
              {!coords && (
                <div
                  style={{
                    padding: "20px",
                    background: "#fff",
                    borderRadius: "10px",
                    color: "#666",
                  }}
                >
                  <strong>
                    📍 Please select a delivery address to view your order
                    summary.
                  </strong>
                </div>
              )}

{isLoaded && (
  <StandaloneSearchBox
    onLoad={(inputref) => setSearchBox(inputref)}
    onPlacesChanged={handleOnPlacesChanged}
  >
    <input
      type="text"
      placeholder="Type address..."
      value={addressInput}
      onChange={(e) => setAddressInput(e.target.value)}
      style={{
        width: "100%",
        padding: "10px",
        borderRadius: "6px",
        border: "1px solid #ccc",
        marginTop: "10px",
      }}
    />
  </StandaloneSearchBox>
)}
              <button onClick={() => setMapOpen(true)}>
                📍 Select from Map
              </button>
            </AddressContainer>

            {mapOpen && (
<MapOverlay>
  <FloatingCard>
<CloseButton>
    <button onClick={() => setMapOpen(false)}>❌ Close</button>
  </CloseButton> 


    <MapSelector
      onCenterChange={(centerCoords) => {
        setCoords(centerCoords); // Keep coords in sync with map center
      }}
    />

    <SelectLocationButton
      onClick={async () => {
        if (!coords) {
          alert("Please wait for the map to load.");
          return;
        }

        const lat = coords.lat;
        const lng = coords.lng;

        try {
          const res = await fetch(
            `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=AIzaSyBD3BLOkikS7bbiVQjxaaDetS0tqXZaWg8`
          );
          const data = await res.json();
          const address = data.results?.[0]?.formatted_address || "Selected Location";
          setStreetAddress(address);
          setMapOpen(false);
        } catch (err) {
          console.error("Failed to fetch address", err);
          alert("Failed to select location");
        }
      }}
    >
      ✅ Select This Location
    </SelectLocationButton>
  </FloatingCard>
</MapOverlay>

            )}

            <CouponBox>
              <label htmlFor="coupon">🎟️ Have a coupon?</label>
              <div className="row">
                <input
                  type="text"
                  id="coupon"
                  placeholder="Enter code..."
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                />
                <button onClick={handleApplyCoupon}>Apply</button>
              </div>
              {discountAmount > 0 && (
                <p className="success">
                  ✅ Discount applied: -${discountAmount.toFixed(2)}
                </p>
              )}
            </CouponBox>
          </CenteredArea>

          {coords && streetAddress && (
            <SummaryBox>
              <h3>🧾 Order Summary</h3>
              <ul>
                <li>
                  <span>Items:</span>
                  <span>
                    {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                  </span>
                </li>
                <li>
                  <span>Subtotal:</span>
                  <span>${subtotal.toFixed(2)}</span>
                </li>
                <li>
                  <span>Tax (10%):</span>
                  <span>${tax.toFixed(2)}</span>
                </li>
                <li>
                  <span>Delivery Fee:</span>
                  <span>${deliveryFee.toFixed(2)}</span>
                </li>
                {discountAmount > 0 && (
                  <li className="discount">
                    <span>Discount:</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </li>
                )}
                <li>
                  <span>
                    <strong>Address: </strong>
                  </span>
                  <span>{streetAddress}</span>
                </li>
                <li className="total">
                  <span>Total:</span>
                  <span>${total.toFixed(2)}</span>
                </li>
              </ul>
              <button onClick={handlePlaceOrder}>✅ Place Order</button>
            </SummaryBox>
          )}
        </Container>
      )}
    </Wrapper>
  );
};

export default CartPage;

const Wrapper = styled.div`
  padding: 30px;
  min-height: 100vh;
  background: #f9f9f9;
`;

const EmptyCart = styled.div`
  text-align: center;
  margin-top: 100px;
  h2 {
    font-size: 24px;
    margin-bottom: 20px;
  }
  button {
    padding: 10px 20px;
    background: #e53935;
    color: white;
    border: none;
    border-radius: 6px;
    cursor: pointer;
  }
`;

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 30px;

  @media (min-width: 992px) {
    flex-direction: row;
    align-items: flex-start;
  }
`;

const CartList = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const AddressContainer = styled.div`
  background: #fff;
  padding: 20px;
  border-radius: 10px;
  margin-bottom: 20px;

  input {
    padding: 10px;
    width: 100%;
    border-radius: 6px;
    border: 1px solid #ccc;
    margin-top: 10px;
  }

  button {
    margin-top: 10px;
    padding: 10px;
    background: #e53935;
    color: white;
    border: none;
    border-radius: 6px;
    cursor: pointer;
  }
`;


const StyledCartItem = styled.div`
  display: flex;
  align-items: center;
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  padding: 16px;
  position: relative;
  gap: 20px;

  img {
    width: 100px;
    height: 100px;
    border-radius: 8px;
    object-fit: cover;
  }

  .info {
    flex: 1;

    h3 {
      margin: 0 0 4px 0;
      font-size: 18px;
    }

    p {
      margin: 4px 0;
      font-size: 14px;
    }

    .quantity {
      display: flex;
      align-items: center;
      gap: 8px;
      margin: 8px 0;

      button {
        width: 32px;
        height: 32px;
        font-size: 18px;
        background: #eee;
        border: none;
        border-radius: 6px;
        cursor: pointer;

        &:hover {
          background: #ddd;
        }
      }

      span {
        font-size: 16px;
        font-weight: bold;
      }
    }
  }
`;

const RemoveButton = styled.button`
  position: absolute;
  top: 12px;
  right: 16px;
  background: none;
  border: none;
  font-size: 18px;
  color: #e53935;
  cursor: pointer;

  &:hover {
    color: #c62828;
  }
`;
const CouponBox = styled.div`
  margin-top: 20px;

  label {
    font-weight: 600;
    display: block;
    margin-bottom: 8px;
  }

  .row {
    display: flex;
    gap: 10px;

    input {
      flex: 1;
      padding: 10px;
      border-radius: 6px;
      border: 1px solid #ccc;
      font-size: 16px;
    }

    button {
      padding: 10px 16px;
      background: #e53935;
      color: white;
      border: none;
      border-radius: 6px;
      font-weight: 500;
      cursor: pointer;
      transition: background 0.2s;

      &:hover {
        background: #c62828;
      }
    }
  }

  .success {
    color: green;
    margin-top: 8px;
    font-size: 14px;
  }
`;
const SummaryBox = styled.div`
  background: white;
  padding: 20px;
  width: 220px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  min-width: 280px;

  h3 {
    margin-bottom: 16px;
    font-size: 20px;
    border-bottom: 1px solid #eee;
    padding-bottom: 8px;
  }

  ul {
    list-style: none;
    padding: 0;
    margin: 0;

    li {
      display: flex;
      justify-content: space-between;
      margin-bottom: 10px;
      font-size: 15px;
    }

    .discount {
      color: green;
    }

    .total {
      font-weight: bold;
      font-size: 18px;
      border-top: 1px solid #eee;
      padding-top: 8px;
    }
  }

  button {
    width: 100%;
    margin-top: 16px;
    padding: 12px;
    background: #43a047;
    color: white;
    border: none;
    font-size: 16px;
    border-radius: 8px;
    cursor: pointer;
    transition: background 0.2s ease;

    &:hover {
      background: #388e3c;
    }
  }
`;
const CenteredArea = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  flex: 1;
`;
const MapOverlay= styled.div`
  position: fixed;
  top: 0; left: 0;
  width: 100%; height: 100%;
  background: rgba(0, 0, 0, 0.7);
  display: flex; justify-content: center; align-items: center;
  z-index: 1000;
`;

const FloatingCard = styled.div`
  width: 95%;
  max-width: 600px;
  background: white;
  padding: 1rem;
  border-radius: 12px;
  box-shadow: 0 6px 20px rgba(0,0,0,0.3);
  position: relative;
`;
const CloseButton = styled.button`
  background: transparent;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0.3rem 0.6rem;
  border-radius: 50%;
  transition: background 0.3s ease;

  &:hover {
    background-color: #f0f0f0;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px #aaa;
  }
`;


const SelectLocationButton = styled.button`
  background-color: #4caf50;
  color: white;
  padding: 0.6rem 1.2rem;
  border: none;
  border-radius: 8px;
  margin-top: 10px;
  cursor: pointer;
  font-weight: bold;

  &:hover {
    background-color: #43a047;
  }
`;
