import initialData from "../data/portfolio.json";

const STORAGE_KEY = "portfolio_content_v1";

export const SECTIONS = {
  profile: "profile",
  tools: "tools",
  projects: "projects",
  "project-categories": "projectCategories",
  socials: "socials",
  experiences: "experiences",
};

let snapshot = null;
const listeners = new Set();

function readStored() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function getSnapshot() {
  if (!snapshot) snapshot = readStored() || initialData;
  return snapshot;
}

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function sectionName(path) {
  const name = String(path).replace(/^\/+/, "").split("/")[0];
  return SECTIONS[name];
}

function persist(next) {
  snapshot = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    throw new Error(
      "Gagal menyimpan: penyimpanan browser penuh. Gunakan path gambar (mis. /assets/...) alih-alih upload.",
    );
  }
  listeners.forEach((listener) => listener());
}

function nextId(list) {
  return list.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;
}

export const api = {
  get(path) {
    return Promise.resolve(getSnapshot()[sectionName(path)] ?? null);
  },
  post(path, payload) {
    const key = sectionName(path);
    const data = getSnapshot();
    if (Array.isArray(data[key])) {
      const item = { ...payload, id: nextId(data[key]) };
      persist({ ...data, [key]: [...data[key], item] });
      return Promise.resolve(item);
    }
    persist({ ...data, [key]: payload });
    return Promise.resolve(payload);
  },
  put(path, payload) {
    const key = sectionName(path);
    const data = getSnapshot();
    const match = String(path).match(/\/(\d+)$/);
    if (!Array.isArray(data[key]) || !match) {
      persist({ ...data, [key]: payload });
      return Promise.resolve(payload);
    }
    const id = Number(match[1]);
    const list = data[key].map((item) =>
      item.id === id ? { ...item, ...payload, id } : item,
    );
    persist({ ...data, [key]: list });
    return Promise.resolve(list.find((item) => item.id === id) || null);
  },
  delete(path) {
    const key = sectionName(path);
    const data = getSnapshot();
    const match = String(path).match(/\/(\d+)$/);
    if (Array.isArray(data[key]) && match) {
      const id = Number(match[1]);
      persist({ ...data, [key]: data[key].filter((item) => item.id !== id) });
    }
    return Promise.resolve(null);
  },
};

export function uploadFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve({ url: reader.result });
    reader.onerror = () => reject(new Error("Gagal membaca berkas."));
    reader.readAsDataURL(file);
  });
}

export function exportJson() {
  return JSON.stringify(getSnapshot(), null, 2);
}

export function importJson(text) {
  const parsed = typeof text === "string" ? JSON.parse(text) : text;
  persist(parsed);
}

export function resetToInitial() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* abaikan */
  }
  snapshot = initialData;
  listeners.forEach((listener) => listener());
}
