import { useCallback, useEffect, useState } from "react";
import { api } from "../../lib/store";
import { resolveAsset } from "../../lib/asset";
import FileField from "./FileField";

const inputClass =
  "w-full px-3 py-2 rounded-lg bg-white/10 text-white placeholder-gray-500 border border-white/10 focus:border-purple-500 focus:outline-none text-sm";

const blankForm = (fields) =>
  Object.fromEntries(
    fields.map((field) => [
      field.name,
      field.type === "checkbox" ? false : "",
    ]),
  );

const toForm = (fields, item) =>
  Object.fromEntries(
    fields.map((field) => {
      const raw = item?.[field.name];
      if (field.type === "list") {
        return [field.name, Array.isArray(raw) ? raw.join(", ") : ""];
      }
      if (field.type === "checkbox") {
        return [field.name, Boolean(raw)];
      }
      return [field.name, raw ?? ""];
    }),
  );

const toPayload = (fields, form) =>
  Object.fromEntries(
    fields.map((field) => {
      const value = form[field.name];
      if (field.type === "list") {
        return [
          field.name,
          String(value)
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean),
        ];
      }
      if (field.type === "checkbox") return [field.name, value ? 1 : 0];
      if (field.type === "number") {
        return [field.name, value === "" ? 0 : Number(value)];
      }
      return [field.name, value];
    }),
  );

const CrudTable = ({
  title,
  endpoint,
  fields,
  columns,
  itemLabel = "data",
  beforeSave,
}) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setItems(await api.get(endpoint));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [endpoint]);

  useEffect(() => {
    load();
  }, [load]);

  const openCreate = () => setForm(blankForm(fields));
  const openEdit = (item) => setForm(toForm(fields, item));

  const handleChange = (name, value) =>
    setForm((current) => ({ ...current, [name]: value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      let payload = toPayload(fields, form);
      if (beforeSave) payload = beforeSave(payload, form);
      if (form.id) {
        await api.put(`${endpoint}/${form.id}`, payload);
      } else {
        await api.post(endpoint, payload);
      }
      setForm(null);
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm(`Hapus ${itemLabel} ini?`)) return;
    try {
      await api.delete(`${endpoint}/${id}`);
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  const renderCell = (item, name) => {
    const field = fields.find((f) => f.name === name) || {};
    const value = item[name];
    if (field.type === "image") {
      return value ? (
        <img
          src={resolveAsset(value)}
          alt=""
          className="w-12 h-12 rounded object-cover border border-white/10"
        />
      ) : (
        <span className="text-gray-500">-</span>
      );
    }
    if (field.type === "checkbox") {
      return value ? (
        <i className="ri-check-line text-green-400 text-xl"></i>
      ) : (
        <span className="text-gray-500">-</span>
      );
    }
    if (field.type === "list") {
      return (
        <span className="text-gray-300 text-xs">
          {Array.isArray(value) ? value.join(", ") : "-"}
        </span>
      );
    }
    return (
      <span className="text-gray-300 text-sm line-clamp-2">
        {value === "" || value === null ? "-" : String(value)}
      </span>
    );
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">{title}</h2>
        <button
          onClick={openCreate}
          className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold text-sm hover:scale-105 transition-transform"
        >
          + Tambah
        </button>
      </div>

      {error && <p className="text-red-400 text-sm mb-4">{error}</p>}

      {loading ? (
        <p className="text-gray-400">Memuat...</p>
      ) : items.length === 0 ? (
        <p className="text-gray-400">Belum ada {itemLabel}.</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-left">
            <thead className="bg-white/5">
              <tr>
                {columns.map((name) => (
                  <th
                    key={name}
                    className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase"
                  >
                    {fields.find((f) => f.name === name)?.label || name}
                  </th>
                ))}
                <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase text-right">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr
                  key={item.id}
                  className="border-t border-white/10 hover:bg-white/5"
                >
                  {columns.map((name) => (
                    <td key={name} className="px-4 py-3 align-middle">
                      {renderCell(item, name)}
                    </td>
                  ))}
                  <td className="px-4 py-3 text-right whitespace-nowrap">
                    <button
                      onClick={() => openEdit(item)}
                      className="text-purple-400 hover:text-purple-300 mr-4"
                      title="Edit"
                    >
                      <i className="ri-edit-line text-lg"></i>
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="text-red-400 hover:text-red-300"
                      title="Hapus"
                    >
                      <i className="ri-delete-bin-line text-lg"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {form && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
          <form
            onSubmit={handleSubmit}
            className="relative bg-gray-900 border border-white/10 rounded-2xl max-w-2xl w-full my-8 p-6 md:p-8"
          >
            <button
              type="button"
              onClick={() => setForm(null)}
              className="absolute top-4 right-4 text-white hover:text-purple-400"
            >
              <i className="ri-close-line text-2xl"></i>
            </button>

            <h3 className="text-xl font-bold text-white mb-6">
              {form.id ? `Edit ${title}` : `Tambah ${title}`}
            </h3>

            <div className="space-y-4">
              {fields.map((field) => (
                <div key={field.name}>
                  <label className="block text-sm text-gray-400 mb-1">
                    {field.label}
                    {field.required && (
                      <span className="text-red-400"> *</span>
                    )}
                  </label>

                  {field.type === "textarea" ? (
                    <textarea
                      value={form[field.name]}
                      onChange={(e) =>
                        handleChange(field.name, e.target.value)
                      }
                      rows={3}
                      required={field.required}
                      className={`${inputClass} resize-none`}
                    />
                  ) : field.type === "select" ? (
                    <select
                      value={form[field.name]}
                      onChange={(e) =>
                        handleChange(field.name, e.target.value)
                      }
                      required={field.required}
                      className={inputClass}
                    >
                      <option value="">-- pilih --</option>
                      {(field.options || []).map((option) => (
                        <option key={option} value={option} className="text-black">
                          {option}
                        </option>
                      ))}
                    </select>
                  ) : field.type === "image" || field.type === "file" ? (
                    <FileField
                      value={form[field.name]}
                      accept={
                        field.type === "file" ? "application/pdf,image/*" : "image/*"
                      }
                      onChange={(value) => handleChange(field.name, value)}
                    />
                  ) : field.type === "checkbox" ? (
                    <label className="flex items-center gap-2 text-sm text-gray-300">
                      <input
                        type="checkbox"
                        checked={Boolean(form[field.name])}
                        onChange={(e) =>
                          handleChange(field.name, e.target.checked)
                        }
                        className="w-4 h-4 accent-purple-500"
                      />
                      {field.hint || "Ya"}
                    </label>
                  ) : (
                    <input
                      type={field.type === "number" ? "number" : "text"}
                      value={form[field.name]}
                      onChange={(e) =>
                        handleChange(field.name, e.target.value)
                      }
                      required={field.required}
                      placeholder={field.placeholder || ""}
                      className={inputClass}
                    />
                  )}
                  {field.hint && field.type !== "checkbox" && (
                    <p className="text-xs text-gray-500 mt-1">{field.hint}</p>
                  )}
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-3 mt-8">
              <button
                type="button"
                onClick={() => setForm(null)}
                className="px-4 py-2 rounded-lg border border-white/20 text-gray-300 hover:bg-white/10 text-sm"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-6 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold text-sm hover:scale-105 transition-transform disabled:opacity-60"
              >
                {saving ? "Menyimpan..." : "Simpan"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default CrudTable;
