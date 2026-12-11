import { NavLink, Outlet } from "react-router-dom";

const links = [
  { to: "/admin", label: "Dashboard", end: true },
  { to: "/admin/products", label: "Sản phẩm" },
  { to: "/admin/categories", label: "Loại sản phẩm" },
  { to: "/admin/brands", label: "Thương hiệu" },
  { to: "/admin/orders", label: "Đơn hàng" },
];

export default function AdminLayout() {
  return (
    <div className="admin-shell">
      <aside className="sidebar">
        <h2>Admin</h2>
        <nav>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end}>
              {l.label}
            </NavLink>
          ))}
        </nav>
        <NavLink to="/" className="back-link">← Về trang khách hàng</NavLink>
      </aside>
      <section className="admin-content">
        <Outlet />
      </section>
    </div>
  );
}
