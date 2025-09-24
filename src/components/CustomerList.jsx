import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

function CustomerList() {
  const [customers, setCustomers] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortKey, setSortKey] = useState("id");
  const [sortOrder, setSortOrder] = useState("asc");
  const [isSearched, setIsSearched] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/customers/")
      .then((res) => {
        setCustomers(res.data);
        setFiltered(res.data);
      })
      .catch(() => alert("Error fetching customers"));
  }, []);

  const handleSearch = () => {
    if (!searchTerm.trim()) return;
    const lower = searchTerm.toLowerCase();
    const result = customers.filter(c =>
      c.first_name.toLowerCase().includes(lower) ||
      c.last_name.toLowerCase().includes(lower) ||
      c.email?.toLowerCase().includes(lower) ||
      c.phone_number?.includes(lower) ||
      c.addresses?.some(addr =>
        addr.city.toLowerCase().includes(lower) ||
        addr.state.toLowerCase().includes(lower) ||
        addr.pincode.includes(lower)
      )
    );
    setFiltered(result);
    setIsSearched(true);
  };

  const handleClear = () => {
    setSearchTerm("");
    setFiltered(customers);
    setIsSearched(false);
  };

  const toggleSort = (key) => {
    if (sortKey === key) setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    else {
      setSortKey(key);
      setSortOrder("asc");
    }
  };

  const sortedCustomers = [...filtered].sort((a, b) => {
    let valA = a[sortKey];
    let valB = b[sortKey];
    if (typeof valA === "string") valA = valA.toLowerCase();
    if (typeof valB === "string") valB = valB.toLowerCase();

    if (valA < valB) return sortOrder === "asc" ? -1 : 1;
    if (valA > valB) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this customer?")) return;
    try {
      await axios.delete(`http://127.0.0.1:8000/api/customers/${id}/`);
      setCustomers(customers.filter(c => c.id !== id));
      setFiltered(filtered.filter(c => c.id !== id));
      alert("Customer deleted successfully!");
    } catch (err) {
      alert(err.response?.data?.error || "Error deleting customer");
    }
  };

  return (
    <div className="tables-wrapper">
      <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#2c3e50" }}>Customer Details</h2>

      
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search by Name, Email, Phone, City, State, PIN"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: "10px", width: "350px", border: "1px solid #ccc", borderRadius: "6px", marginRight: "10px", fontSize: "14px" }}
        />
        <button onClick={handleSearch} style={{ padding: "10px 18px", background: "#3498db", color: "white", border: "none", borderRadius: "6px", fontWeight: "bold", cursor: "pointer" }}>Search</button>
        {isSearched && <button onClick={handleClear} style={{ padding: "10px 18px", background: "#e74c3c", color: "white", border: "none", borderRadius: "6px", fontWeight: "bold", cursor: "pointer", marginLeft: "10px" }}>Clear</button>}
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th onClick={() => toggleSort("id")}>ID</th>
              <th onClick={() => toggleSort("first_name")}>Customer</th>
              <th onClick={() => toggleSort("phone_number")}>Phone</th>
              <th onClick={() => toggleSort("email")}>Email</th>
              <th>Has Only One Address</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {sortedCustomers.map((cust) => (
              <tr key={cust.id}>
                <td>{cust.id}</td>
                <td style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  
                  <Link to={`/customers/${cust.id}`}>
                    <img
                      src="https://png.pngtree.com/png-vector/20191110/ourmid/pngtree-avatar-icon-profile-icon-member-login-vector-isolated-png-image_1978396.jpg"
                      alt="Profile"
                      style={{ width: "30px", height: "30px", borderRadius: "50%", cursor: "pointer" }}
                    />
                  </Link>
                  
                  {cust.first_name} {cust.last_name}
                </td>
                <td>{cust.phone_number}</td>
                <td>{cust.email}</td>
                <td>{cust.addresses?.length === 1 ? "Only One Address" : ""}</td>
                <td>
                  <button className="edit-btn" onClick={() => navigate(`/add-customer/${cust.id}`)}>Edit</button>
                  <button className="delete-btn" onClick={() => handleDelete(cust.id)} style={{ marginLeft: "5px" }}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CustomerList;
