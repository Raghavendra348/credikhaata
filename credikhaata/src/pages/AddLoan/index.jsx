import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../../components/Navbar";

import "./index.css";

function AddLoan() {
  const customers =
    JSON.parse(
      localStorage.getItem(
        "customers"
      )
    ) || [];

  const navigate =
    useNavigate();

  const [customerId,
    setCustomerId] =
    useState("");

  const [item, setItem] =
    useState("");

  const [amount,
    setAmount] =
    useState("");

  const [dueDate,
    setDueDate] =
    useState("");

  const handleSubmit = (
    e
  ) => {
    e.preventDefault();

    if (
      !customerId ||
      !item ||
      !amount ||
      !dueDate
    ) {
      alert(
        "Fill all fields"
      );
      return;
    }

    const updatedCustomers =
      customers.map(
        (customer) => {
          if (
            customer.id ===
            Number(
              customerId
            )
          ) {
            customer.loans.push(
              {
                id:
                  Date.now(),
                item,
                amount:
                  Number(
                    amount
                  ),
                dueDate,
                remainingBalance:
                  Number(
                    amount
                  ),
                repayments:
                  []
              }
            );
          }

          return customer;
        }
      );

    localStorage.setItem(
      "customers",
      JSON.stringify(
        updatedCustomers
      )
    );

    alert(
      "Loan Added"
    );

    navigate(
      "/dashboard"
    );
  };

  return (
    <>
      <Navbar />

      <div className="loan-container">
        <form
          className="loan-form"
          onSubmit={
            handleSubmit
          }
        >
          <h1>
            Add Loan
          </h1>

          <select
            value={
              customerId
            }
            onChange={(
              e
            ) =>
              setCustomerId(
                e.target
                  .value
              )
            }
          >
            <option value="">
              Select
              Customer
            </option>

            {customers.map(
              (
                customer
              ) => (
                <option
                  key={
                    customer.id
                  }
                  value={
                    customer.id
                  }
                >
                  {
                    customer.name
                  }
                </option>
              )
            )}
          </select>

          <input
            type="text"
            placeholder="Item Sold"
            value={item}
            onChange={(e) =>
              setItem(
                e.target.value
              )
            }
          />

          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) =>
              setAmount(
                e.target.value
              )
            }
          />

          <input
            type="date"
            value={dueDate}
            onChange={(e) =>
              setDueDate(
                e.target.value
              )
            }
          />

          <button type="submit">
            Add Loan
          </button>
        </form>
      </div>
    </>
  );
}

export default AddLoan;