import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddressList() {
  const [addresses, setAddresses] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/addresses/")
      .then((res) => setAddresses(res.data))
      .catch(() => alert("Error fetching addresses"));
  }, []);

  const handleEditAddress = (id) => {
    navigate(`/add-address/${id}`); 
  };

  const handleDeleteAddress = async (id) => {
    if (!window.confirm("Are you sure you want to delete this address?")) return;
    try {
      await axios.delete(`http://127.0.0.1:8000/api/addresses/${id}/`);
      setAddresses(addresses.filter(a => a.id !== id));
      alert("Address deleted successfully!");
    } catch (err) {
      alert("Error deleting address");
    }
  };

  return (
    <div className="tables-wrapper">
      <h3>Customer Addresses</h3>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Address Line</th>
              <th>City</th>
              <th>State</th>
              <th>PinCode</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {addresses.map((addr) => (
              <tr key={addr.id}>
                <td>{addr.customer}</td>
                <td>{addr.address_line}</td>
                <td>{addr.city}</td>
                <td>{addr.state}</td>
                <td>{addr.pincode}</td>
                <td>
                  <button className = "edit-btn" onClick={() => handleEditAddress(addr.id)} >Edit</button>
                  <button className = "delete-btn" onClick={() => handleDeleteAddress(addr.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AddressList;
