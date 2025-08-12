import React, { useState } from "react";

function AddParcel() {
  const [senderName, setSenderName] = useState("");
  const [receiverName, setReceiverName] = useState("");
  const [pickupAddress, setPickupAddress] = useState("");
  const [dropoffAddress, setDropoffAddress] = useState("");
  const [weight, setWeight] = useState("");
  const [status, setStatus] = useState("Pending");
  const [message, setMessage] = useState("");

  const handleAddParcel = async () => {
    if (!senderName || !receiverName || !pickupAddress || !dropoffAddress || !weight) {
      setMessage("Please fill all fields");
      return;
    }

    try {
      const response = await fetch("http://127.0.0.1:5000/api/add_parcel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sender_name: senderName,
          receiver_name: receiverName,
          pickup_address: pickupAddress,
          dropoff_address: dropoffAddress,
          weight,
          status
        })
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(data.message || "Parcel added successfully!");
        // Clear form
        setSenderName("");
        setReceiverName("");
        setPickupAddress("");
        setDropoffAddress("");
        setWeight("");
        setStatus("Pending");
      } else {
        setMessage(data.message || "Failed to add parcel");
      }
    } catch (error) {
      setMessage("Error connecting to server");
    }
  };

  return (
    <div style={{ border: "1px solid gray", padding: "20px", marginTop: "20px" }}>
      <h2>Add Parcel</h2>
      <input
        type="text"
        placeholder="Sender Name"
        value={senderName}
        onChange={(e) => setSenderName(e.target.value)}
      />
      <br />
      <input
        type="text"
        placeholder="Receiver Name"
        value={receiverName}
        onChange={(e) => setReceiverName(e.target.value)}
      />
      <br />
      <input
        type="text"
        placeholder="Pickup Address"
        value={pickupAddress}
        onChange={(e) => setPickupAddress(e.target.value)}
      />
      <br />
      <input
        type="text"
        placeholder="Drop-off Address"
        value={dropoffAddress}
        onChange={(e) => setDropoffAddress(e.target.value)}
      />
      <br />
      <input
        type="number"
        placeholder="Weight (kg)"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />
      <br />
      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="Pending">Pending</option>
        <option value="In Transit">In Transit</option>
        <option value="Delivered">Delivered</option>
      </select>
      <br />
      <button onClick={handleAddParcel}>Add Parcel</button>
      {message && <p>{message}</p>}
    </div>
  );
}

export default AddParcel;
