import NamedEntityCrud from "../../components/admin/NamedEntityCrud.jsx";
import { categoryService } from "../../services/categoryService.js";

export default function CategoryAdminPage() {
  return <NamedEntityCrud title="Quản lý loại sản phẩm" service={categoryService} />;
}
