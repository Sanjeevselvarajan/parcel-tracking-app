import React from "react";
import { GoogleMap, LoadScript, Marker, DirectionsRenderer } from "@react-google-maps/api";

const containerStyle = {
  width: "100%",
  height: "500px"
};

// Example coordinates (Bangalore, India)
const pickupLocation = { lat: 12.9716, lng: 77.5946 };
const dropoffLocation = { lat: 12.2958, lng: 76.6394 };

function MapView() {
  const [directions, setDirections] = React.useState(null);

  React.useEffect(() => {
    const directionsService = new window.google.maps.DirectionsService();
    directionsService.route(
      {
        origin: pickupLocation,
        destination: dropoffLocation,
        travelMode: window.google.maps.TravelMode.DRIVING
      },
      (result, status) => {
        if (status === window.google.maps.DirectionsStatus.OK) {
          setDirections(result);
        } else {
          console.error(`Error fetching directions ${result}`);
        }
      }
    );
  }, []);

  return (
    <LoadScript googleMapsApiKey="YOUR_GOOGLE_MAPS_API_KEY">
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={pickupLocation}
        zoom={7}
      >
        <Marker position={pickupLocation} label="Pickup" />
        <Marker position={dropoffLocation} label="Drop-off" />
        {directions && <DirectionsRenderer directions={directions} />}
      </GoogleMap>
    </LoadScript>
  );
}

export default MapView;
