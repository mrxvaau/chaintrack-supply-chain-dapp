import { Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import AddProduct from "./pages/AddProduct";
import TransferProduct from "./pages/TransferProduct";
import VerifyProduct from "./pages/VerifyProduct";

export default function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/add" element={<AddProduct />} />
          <Route path="/transfer" element={<TransferProduct />} />
          <Route path="/verify" element={<VerifyProduct />} />
        </Route>
      </Routes>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "rgba(8, 13, 32, 0.94)",
            border: "1px solid rgba(125, 211, 252, 0.2)",
            color: "#dbeafe",
            backdropFilter: "blur(14px)"
          }
        }}
      />
    </>
  );
}
