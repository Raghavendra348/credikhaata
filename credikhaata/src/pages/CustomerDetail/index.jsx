import { useParams } from "react-router-dom";

import Navbar from "../../components/Navbar";

import "./index.css";

function CustomerDetail() {
  const { id } =
    useParams();

  const customers =
    JSON.parse(
      localStorage.getItem(
        "customers"
      )
    ) || [];

  const customer =
    customers.find(
      (item) =>
        item.id ===
        Number(id)
    );

  const today =
    new Date();

  return (
    <>
      <Navbar />

      <div className="customer-detail">
        <h1>
          {customer?.name}
        </h1>

        <p>
          Phone:
          {
            customer?.phone
          }
        </p>

        <h2>
          Loan History
        </h2>

        {customer?.loans
          ?.length ===
        0 ? (
          <p>
            No Loans Yet
          </p>
        ) : (
          customer.loans.map(
            (
              loan,
              index
            ) => {
              const overdue =
                new Date(
                  loan.dueDate
                ) <
                  today &&
                loan.remainingBalance >
                  0;

              return (
                <div
                  key={
                    index
                  }
                  className={`loan-card ${
                    overdue
                      ? "overdue-loan"
                      : ""
                  }`}
                >
                  <p>
                    <strong>
                      Item:
                    </strong>{" "}
                    {
                      loan.item
                    }
                  </p>

                  <p>
                    <strong>
                      Amount:
                    </strong>{" "}
                    ₹
                    {
                      loan.amount
                    }
                  </p>

                  <p>
                    <strong>
                      Due:
                    </strong>{" "}
                    {
                      loan.dueDate
                    }
                  </p>

                  <p>
                    <strong>
                      Remaining:
                    </strong>{" "}
                    ₹
                    {
                      loan.remainingBalance
                    }
                  </p>

                  <p>
                    <strong>
                      Status:
                    </strong>{" "}
                    {overdue
                      ? "Overdue"
                      : "Active"}
                  </p>

                  <h4>
                    Repayment
                    History
                  </h4>

                  {loan
                    .repayments
                    ?.length ===
                  0 ? (
                    <p>
                      No
                      Repayments
                    </p>
                  ) : (
                    loan.repayments.map(
                      (
                        pay,
                        i
                      ) => (
                        <div
                          key={
                            i
                          }
                          className="repayment-item"
                        >
                          ₹
                          {
                            pay.amount
                          }
                          {" - "}
                          {
                            pay.date
                          }
                        </div>
                      )
                    )
                  )}
                </div>
              );
            }
          )
        )}
      </div>
    </>
  );
}

export default CustomerDetail;