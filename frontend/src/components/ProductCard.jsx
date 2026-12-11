import { useState } from "react";
import { formatPrice } from "../utils/format.js";

export default function ProductCard({ product, onAdd }) {
  const [qty, setQty] = useState(1);
  const outOfStock = product.quantity <= 0;

  return (
    <div className="card">
      <h3>{product.name}</h3>
      <p className="muted">{product.brandName} · {product.categoryName}</p>
      <p className="price">{formatPrice(product.price)}</p>
      <p className="muted">Còn lại: {product.quantity}</p>
      <div className="row">
        <input
          type="number"
          min="1"
          max={product.quantity}
          value={qty}
          disabled={outOfStock}
          onChange={(e) => setQty(e.target.value)}
        />
        <button disabled={outOfStock} onClick={() => onAdd(product, qty)}>
          {outOfStock ? "Hết hàng" : "Thêm vào giỏ"}
        </button>
      </div>
    </div>
  );
}
