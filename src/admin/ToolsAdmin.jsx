import CrudTable from "./components/CrudTable";

const fields = [
  { name: "name", label: "Nama", type: "text", required: true },
  { name: "category", label: "Kategori / Keterangan", type: "text" },
  { name: "description", label: "Deskripsi", type: "text" },
  { name: "image", label: "Gambar", type: "image" },
  { name: "sort_order", label: "Urutan", type: "number" },
];

const ToolsAdmin = () => (
  <CrudTable
    title="Tools"
    endpoint="/tools"
    itemLabel="tool"
    fields={fields}
    columns={["image", "name", "category", "sort_order"]}
  />
);

export default ToolsAdmin;
