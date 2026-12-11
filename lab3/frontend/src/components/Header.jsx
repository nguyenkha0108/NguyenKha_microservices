import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function Header() {
  const { count } = useCart();
  return (
    <header className="header">
      <Link to="/" className="brand">ShopOnline</Link>
      <nav>
        <NavLink to="/" end>Trang chủ</NavLink>
        <NavLink to="/products">Sản phẩm</NavLink>
        <NavLink to="/admin">Quản trị</NavLink>
      </nav>
      <Link to="/products" className="cart-badge" title="Giỏ hàng">
        🛒 <span>{count}</span>
      </Link>
    </header>
  );
}
