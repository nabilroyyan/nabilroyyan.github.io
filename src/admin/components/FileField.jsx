import { useState } from "react";
import { uploadFile } from "../../lib/store";
import { resolveAsset } from "../../lib/asset";

const FileField = ({ value, onChange, accept = "image/*" }) => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const result = await uploadFile(file);
      onChange(result.url);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  };

  return (
    <div>
      <div className="flex gap-2">
        <input
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="/assets/tools/reactjs.png atau hasil upload"
          className="flex-1 px-3 py-2 rounded-lg bg-white/10 text-white placeholder-gray-500 border border-white/10 focus:border-purple-500 focus:outline-none text-sm"
        />
        <label className="cursor-pointer px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-sm font-medium whitespace-nowrap transition-colors">
          {uploading ? "Memuat..." : "Upload"}
          <input
            type="file"
            accept={accept}
            onChange={handleFile}
            className="hidden"
          />
        </label>
      </div>
      <p className="text-xs text-gray-500 mt-1">
        Upload disimpan sebagai data di browser (batas ~5MB). Untuk situs online,
        lebih disarankan taruh file di <code>public/assets/</code> lalu tulis
        path-nya (mis. /assets/proyek/baru.webp).
      </p>
      {value && accept.startsWith("image") && (
        <img
          src={resolveAsset(value)}
          alt="preview"
          className="mt-2 h-20 rounded-lg object-cover border border-white/10"
        />
      )}
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  );
};

export default FileField;
