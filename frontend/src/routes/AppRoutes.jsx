import { Route, Routes } from "react-router-dom";
import ClientLayout from "../layouts/ClientLayout.jsx";
import AdminLayout from "../layouts/AdminLayout.jsx";
import HomePage from "../pages/client/HomePage.jsx";
import ProductListPage from "../pages/client/ProductListPage.jsx";
import OrderSuccessPage from "../pages/client/OrderSuccessPage.jsx";
import DashboardPage from "../pages/admin/DashboardPage.jsx";
import ProductAdminPage from "../pages/admin/ProductAdminPage.jsx";
import CategoryAdminPage from "../pages/admin/CategoryAdminPage.jsx";
import BrandAdminPage from "../pages/admin/BrandAdminPage.jsx";
import OrderAdminPage from "../pages/admin/OrderAdminPage.jsx";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<ClientLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductListPage />} />
        <Route path="/order-success" element={<OrderSuccessPage />} />
      </Route>

      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="products" element={<ProductAdminPage />} />
        <Route path="categories" element={<CategoryAdminPage />} />
        <Route path="brands" element={<BrandAdminPage />} />
        <Route path="orders" element={<OrderAdminPage />} />
      </Route>

      <Route path="*" element={<p className="page">Không tìm thấy trang.</p>} />
    </Routes>
  );
}
