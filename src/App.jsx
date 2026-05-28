import React, {
  useState,
  useEffect,
  createContext,
  useContext,
} from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import API from "./api/axios";


import AdminLogin from "./pages/admin/AdminLogin";
import AdminLayout from "./layouts/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import Products from "./pages/admin/Products";
import Staff from "./pages/admin/Staff";
import Accounts from "./pages/admin/Accounts";
import Bills from "./pages/admin/Bills";


import CustomerLogin from "./pages/customer/CustomerLogin";
import CustomerRegister from "./pages/customer/CustomerRegister";
import CustomerLayout from "./layouts/CustomerLayout";
import CustomerDashboard from "./pages/customer/CustomerDashboard";
import CustomerCart from "./pages/customer/CustomerCart";
import CustomerOrders from "./pages/customer/CustomerOrders";


import StaffLogin from "./pages/staff/StaffLogin";
import StaffLayout from "./layouts/StaffLayout";
import StaffNewBill from "./pages/staff/StaffNewBill";
import StaffBills from "./pages/staff/StaffBills";


export const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);


const ProtectedRoute = ({ children, isAuthenticated, authChecked }) => {
  if (!authChecked) {
    return (
      <div className="flex items-center justify-center min-h-screen text-xl font-semibold">
        Loading...
      </div>
    );
  }
  return isAuthenticated ? children : <Navigate to="/" replace />;
};



const CustomerRoute = ({ children, isCustomerAuthenticated, authChecked }) => {
  if (!authChecked) {
    return (
      <div className="flex items-center justify-center min-h-screen text-xl font-semibold">
        Loading...
      </div>
    );
  }
  return isCustomerAuthenticated ? children : <Navigate to="/customer/login" replace />;
};



const StaffRoute = ({ children, isStaffAuthenticated, authChecked }) => {
  if (!authChecked) {
    return (
      <div className="flex items-center justify-center min-h-screen text-gray-500 text-sm">
        Loading...
      </div>
    );
  }
  return isStaffAuthenticated ? children : <Navigate to="/staff/login" replace />;
};


const StaffRoutes = ({ isStaffAuthenticated, staffAuthChecked }) => {
  const location = useLocation();

  return (
    <Route
      path="/staff"
      element={
        <StaffRoute
          isStaffAuthenticated={isStaffAuthenticated}
          authChecked={staffAuthChecked}
        >
          <StaffLayout />
        </StaffRoute>
      }
    >
      {/* key={location.key} ensures StaffNewBill fully resets on every navigation */}
      <Route
        path="new-bill"
        element={<StaffNewBill key={location.key} />}
      />
      <Route
        path="bills"
        element={<StaffBills />}
      />
    </Route>
  );
};


const App = () => {


  const [adminAuthChecked, setAdminAuthChecked]   = useState(false);
  const [isAuthenticated, setIsAuthenticated]     = useState(false);

  
  const [customerAuthChecked, setCustomerAuthChecked]         = useState(false);
  const [isCustomerAuthenticated, setIsCustomerAuthenticated] = useState(false);

  
  const [staffAuthChecked, setStaffAuthChecked]       = useState(false);
  const [isStaffAuthenticated, setIsStaffAuthenticated] = useState(false);


  useEffect(() => {
    const isCustomerRoute = window.location.pathname.startsWith("/customer");
    const isStaffRoute    = window.location.pathname.startsWith("/staff");

    
    const checkAdminAuth = async () => {
      try {
        await API.get("/auth/admin/me");
        setIsAuthenticated(true);
      } catch {
        setIsAuthenticated(false);
      } finally {
        setAdminAuthChecked(true);
      }
    };

    
    const checkCustomerAuth = async () => {
      try {
        await API.get("/auth/customer/me");
        setIsCustomerAuthenticated(true);
      } catch {
        setIsCustomerAuthenticated(false);
      } finally {
        setCustomerAuthChecked(true);
      }
    };

    
    const checkStaffAuth = async () => {
      try {
        await API.get("/auth/staff/me");
        setIsStaffAuthenticated(true);
      } catch {
        setIsStaffAuthenticated(false);
      } finally {
        setStaffAuthChecked(true);
      }
    };

    
    if (isCustomerRoute) {
      checkCustomerAuth();
      setAdminAuthChecked(true);
      setStaffAuthChecked(true);
    } else if (isStaffRoute) {
      checkStaffAuth();
      setAdminAuthChecked(true);
      setCustomerAuthChecked(true);
    } else {
      checkAdminAuth();
      setCustomerAuthChecked(true);
      setStaffAuthChecked(true);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        setIsAuthenticated,
        setIsCustomerAuthenticated,
        setIsStaffAuthenticated,
      }}
    >
      <BrowserRouter>
        <Routes>

          
          <Route path="/" element={<AdminLogin />} />

          <Route
            path="/admin"
            element={
              <ProtectedRoute
                isAuthenticated={isAuthenticated}
                authChecked={adminAuthChecked}
              >
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="products"  element={<Products />} />
            <Route path="staff"     element={<Staff />} />
            <Route path="accounts"  element={<Accounts />} />
            <Route path="bills"     element={<Bills />} />
          </Route>

          
          <Route path="/customer/login"    element={<CustomerLogin />} />
          <Route path="/customer/register" element={<CustomerRegister />} />

          <Route
            path="/customer"
            element={
              <CustomerRoute
                isCustomerAuthenticated={isCustomerAuthenticated}
                authChecked={customerAuthChecked}
              >
                <CustomerLayout />
              </CustomerRoute>
            }
          >
            <Route path="dashboard" element={<CustomerDashboard />} />
            <Route path="cart"      element={<CustomerCart />} />
            <Route path="orders"    element={<CustomerOrders />} />
          </Route>


          <Route path="/staff/login" element={<StaffLogin />} />

          <Route
            path="/staff"
            element={
              <StaffRoute
                isStaffAuthenticated={isStaffAuthenticated}
                authChecked={staffAuthChecked}
              >
                <StaffLayout />
              </StaffRoute>
            }
          >
            {/* key={location.key} — har baar new-bill pe navigate karne par
                StaffNewBill fresh mount hoga, purana customer/cart reset ho jayega */}
            <Route
              path="new-bill"
              element={<StaffNewBillWithKey />}
            />
            <Route path="bills" element={<StaffBills />} />
          </Route>

          {/* ================= FALLBACK ================= */}
          <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
      </BrowserRouter>
    </AuthContext.Provider>
  );
};


const StaffNewBillWithKey = () => {
  const location = useLocation();
  return <StaffNewBill key={location.key} />;
};

export default App;