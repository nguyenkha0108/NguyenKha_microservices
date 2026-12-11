import { formatPrice } from "../utils/format.js";

export default function Cart({ items, total, onChangeQty, onRemove }) {
  if (items.length === 0) {
    return <p className="muted">Giỏ hàng đang trống.</p>;
  }

  return (
    <div>
      <ul className="cart-list">
        {items.map((item) => (
          <li key={item.id}>
            <div>
              <strong>{item.name}</strong>
              <div className="muted">{formatPrice(item.price)}</div>
            </div>
            <div className="row">
              <input
                type="number"
                min="1"
                max={item.stock}
                value={item.quantity}
                onChange={(e) => onChangeQty(item.id, e.target.value)}
              />
              <button className="danger" onClick={() => onRemove(item.id)}>Xóa</button>
            </div>
          </li>
        ))}
      </ul>
      <p className="total">Tổng tiền dự kiến: <strong>{formatPrice(total)}</strong></p>
    </div>
  );
}
