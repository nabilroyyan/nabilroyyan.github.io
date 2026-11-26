import CrudTable from "./components/CrudTable";

const fields = [
  { name: "title", label: "Judul", type: "text", required: true },
  { name: "organization", label: "Institusi / Organisasi", type: "text" },
  { name: "start_year", label: "Tahun Mulai", type: "text" },
  { name: "end_year", label: "Tahun Selesai", type: "text", hint: "Contoh: Sekarang" },
  { name: "description", label: "Deskripsi", type: "textarea" },
  { name: "sort_order", label: "Urutan", type: "number" },
];

const ExperiencesAdmin = () => (
  <CrudTable
    title="Pengalaman"
    endpoint="/experiences"
    itemLabel="pengalaman"
    fields={fields}
    columns={["title", "organization", "start_year", "end_year"]}
  />
);

export default ExperiencesAdmin;
