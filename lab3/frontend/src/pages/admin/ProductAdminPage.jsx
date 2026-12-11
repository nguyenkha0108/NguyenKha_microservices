import { useEffect, useState } from "react";
import { productService } from "../../services/productService.js";
import { categoryService } from "../../services/categoryService.js";
import { brandService } from "../../services/brandService.js";
import { getErrorMessage } from "../../services/api.js";
import { formatPrice } from "../../utils/format.js";

const EMPTY = {
  name: "", description: "", price: "", quantity: "0",
  active: true, categoryId: "", brandId: "",
};

export default function ProductAdminPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function loadAll() {
    try {
      const [p, c, b] = await Promise.all([
        productService.getAll(),
        categoryService.getAll(),
        brandService.getAll(),
      ]);
      setProducts(p);
      setCategories(c);
      setBrands(b);
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  useEffect(() => {
    loadAll();
  }, []);

  function startEdit(p) {
    setEditingId(p.id);
    setForm({
      name: p.name,
      description: p.description || "",
      price: p.price,
      quantity: p.quantity,
      active: p.active,
      categoryId: p.categoryId,
      brandId: p.brandId,
    });
    setError("");
    setMessage("");
  }

  function reset() {
    setEditingId(null);
    setForm(EMPTY);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setMessage("");
    // Dữ liệu gửi đi đúng kiểu ProductRequest ở Backend
    const payload = {
      name: form.name.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      quantity: Number(form.quantity),
      active: form.active,
      categoryId: Number(form.categoryId),
      brandId: Number(form.brandId),
    };
    try {
      if (editingId) {
        await productService.update(editingId, payload);
        setMessage("Cập nhật sản phẩm thành công");
      } else {
        await productService.create(payload);
        setMessage("Thêm sản phẩm thành công");
      }
      reset();
      loadAll();
    } catch (err) {
      // Hiển thị lỗi Validation từ Backend (ví dụ: "price: Giá phải lớn hơn 0")
      setError(getErrorMessage(err));
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Bạn chắc chắn muốn xóa sản phẩm này?")) return;
    setError("");
    try {
      await productService.remove(id);
      setMessage("Đã xóa sản phẩm");
      loadAll();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  return (
    <div>
      <h1>Quản lý sản phẩm</h1>

      <form className="card form" onSubmit={handleSubmit}>
        <h3>{editingId ? `Sửa sản phẩm #${editingId}` : "Thêm sản phẩm"}</h3>
        <label>
          Tên sản phẩm
          <input required maxLength={200} value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </label>
        <label>
          Mô tả
          <input maxLength={1000} value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </label>
        <div className="grid-3">
          <label>
            Giá
            <input type="number" min="1" step="1" required value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })} />
          </label>
          <label>
            Số lượng
            <input type="number" min="0" required value={form.quantity}
              onChange={(e) => setForm({ ...form, quantity: e.target.value })} />
          </label>
          <label>
            Đang bán
            <input type="checkbox" checked={form.active}
              onChange={(e) => setForm({ ...form, active: e.target.checked })} />
          </label>
        </div>
        <div className="grid-2">
          <label>
            Loại sản phẩm
            <select required value={form.categoryId}
              onChange={(e) => setForm({ ...form, categoryId: e.target.value })}>
              <option value="">-- Chọn loại --</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </label>
          <label>
            Thương hiệu
            <select required value={form.brandId}
              onChange={(e) => setForm({ ...form, brandId: e.target.value })}>
              <option value="">-- Chọn thương hiệu --</option>
              {brands.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
            </select>
          </label>
        </div>
        <div className="row">
          <button type="submit">{editingId ? "Lưu" : "Thêm"}</button>
          {editingId && <button type="button" onClick={reset}>Hủy</button>}
        </div>
      </form>

      {error && <p className="error">{error}</p>}
      {message && <p className="success-text">{message}</p>}

      <table>
        <thead>
          <tr>
            <th>ID</th><th>Tên</th><th>Loại</th><th>Thương hiệu</th>
            <th>Giá</th><th>SL</th><th>Trạng thái</th><th></th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.categoryName}</td>
              <td>{p.brandName}</td>
              <td>{formatPrice(p.price)}</td>
              <td>{p.quantity}</td>
              <td>{p.active ? "Đang bán" : "Ngừng bán"}</td>
              <td className="row">
                <button onClick={() => startEdit(p)}>Sửa</button>
                <button className="danger" onClick={() => handleDelete(p.id)}>Xóa</button>
              </td>
            </tr>
          ))}
          {products.length === 0 && <tr><td colSpan={8} className="muted">Chưa có sản phẩm</td></tr>}
        </tbody>
      </table>
    </div>
  );
}
