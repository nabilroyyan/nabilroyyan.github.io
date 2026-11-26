import CrudTable from "./components/CrudTable";

const fields = [
  { name: "platform", label: "Platform", type: "text", required: true },
  { name: "url", label: "URL", type: "text" },
  {
    name: "icon",
    label: "Ikon Remix Icon",
    type: "text",
    hint: "Contoh: ri-github-fill, ri-instagram-line, ri-mail-line",
  },
  { name: "sort_order", label: "Urutan", type: "number" },
];

const SocialsAdmin = () => (
  <CrudTable
    title="Sosial"
    endpoint="/socials"
    itemLabel="sosial"
    fields={fields}
    columns={["platform", "url", "icon", "sort_order"]}
  />
);

export default SocialsAdmin;
