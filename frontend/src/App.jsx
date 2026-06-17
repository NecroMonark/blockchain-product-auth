import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import AddProduct from "./pages/AddProduct";
import ProductList from "./pages/ProductList";
import VerifyProduct from "./pages/VerifyProduct";
import ScanQR from "./pages/ScanQR";
import Certificate from "./pages/Certificate";
import Certificates from "./pages/Certificates";
import Analytics from "./pages/Analytics";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import EditProduct from "./pages/EditProduct";
import VerificationLogs from "./pages/VerificationLogs";
import Settings from "./pages/Settings";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<Home />}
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
  path="/add-product"
  element={
    <ProtectedRoute>
      <AddProduct />
    </ProtectedRoute>
  }
/>

<Route
  path="/products"
  element={
    <ProtectedRoute>
      <ProductList />
    </ProtectedRoute>
  }
/>


        <Route
          path="/verify"
          element={<VerifyProduct />}
        />

        <Route
          path="/scan"
          element={<ScanQR />}
        />

        <Route
          path="/certificate/:productId"
          element={<Certificate />}
        />

        <Route
  path="/certificates"
  element={
    <ProtectedRoute>
      <Certificates />
    </ProtectedRoute>
  }
/>

<Route
  path="/analytics"
  element={
    <ProtectedRoute>
      <Analytics />
    </ProtectedRoute>
  }
/>

<Route
  path="/logs"
  element={
    <ProtectedRoute>
      <VerificationLogs />
    </ProtectedRoute>
  }
/>

	<Route
  path="/login"
  element={<Login />}
/>

<Route
  path="/edit/:productId"
  element={<EditProduct />}
/>

<Route
  path="/settings"
  element={
    <ProtectedRoute>
      <Settings />
    </ProtectedRoute>
  }
/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
