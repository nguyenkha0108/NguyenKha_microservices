import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductCard from "../../components/ProductCard.jsx";
import Cart from "../../components/Cart.jsx";
import { useCart } from "../../context/CartContext.jsx";
import { productService } from "../../services/productService.js";
import { orderService } from "../../services/orderService.js";
import { getErrorMessage } from "../../services/api.js";

export default function ProductListPage() {
  const navigate = useNavigate();
  const { items, total, addItem, updateQuantity, removeItem, clearCart } = useCart();

  const [products, setProducts] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [customerId, setCustomerId] = useState("1");
  const [shippingAddress, setShippingAddress] = useState("");

  async function loadProducts(kw = "") {
  try {
    setLoading(true);
    setError("");
    const data = await productService.getAll(kw);
    const list = Array.isArray(data) ? data : (data?.content ?? data?.data ?? []);
    setProducts(Array.isArray(list) ? list : []);
  } catch (err) {
    setError(getErrorMessage(err, "Không tải được danh sách sản phẩm"));
    setProducts([]);
  } finally {
    setLoading(false);
  }
}

  useEffect(() => {
    loadProducts();
  }, []);

  function handleSearch(e) {
    e.preventDefault();
    loadProducts(keyword.trim());
  }

  // Quy trình nghiệp vụ: gửi giỏ hàng đến Order Service để tạo đơn
  async function handleCreateOrder() {
    setError("");
    if (items.length === 0) {
      setError("Vui lòng chọn sản phẩm trước khi đặt hàng.");
      return;
    }
    if (!shippingAddress.trim()) {
      setError("Vui lòng nhập địa chỉ giao hàng.");
      return;
    }

    const orderData = {
      customerId: Number(customerId),
      shippingAddress: shippingAddress.trim(),
      items: items.map((i) => ({ productId: i.id, quantity: Number(i.quantity) })),
    };

    try {
      setSubmitting(true);
      const order = await orderService.create(orderData);
      clearCart();
      navigate("/order-success", { state: { order } });
    } catch (err) {
      setError(getErrorMessage(err, "Không thể đặt hàng"));
      // Tải lại danh sách để cập nhật tồn kho mới nhất
      loadProducts(keyword.trim());
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="shop-layout">
      <section>
        <h2>Danh sách sản phẩm</h2>
        <form className="row" onSubmit={handleSearch}>
          <input
            placeholder="Tìm theo tên sản phẩm"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
          <button type="submit">Tìm</button>
        </form>

        {loading && <p className="muted">Đang tải...</p>}
        {!loading && products.length === 0 && <p className="muted">Không có sản phẩm nào.</p>}

        <div className="grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} onAdd={addItem} />
          ))}
        </div>
      </section>

      <aside className="cart-panel">
        <h2>Giỏ hàng ({items.length})</h2>
        <Cart
          items={items}
          total={total}
          onChangeQty={updateQuantity}
          onRemove={removeItem}
        />

        {items.length > 0 && (
          <div className="checkout">
            <label>
              Mã khách hàng
              <input type="number" min="1" value={customerId} onChange={(e) => setCustomerId(e.target.value)} />
            </label>
            <label>
              Địa chỉ giao hàng
              <input value={shippingAddress} onChange={(e) => setShippingAddress(e.target.value)} />
            </label>
            <button className="success-btn" disabled={submitting} onClick={handleCreateOrder}>
              {submitting ? "Đang đặt hàng..." : "Đặt hàng"}
            </button>
          </div>
        )}

        {error && <p className="error">{error}</p>}
      </aside>
    </div>
  );
}
