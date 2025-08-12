import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import LoginUser from "./pages/LoginUser";
import LoginDriver from "./pages/LoginDriver";
import RegisterUser from "./pages/RegisterUser";
import RegisterDriver from "./pages/RegisterDriver";
import AddParcel from "./pages/AddParcel";
import TrackParcel from "./pages/TrackParcel";
import MapView from "./pages/MapView";

function App() {
  return (
    <div>
      {/* Simple Navigation */}
      <nav style={{ padding: "10px", background: "#f0f0f0" }}>
        <Link to="/" style={{ marginRight: "10px" }}>Home</Link>
        <Link to="/login-user" style={{ marginRight: "10px" }}>User Login</Link>
        <Link to="/login-driver" style={{ marginRight: "10px" }}>Driver Login</Link>
        <Link to="/register-user" style={{ marginRight: "10px" }}>User Register</Link>
        <Link to="/register-driver" style={{ marginRight: "10px" }}>Driver Register</Link>
        <Link to="/add-parcel" style={{ marginRight: "10px" }}>Add Parcel</Link>
        <Link to="/track-parcel" style={{ marginRight: "10px" }}>Track Parcel</Link>
        <Link to="/map-view">Map View</Link>
      </nav>

      {/* Define Routes */}
      <Routes>
        <Route path="/" element={<h1>Welcome to Parcel Management System</h1>} />
        <Route path="/login-user" element={<LoginUser />} />
        <Route path="/login-driver" element={<LoginDriver />} />
        <Route path="/register-user" element={<RegisterUser />} />
        <Route path="/register-driver" element={<RegisterDriver />} />
        <Route path="/add-parcel" element={<AddParcel />} />
        <Route path="/track-parcel" element={<TrackParcel />} />
        <Route path="/map-view" element={<MapView />} />
      </Routes>
    </div>
  );
}

export default App;
