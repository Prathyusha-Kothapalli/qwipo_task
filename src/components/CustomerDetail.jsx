import React, { useEffect, useState } from "react";
import api from "../api/api.jsx";
import { useParams, Link } from "react-router-dom";

const CustomerDetail = () => {
  const { id } = useParams();
  const [customer, setCustomer] = useState(null);

  useEffect(() => {
    api.get(`customers/${id}/`).then(res => setCustomer(res.data));
  }, [id]);

  if (!customer) return <div>Loading...</div>;

  return (
    <div className="form-container">
      <h2>{customer.first_name} {customer.last_name}</h2>
      <p>Phone: {customer.phone_number}</p>
      <p>Email: {customer.email}</p>
      <p>Has Only One Address: {customer.has_only_one_address ? "Yes" : "No"}</p>
      <h3>Addresses:</h3>
      <ul>
        {customer.addresses.map(addr => (
          <li key={addr.id}>{addr.address_line}, {addr.city}, {addr.state} - {addr.pincode}</li>
        ))}
      </ul>
      <Link to={`/add-customer/${id}`}>Edit Customer</Link>
    </div>
  );
};

export default CustomerDetail;
