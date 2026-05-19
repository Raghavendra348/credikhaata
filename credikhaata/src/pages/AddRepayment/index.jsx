import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../../components/Navbar";

import "./index.css";

function AddRepayment() {
  const customers =
    JSON.parse(
      localStorage.getItem(
        "customers"
      )
    ) || [];

  const navigate =
    useNavigate();

  const [loanId,
    setLoanId] =
    useState("");

  const [amount,
    setAmount] =
    useState("");

  const [date, setDate] =
    useState("");

 const handleSubmit = (
  e
) => {
  e.preventDefault();

  if (
    !loanId ||
    !amount ||
    !date
  ) {
    alert(
      "All fields required"
    );
    return;
  }

  const updated =
    customers.map(
      (customer) => {
        customer.loans.forEach(
          (loan) => {
            if (
              loan.id ===
              Number(
                loanId
              )
            ) {
              const payment =
                Number(
                  amount
                );

              if (
                payment >
                loan.remainingBalance
              ) {
                alert(
                  "Amount exceeds remaining balance"
                );
                return;
              }

              loan.remainingBalance -=
                payment;

              loan.repayments.push(
                {
                  amount:
                    payment,
                  date
                }
              );
            }
          }
        );

        return customer;
      }
    );

  localStorage.setItem(
    "customers",
    JSON.stringify(
      updated
    )
  );

  alert(
    "Repayment Added"
  );

  navigate(
    "/dashboard"
  );
};

  return (
    <>
      <Navbar />

      <div className="repayment-container">
        <form
          className="repayment-form"
          onSubmit={
            handleSubmit
          }
        >
          <h1>
            Add Repayment
          </h1>

          <select
            value={loanId}
            onChange={(
              e
            ) =>
              setLoanId(
                e.target
                  .value
              )
            }
          >
            <option value="">
              Select Loan
            </option>

            {customers.flatMap(
              (
                customer
              ) =>
                customer.loans.map(
                  (
                    loan
                  ) => (
                    <option
                      key={
                        loan.id
                      }
                      value={
                        loan.id
                      }
                    >
                      {
                        customer.name
                      }
                      {" - "}
                      {
                        loan.item
                      }
                    </option>
                  )
                )
            )}
          </select>

          <input
            type="number"
            placeholder="Repayment Amount"
            value={amount}
            onChange={(e) =>
              setAmount(
                e.target.value
              )
            }
          />

          <input
            type="date"
            value={date}
            onChange={(e) =>
              setDate(
                e.target.value
              )
            }
          />

          <button type="submit">
            Save
          </button>
        </form>
      </div>
    </>
  );
}

export default AddRepayment;