import React, { useState } from "react";

function RegisterDriver() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleRegister = async () => {
    if (!name || !email || !vehicleNumber || !password) {
      setMessage("All fields are required");
      return;
    }

    try {
      const response = await fetch("http://127.0.0.1:5000/api/register_driver", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          vehicle_number: vehicleNumber,
          password
        })
      });

      const data = await response.json();
      if (response.ok) {
        setMessage(data.message || "Driver registration successful");
        setName("");
        setEmail("");
        setVehicleNumber("");
        setPassword("");
      } else {
        setMessage(data.message || "Registration failed");
      }
    } catch (error) {
      setMessage("Error connecting to server");
    }
  };

  return (
    <div style={{ border: "1px solid gray", padding: "20px", marginTop: "20px" }}>
      <h2>Register Driver</h2>
      <input
        type="text"
        placeholder="Driver Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br />
      <input
        type="email"
        placeholder="Driver Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />
      <input
        type="text"
        placeholder="Vehicle Number"
        value={vehicleNumber}
        onChange={(e) => setVehicleNumber(e.target.value)}
      />
      <br />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />
      <button onClick={handleRegister}>Register Driver</button>
      {message && <p>{message}</p>}
    </div>
  );
}

export default RegisterDriver;
