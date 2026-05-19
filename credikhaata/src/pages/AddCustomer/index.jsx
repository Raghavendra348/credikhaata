import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../../components/Navbar";

import "./index.css";

function AddCustomer() {
  const [name, setName] =
    useState("");

  const [phone, setPhone] =
    useState("");

  const navigate =
    useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !phone) {
      alert(
        "All fields required"
      );
      return;
    }

    const existing =
      JSON.parse(
        localStorage.getItem(
          "customers"
        )
      ) || [];

    const newCustomer = {
      id: Date.now(),
      name,
      phone,
      loans: []
    };

    existing.push(
      newCustomer
    );

    localStorage.setItem(
      "customers",
      JSON.stringify(
        existing
      )
    );

    alert(
      "Customer Added"
    );

    navigate(
      "/dashboard"
    );
  };

  return (
    <>
      <Navbar />

      <div className="form-container">
        <form
          className="customer-form"
          onSubmit={
            handleSubmit
          }
        >
          <h1>
            Add Customer
          </h1>

          <input
            type="text"
            placeholder="Customer Name"
            value={name}
            onChange={(e) =>
              setName(
                e.target.value
              )
            }
          />

          <input
            type="text"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) =>
              setPhone(
                e.target.value
              )
            }
          />

          <button type="submit">
            Add Customer
          </button>
        </form>
      </div>
    </>
  );
}

export default AddCustomer;