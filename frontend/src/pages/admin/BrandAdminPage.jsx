import NamedEntityCrud from "../../components/admin/NamedEntityCrud.jsx";
import { brandService } from "../../services/brandService.js";

export default function BrandAdminPage() {
  return <NamedEntityCrud title="Quản lý thương hiệu" service={brandService} />;
}
