import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="hero">
      <h1>Chào mừng đến với ShopOnline</h1>
      <p>Chọn sản phẩm, thêm vào giỏ và đặt hàng ngay.</p>
      <Link to="/products" className="button-link">Xem sản phẩm</Link>
    </div>
  );
}
