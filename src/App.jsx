import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import "./App.css";
import CustomerForm from "./components/CustomerForm";
import AddressForm from "./components/AddressForm";
import CustomerList from "./components/CustomerList";
import AddressList from "./components/AddressList";
import CustomerDetail from "./components/CustomerDetail";
import CustomerProfile from "./components/CustomerProfile"; 

function App() {
  return (
    <Router>
      <div>
        
        <div className="navbar">
          <a href="/">Customers</a>
          <a href="/add-customer">Add Customer</a>
          <a href="/addresses">Addresses</a>
          <a href="/add-address">Add Address</a>
        </div>

        
        <div className="container">
          <Routes>
            
            <Route
              path="/add-customer"
              element={
                <div className="center-wrapper">
                  <CustomerForm />
                </div>
              }
            />
            <Route
              path="/add-customer/:id"
              element={
                <div className="center-wrapper">
                  <CustomerForm />
                </div>
              }
            />

            
            <Route
              path="/add-address"
              element={
                <div className="center-wrapper">
                  <AddressForm />
                </div>
              }
            />
            <Route
              path="/add-address/:id"
              element={
                <div className="center-wrapper">
                  <AddressForm />
                </div>
              }
            />

            
            <Route
              path="/"
              element={
                <div className="center-wrapper">
                  <CustomerList />
                </div>
              }
            />

            
            <Route
              path="/addresses"
              element={
                <div className="center-wrapper">
                  <AddressList />
                </div>
              }
            />

            
            <Route
              path="/customers/:id/detail"
              element={
                <div className="center-wrapper">
                  <CustomerDetail />
                </div>
              }
            />

            
            <Route
              path="/customers/:id"
              element={
                <div className="center-wrapper">
                  <CustomerProfile />
                </div>
              }
            />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
