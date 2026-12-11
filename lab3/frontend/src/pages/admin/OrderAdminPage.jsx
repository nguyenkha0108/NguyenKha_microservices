import { Fragment, useEffect, useState } from "react";
import { orderService } from "../../services/orderService.js";
import { getErrorMessage } from "../../services/api.js";
import { formatDate, formatPrice, ORDER_STATUSES } from "../../utils/format.js";

export default function OrderAdminPage() {
  const [orders, setOrders] = useState([]);
  const [expandedId, setExpandedId] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function load() {
    try {
      setOrders(await orderService.getAll());
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleStatusChange(order, status) {
    setError("");
    setMessage("");
    try {
      await orderService.update(order.id, { status, shippingAddress: order.shippingAddress });
      setMessage(`Đã cập nhật đơn #${order.id} sang ${status}`);
      load();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Xóa đơn hàng này?")) return;
    setError("");
    try {
      await orderService.remove(id);
      setMessage("Đã xóa đơn hàng");
      load();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  return (
    <div>
      <h1>Quản lý đơn hàng</h1>
      {error && <p className="error">{error}</p>}
      {message && <p className="success-text">{message}</p>}

      <table>
        <thead>
          <tr>
            <th>Mã</th><th>Khách hàng</th><th>Địa chỉ</th><th>Tổng tiền</th>
            <th>Trạng thái</th><th>Ngày tạo</th><th></th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <Fragment key={o.id}>
              <tr>
                <td>#{o.id}</td>
                <td>{o.customerId}</td>
                <td>{o.shippingAddress}</td>
                <td>{formatPrice(o.totalAmount)}</td>
                <td>
                  <select value={o.status} onChange={(e) => handleStatusChange(o, e.target.value)}>
                    {ORDER_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
                <td>{formatDate(o.createdAt)}</td>
                <td className="row">
                  <button onClick={() => setExpandedId(expandedId === o.id ? null : o.id)}>
                    {expandedId === o.id ? "Ẩn" : "Chi tiết"}
                  </button>
                  <button className="danger" onClick={() => handleDelete(o.id)}>Xóa</button>
                </td>
              </tr>
              {expandedId === o.id && (
                <tr>
                  <td colSpan={7}>
                    <ul>
                      {o.items.map((i) => (
                        <li key={i.productId}>
                          {i.productName} — {formatPrice(i.unitPrice)} × {i.quantity} = {formatPrice(i.lineTotal)}
                        </li>
                      ))}
                    </ul>
                  </td>
                </tr>
              )}
            </Fragment>
          ))}
          {orders.length === 0 && <tr><td colSpan={7} className="muted">Chưa có đơn hàng</td></tr>}
        </tbody>
      </table>
    </div>
  );
}
