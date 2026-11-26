import { useRef, useState } from "react";
import { exportJson, importJson, resetToInitial } from "../lib/store";

const DataAdmin = () => {
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const fileRef = useRef(null);

  const handleExport = () => {
    const blob = new Blob([exportJson()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "portfolio.json";
    link.click();
    URL.revokeObjectURL(url);
    setStatus({
      type: "success",
      message:
        "portfolio.json ter-download. Ganti file src/data/portfolio.json dengan ini, lalu git commit & push.",
    });
  };

  const handleImport = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      importJson(await file.text());
      setStatus({ type: "success", message: "Data berhasil diimpor." });
    } catch {
      setStatus({ type: "error", message: "File JSON tidak valid." });
    } finally {
      event.target.value = "";
    }
  };

  const handleReset = () => {
    if (!window.confirm("Kembalikan ke data awal? Perubahan lokal akan hilang.")) {
      return;
    }
    resetToInitial();
    setStatus({ type: "success", message: "Data dikembalikan ke awal." });
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-2">Data</h2>
      <p className="text-gray-400 text-sm mb-6">
        Panel ini menyimpan perubahan di browser (localStorage). Untuk
        menerapkannya ke situs yang online, klik <b>Export JSON</b>, ganti file{" "}
        <code className="text-purple-300">src/data/portfolio.json</code> dengan
        hasilnya, lalu commit &amp; push ke GitHub.
      </p>

      <div className="flex flex-wrap gap-3">
        <button
          onClick={handleExport}
          className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold text-sm hover:scale-105 transition-transform"
        >
          <i className="ri-download-2-line mr-1"></i> Export JSON
        </button>
        <button
          onClick={() => fileRef.current?.click()}
          className="px-5 py-2.5 rounded-lg border border-white/20 text-gray-200 hover:bg-white/10 text-sm"
        >
          <i className="ri-upload-2-line mr-1"></i> Import JSON
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          onChange={handleImport}
          className="hidden"
        />
        <button
          onClick={handleReset}
          className="px-5 py-2.5 rounded-lg bg-red-500/20 text-red-300 hover:bg-red-500/30 text-sm"
        >
          <i className="ri-restart-line mr-1"></i> Reset ke data awal
        </button>
      </div>

      {status.message && (
        <p
          className={`text-sm mt-5 ${
            status.type === "success" ? "text-green-400" : "text-red-400"
          }`}
        >
          {status.message}
        </p>
      )}
    </div>
  );
};

export default DataAdmin;
