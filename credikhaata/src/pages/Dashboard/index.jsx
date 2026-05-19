import { useEffect, useState } from "react";

import Navbar from "../../components/Navbar";
import CustomerCard from "../../components/CustomerCard";

import "./index.css";

function Dashboard() {
  const [customers,
    setCustomers] =
    useState([]);

  useEffect(() => {
    const savedCustomers =
      JSON.parse(
        localStorage.getItem(
          "customers"
        )
      ) || [];

    setCustomers(
      savedCustomers
    );
  }, []);

  return (
    <>
      <Navbar />

      <div className="dashboard">
        <h1>
          Customer Dashboard
        </h1>

        {customers.length ===
        0 ? (
          <p>
            No Customers Added
          </p>
        ) : (
          <div className="grid">
            {customers.map(
              (
                customer
              ) => (
                <CustomerCard
                  key={
                    customer.id
                  }
                  customer={
                    customer
                  }
                />
              )
            )}
          </div>
        )}
      </div>
    </>
  );
}

export default Dashboard;