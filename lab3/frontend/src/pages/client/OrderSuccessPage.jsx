import { Link, useLocation } from "react-router-dom";
import { formatPrice } from "../../utils/format.js";

export default function OrderSuccessPage() {
  const order = useLocation().state?.order;

  if (!order) {
    return (
      <div className="hero">
        <p>Không có thông tin đơn hàng.</p>
        <Link to="/products">Quay lại danh sách sản phẩm</Link>
      </div>
    );
  }

  return (
    <div className="card success">
      <h2>Đặt hàng thành công!</h2>
      <p>Mã đơn hàng: <strong>#{order.id}</strong></p>
      <p>Tổng tiền: <strong>{formatPrice(order.totalAmount)}</strong></p>
      <ul>
        {order.items.map((i) => (
          <li key={i.productId}>
            {i.productName} × {i.quantity} = {formatPrice(i.lineTotal)}
          </li>
        ))}
      </ul>
      <Link to="/products">Tiếp tục mua hàng</Link>
    </div>
  );
}
