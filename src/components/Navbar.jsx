import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => (
  <nav>
    <Link to="/">Customer List</Link> |{" "}
    <Link to="/add-customer">Add Customer</Link> |{" "}
    <Link to="/addresses">Address List</Link> |{" "}
    <Link to="/add-address">Add Address</Link>
  </nav>
);

export default Navbar;
