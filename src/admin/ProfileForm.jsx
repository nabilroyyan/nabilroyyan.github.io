import { useCallback, useEffect, useState } from "react";
import { api } from "../lib/store";
import FileField from "./components/FileField";

const inputClass =
  "w-full px-3 py-2 rounded-lg bg-white/10 text-white placeholder-gray-500 border border-white/10 focus:border-purple-500 focus:outline-none text-sm";

const textFields = [
  { name: "full_name", label: "Nama Lengkap", type: "text" },
  { name: "headline", label: "Kata Pembuka", type: "text", hint: "Contoh: Hi, Saya" },
  { name: "role_title", label: "Peran / Pekerjaan", type: "text" },
  { name: "quote", label: "Kutipan", type: "text" },
  { name: "quote_author", label: "Sumber Kutipan", type: "text" },
  { name: "email", label: "Email", type: "text" },
  { name: "phone", label: "Telepon", type: "text" },
  { name: "location", label: "Lokasi", type: "text" },
  { name: "stat_years", label: "Statistik: Tahun Pengalaman", type: "text" },
  { name: "stat_projects", label: "Statistik: Proyek Selesai", type: "text" },
  { name: "stat_clients", label: "Statistik: Klien Puas", type: "text" },
];

const ProfileForm = () => {
  const [form, setForm] = useState(null);
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    try {
      const data = await api.get("/profile");
      setForm(data || {});
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleChange = (name, value) =>
    setForm((current) => ({ ...current, [name]: value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setStatus({ type: "idle", message: "" });
    try {
      await api.put("/profile", form);
      setStatus({ type: "success", message: "Profil berhasil disimpan." });
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    } finally {
      setSaving(false);
    }
  };

  if (!form) return <p className="text-gray-400">Memuat...</p>;

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="text-2xl font-bold text-white mb-6">Profil</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <label className="block text-sm text-gray-400 mb-1">
            Foto Hero
          </label>
          <FileField
            value={form.hero_image || ""}
            onChange={(value) => handleChange("hero_image", value)}
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm text-gray-400 mb-1">
            File CV (PDF)
          </label>
          <FileField
            value={form.cv_file || ""}
            accept="application/pdf,image/*"
            onChange={(value) => handleChange("cv_file", value)}
          />
        </div>

        {textFields.map((field) => (
          <div key={field.name}>
            <label className="block text-sm text-gray-400 mb-1">
              {field.label}
            </label>
            <input
              type="text"
              value={form[field.name] || ""}
              onChange={(e) => handleChange(field.name, e.target.value)}
              className={inputClass}
            />
            {field.hint && (
              <p className="text-xs text-gray-500 mt-1">{field.hint}</p>
            )}
          </div>
        ))}

        <div className="md:col-span-2">
          <label className="block text-sm text-gray-400 mb-1">
            Deskripsi Singkat (Hero)
          </label>
          <textarea
            value={form.bio || ""}
            onChange={(e) => handleChange("bio", e.target.value)}
            rows={4}
            className={`${inputClass} resize-none`}
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm text-gray-400 mb-1">
            Teks Tentang Saya
          </label>
          <textarea
            value={form.about_text || ""}
            onChange={(e) => handleChange("about_text", e.target.value)}
            rows={5}
            className={`${inputClass} resize-none`}
          />
        </div>
      </div>

      {status.message && (
        <p
          className={`text-sm mt-4 ${
            status.type === "success" ? "text-green-400" : "text-red-400"
          }`}
        >
          {status.message}
        </p>
      )}

      <button
        type="submit"
        disabled={saving}
        className="mt-6 px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold text-sm hover:scale-105 transition-transform disabled:opacity-60"
      >
        {saving ? "Menyimpan..." : "Simpan Profil"}
      </button>
    </form>
  );
};

export default ProfileForm;
