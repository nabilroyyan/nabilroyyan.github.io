import { useCollection } from "../hooks/useContent";
import CrudTable from "./components/CrudTable";

const slugify = (text) =>
  String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const ProjectsAdmin = () => {
  const categories = useCollection("/project-categories") || [];
  const options = categories.map((category) => category.name);

  const fields = [
    { name: "title", label: "Judul", type: "text", required: true },
    { name: "slug", label: "Slug", type: "text", hint: "Kosongkan untuk otomatis" },
    { name: "category", label: "Kategori", type: "select", options },
    { name: "description", label: "Deskripsi Singkat", type: "textarea" },
    { name: "long_description", label: "Deskripsi Lengkap", type: "textarea" },
    { name: "image", label: "Gambar", type: "image" },
    {
      name: "tech",
      label: "Teknologi",
      type: "list",
      hint: "Pisahkan dengan koma, contoh: React, Tailwind",
    },
    { name: "demo_link", label: "Link Demo", type: "text" },
    { name: "github_link", label: "Link GitHub", type: "text" },
    { name: "year", label: "Tahun", type: "text" },
    {
      name: "featured",
      label: "Unggulan",
      type: "checkbox",
      hint: "Tandai sebagai proyek unggulan",
    },
    { name: "sort_order", label: "Urutan", type: "number" },
  ];

  return (
    <CrudTable
      title="Proyek"
      endpoint="/projects"
      itemLabel="proyek"
      fields={fields}
      columns={["image", "title", "category", "year", "featured"]}
      beforeSave={(payload) => ({
        ...payload,
        slug: payload.slug || slugify(payload.title),
      })}
    />
  );
};

export default ProjectsAdmin;
