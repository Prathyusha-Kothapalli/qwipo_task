import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function AddressForm() {
  const { id } = useParams(); 
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    customer: "",
    address_line: "",
    city: "",
    state: "",
    pincode: "",
    country: "India",
  });

  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(false);

 
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/customers/")
      .then((res) => setCustomers(res.data))
      .catch(() => alert("Error fetching customers"));
  }, []);


  useEffect(() => {
    if (id) {
      setLoading(true);
      axios
        .get(`http://127.0.0.1:8000/api/addresses/${id}/`)
        .then((res) => setFormData(res.data))
        .catch(() => alert("Error fetching address data"))
        .finally(() => setLoading(false));
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === "customer" ? parseInt(value) : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (id) {
        await axios.put(`http://127.0.0.1:8000/api/addresses/${id}/`, formData);
        alert("Address updated successfully!");
      } else {
        await axios.post("http://127.0.0.1:8000/api/addresses/", formData);
        alert("Address added successfully!");
      }
      navigate("/addresses");
    } catch (err) {
      console.error("Error saving address:", err.response?.data || err.message);
      if (err.response?.data) {
        const errors = Object.entries(err.response.data)
          .map(([field, msgs]) => `${field}: ${msgs.join(", ")}`)
          .join("\n");
        alert(`Error saving address:\n${errors}`);
      } else {
        alert("Error saving address");
      }
    }
  };

  if (loading) return <div>Loading address data...</div>;

  return (
    <div className="form-container">
      <h2>{id ? "Edit Address" : "Add Address"}</h2>
      <form className="form" onSubmit={handleSubmit}>
        <label>Customer</label>
        <select name="customer" value={formData.customer} onChange={handleChange} required>
          <option value="">Select Customer</option>
          {customers.map((cust) => (
            <option key={cust.id} value={cust.id}>
              {cust.id} - {cust.first_name} {cust.last_name}
            </option>
          ))}
        </select>

        <label>Address Line</label>
        <input type="text" name="address_line" value={formData.address_line} onChange={handleChange} required />

        <label>City</label>
        <input type="text" name="city" value={formData.city} onChange={handleChange} required />

        <label>State</label>
        <input type="text" name="state" value={formData.state} onChange={handleChange} required />

        <label>Pin Code</label>
        <input type="text" name="pincode" value={formData.pincode} onChange={handleChange} required />

        <label>Country</label>
        <input type="text" name="country" value={formData.country} onChange={handleChange} required />

        <button type="submit">{id ? "Update Address" : "Add Address"}</button>
      </form>
    </div>
  );
}

export default AddressForm;
