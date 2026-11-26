import { useState } from "react";
import ProfileForm from "./ProfileForm";
import ProjectsAdmin from "./ProjectsAdmin";
import ToolsAdmin from "./ToolsAdmin";
import SocialsAdmin from "./SocialsAdmin";
import ExperiencesAdmin from "./ExperiencesAdmin";
import DataAdmin from "./DataAdmin";

const tabs = [
  { key: "profil", label: "Profil", icon: "ri-user-line" },
  { key: "proyek", label: "Proyek", icon: "ri-folder-line" },
  { key: "tools", label: "Tools", icon: "ri-tools-line" },
  { key: "sosial", label: "Sosial", icon: "ri-share-line" },
  { key: "pengalaman", label: "Pengalaman", icon: "ri-briefcase-line" },
  { key: "data", label: "Data", icon: "ri-database-2-line" },
];

const Dashboard = () => {
  const [tab, setTab] = useState("profil");

  const content = {
    profil: <ProfileForm />,
    proyek: <ProjectsAdmin />,
    tools: <ToolsAdmin />,
    sosial: <SocialsAdmin />,
    pengalaman: <ExperiencesAdmin />,
    data: <DataAdmin />,
  }[tab];

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <header className="sticky top-0 z-40 bg-gray-900/80 backdrop-blur border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Editor Konten
          </h1>
          <a href="#/" className="text-gray-300 hover:text-purple-300 text-sm">
            Lihat Situs
          </a>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 flex flex-col md:flex-row gap-8">
        <aside className="md:w-56 shrink-0">
          <nav className="flex md:flex-col gap-2 overflow-x-auto">
            {tabs.map((item) => (
              <button
                key={item.key}
                onClick={() => setTab(item.key)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  tab === item.key
                    ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                    : "bg-white/5 text-gray-300 hover:bg-white/10"
                }`}
              >
                <i className={`${item.icon} text-lg`}></i>
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        <main className="flex-1 min-w-0 bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8">
          {content}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
