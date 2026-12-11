import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { productService } from "../../services/productService.js";
import { categoryService } from "../../services/categoryService.js";
import { brandService } from "../../services/brandService.js";
import { orderService } from "../../services/orderService.js";
import { getErrorMessage } from "../../services/api.js";

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([
      productService.getAll(),
      categoryService.getAll(),
      brandService.getAll(),
      orderService.getAll(),
    ])
      .then(([products, categories, brands, orders]) => {
        const revenue = orders
          .filter((o) => o.status !== "CANCELLED")
          .reduce((sum, o) => sum + Number(o.totalAmount), 0);
        setStats({
          products: products.length,
          categories: categories.length,
          brands: brands.length,
          orders: orders.length,
          revenue,
        });
      })
      .catch((err) => setError(getErrorMessage(err)));
  }, []);

  if (error) return <p className="error">{error}</p>;
  if (!stats) return <p className="muted">Đang tải...</p>;

  const cards = [
    { label: "Sản phẩm", value: stats.products, to: "/admin/products" },
    { label: "Loại sản phẩm", value: stats.categories, to: "/admin/categories" },
    { label: "Thương hiệu", value: stats.brands, to: "/admin/brands" },
    { label: "Đơn hàng", value: stats.orders, to: "/admin/orders" },
  ];

  return (
    <div>
      <h1>Dashboard</h1>
      <div className="grid-4">
        {cards.map((c) => (
          <Link key={c.label} to={c.to} className="card stat">
            <span className="muted">{c.label}</span>
            <strong>{c.value}</strong>
          </Link>
        ))}
      </div>
      <p className="muted">Doanh thu (không tính đơn đã hủy): {stats.revenue.toLocaleString("vi-VN")} ₫</p>
    </div>
  );
}
