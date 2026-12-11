import { useEffect, useState } from "react";
import { getErrorMessage } from "../../services/api.js";

const EMPTY = { name: "", description: "" };

// Component CRUD dùng chung cho Loại sản phẩm và Thương hiệu (cùng cấu trúc name + description)
export default function NamedEntityCrud({ title, service }) {
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function load() {
    try {
      setRows(await service.getAll());
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  useEffect(() => {
    load();
  }, []);

  function startEdit(row) {
    setEditingId(row.id);
    setForm({ name: row.name, description: row.description || "" });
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
    try {
      if (editingId) {
        await service.update(editingId, form);
        setMessage("Cập nhật thành công");
      } else {
        await service.create(form);
        setMessage("Thêm mới thành công");
      }
      reset();
      load();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Bạn chắc chắn muốn xóa?")) return;
    setError("");
    try {
      await service.remove(id);
      setMessage("Đã xóa");
      load();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  return (
    <div>
      <h1>{title}</h1>

      <form className="card form" onSubmit={handleSubmit}>
        <h3>{editingId ? `Sửa #${editingId}` : "Thêm mới"}</h3>
        <label>
          Tên
          <input required maxLength={100} value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </label>
        <label>
          Mô tả
          <input maxLength={500} value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </label>
        <div className="row">
          <button type="submit">{editingId ? "Lưu" : "Thêm"}</button>
          {editingId && <button type="button" onClick={reset}>Hủy</button>}
        </div>
      </form>

      {error && <p className="error">{error}</p>}
      {message && <p className="success-text">{message}</p>}

      <table>
        <thead>
          <tr><th>ID</th><th>Tên</th><th>Mô tả</th><th></th></tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.name}</td>
              <td>{r.description}</td>
              <td className="row">
                <button onClick={() => startEdit(r)}>Sửa</button>
                <button className="danger" onClick={() => handleDelete(r.id)}>Xóa</button>
              </td>
            </tr>
          ))}
          {rows.length === 0 && <tr><td colSpan={4} className="muted">Chưa có dữ liệu</td></tr>}
        </tbody>
      </table>
    </div>
  );
}
