import React, { useState } from "react";

function TrackParcel() {
  const [trackingId, setTrackingId] = useState("");
  const [parcelData, setParcelData] = useState(null);
  const [error, setError] = useState("");

  const handleTrack = async () => {
    if (!trackingId) {
      setError("Please enter a tracking ID");
      return;
    }
    setError("");

    try {
      const response = await fetch(`http://127.0.0.1:5000/track_parcel/${trackingId}`);
      if (!response.ok) {
        throw new Error("Parcel not found");
      }
      const data = await response.json();
      setParcelData(data);
    } catch (err) {
      setParcelData(null);
      setError(err.message);
    }
  };

  return (
    <div style={{ border: "1px solid gray", padding: "20px", marginTop: "20px" }}>
      <h2>Track Parcel</h2>
      <input
        type="text"
        placeholder="Enter Tracking ID"
        value={trackingId}
        onChange={(e) => setTrackingId(e.target.value)}
      />
      <button onClick={handleTrack}>Track</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {parcelData && (
        <div style={{ marginTop: "10px" }}>
          <p><strong>Tracking ID:</strong> {parcelData.tracking_id}</p>
          <p><strong>Status:</strong> {parcelData.status}</p>
          <p><strong>Location:</strong> {parcelData.location}</p>
        </div>
      )}
    </div>
  );
}

export default TrackParcel;
