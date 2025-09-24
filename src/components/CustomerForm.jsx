import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function CustomerForm() {
  const { id } = useParams(); 
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    phone_number: "",
    email: "",
  });

  const [loading, setLoading] = useState(false);

 
  useEffect(() => {
    if (id) {
      setLoading(true);
      axios
        .get(`http://127.0.0.1:8000/api/customers/${id}/`)
        .then((res) => setFormData(res.data))
        .catch((err) => alert("Error fetching customer data"))
        .finally(() => setLoading(false));
    }
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (id) {
        
        await axios.patch(`http://127.0.0.1:8000/api/customers/${id}/`, formData);
        alert("Customer updated successfully!");
      } else {
       
        await axios.post("http://127.0.0.1:8000/api/customers/", formData);
        alert("Customer added successfully!");
      }

      navigate("/"); 
    } catch (err) {
      console.error("Error saving customer:", err.response?.data || err.message);

      
      if (err.response?.data) {
        const errors = Object.entries(err.response.data)
          .map(([field, msgs]) => `${field}: ${msgs.join(", ")}`)
          .join("\n");
        alert(`Error saving customer:\n${errors}`);
      } else {
        alert("Error saving customer");
      }
    }
  };

  if (loading) return <div>Loading customer data...</div>;

  return (
    <div className="form-container">
      <h2>{id ? "Edit Customer" : "Add Customer"}</h2>
      <form className="form" onSubmit={handleSubmit}>
        <label>First Name</label>
        <input type="text" name="first_name" value={formData.first_name} onChange={handleChange} required />

        <label>Last Name</label>
        <input type="text" name="last_name" value={formData.last_name} onChange={handleChange} required />

        <label>Phone Number</label>
        <input type="text" name="phone_number" value={formData.phone_number} onChange={handleChange} required />

        <label>Email</label>
        <input type="email" name="email" value={formData.email} onChange={handleChange} />

        <button type="submit">{id ? "Update Customer" : "Add Customer"}</button>
      </form>
    </div>
  );
}

export default CustomerForm;
