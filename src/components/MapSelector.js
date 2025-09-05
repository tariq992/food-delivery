import React, { useRef } from "react";
import { GoogleMap, useLoadScript } from "@react-google-maps/api";

const containerStyle = {
  width: "100%",
  height: "400px",
};

const defaultCenter = {
  lat: 30.0525696,
  lng: 70.6319896,
};

const MapSelector = ({ onCenterChange, coords = defaultCenter }) => {
  const mapRef = useRef(null);

  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: "AIzaSyBD3BLOkikS7bbiVQjxaaDetS0tqXZaWg8",
  });

  const handleOnLoad = (map) => {
    mapRef.current = map;
  };

  const handleOnIdle = () => {
    const map = mapRef.current;
    if (map) {
      const center = map.getCenter();
      if (center) {
        onCenterChange({
          lat: center.lat(),
          lng: center.lng(),
        });
      }
    }
  };

  if (loadError) return <div>Error loading maps</div>;
  if (!isLoaded) return <div>Loading...</div>;

  return (
    <div style={{ position: "relative" }}>
      {/* Fixed Center Pin */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -100%)",
          zIndex: 999,
          fontSize: "32px",
        }}
      >
        📍
      </div>

      {/* Google Map */}
<GoogleMap
  mapContainerStyle={containerStyle}
  center={coords}
  zoom={15}
  onIdle={handleOnIdle}
  onLoad={handleOnLoad}
/>

    </div>
  );
};

export default MapSelector;
