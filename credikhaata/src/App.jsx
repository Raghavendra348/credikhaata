import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import AddCustomer from "./pages/AddCustomer";
import CustomerDetail from "./pages/CustomerDetail";
import AddLoan from "./pages/AddLoan";
import AddRepayment from "./pages/AddRepayment";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route
        path="/signup"
        element={<Signup />}
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/add-customer"
        element={
          <ProtectedRoute>
            <AddCustomer />
          </ProtectedRoute>
        }
      />

      <Route
        path="/customer/:id"
        element={
          <ProtectedRoute>
            <CustomerDetail />
          </ProtectedRoute>
        }
      />

      <Route
        path="/add-loan"
        element={
          <ProtectedRoute>
            <AddLoan />
          </ProtectedRoute>
        }
      />

      <Route
        path="/add-repayment"
        element={
          <ProtectedRoute>
            <AddRepayment />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;