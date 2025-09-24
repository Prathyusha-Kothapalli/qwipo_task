import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api.jsx"; 

const CustomerProfile = () => {
  const { id } = useParams();
  const [customer, setCustomer] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`customers/${id}/`)
      .then(res => setCustomer(res.data))
      .catch(() => alert("Error fetching customer data"));
  }, [id]);

  if (!customer) return <div>Loading customer details...</div>;

  return (
    <div className="form-container">
      <h2>{customer.first_name} {customer.last_name}</h2>
      
   
      <p><strong>Phone:</strong> {customer.phone_number}</p>
      <p><strong>Email:</strong> {customer.email || "N/A"}</p>
      <p><strong>Has Only One Address:</strong> {customer.has_only_one_address ? "Yes" : "No"}</p>

      
      <h3>Addresses:</h3>
      <ul>
        {customer.addresses.length > 0 ? (
          customer.addresses.map(addr => (
            <li key={addr.id}>
              {addr.address_line}, {addr.city}, {addr.state} - {addr.pincode}, {addr.country}
            </li>
          ))
        ) : (
          <li>No addresses available</li>
        )}
      </ul>

      {/* Buttons */}
      <div style={{ marginTop: "20px" }}>
        <button
          onClick={() => navigate(`/add-customer/${customer.id}`)}
          style={{
            padding: "10px 20px",
            background: "#3498db",
            color: "white",
            border: "none",
            borderRadius: "6px",
            marginRight: "10px",
            cursor: "pointer",
          }}
        >
          Edit Customer
        </button>
        <button
          onClick={() => navigate("/")}
          style={{
            padding: "10px 20px",
            background: "#e74c3c",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Back to List
        </button>
      </div>
    </div>
  );
};

export default CustomerProfile;
