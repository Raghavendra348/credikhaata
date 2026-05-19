import { useNavigate } from "react-router-dom";

import "./index.css";

function CustomerCard({ customer }) {
  const navigate = useNavigate();

  const today = new Date();

  let totalBalance = 0;
  let overdue = false;
  let nextDueDate = "N/A";

  const unpaidLoans =
    customer.loans?.filter((loan) =>
        loan.remainingBalance > 0
    ) || [];

  unpaidLoans.forEach(
    (loan, index) => {
      totalBalance +=loan.remainingBalance;

      const dueDate =new Date(loan.dueDate);

      if (dueDate < today) {
        overdue = true;
      }

      if (index === 0) {
        nextDueDate =loan.dueDate;
      }
    }
  );

  return (
    <div className={`customer-card ${overdue ? "overdue": ""}`}
      onClick={() =>navigate( `/customer/${customer.id}`)
      }>
      <h2>
        {customer.name}
      </h2>

      <p>
        Outstanding:₹{totalBalance}
      </p>

      <p>
        Next Due: {nextDueDate}
      </p>

      <p className={`status ${overdue ? "danger": "safe"}`}>{overdue ? "Overdue" : "Up-to-date"}</p>
    </div>
  );
}

export default CustomerCard;