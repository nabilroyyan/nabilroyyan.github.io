import { useCollection } from "../hooks/useContent";
import { resolveAsset } from "../lib/asset";

const Tools = () => {
  const list = useCollection("/tools") || [];

  if (list.length === 0) return null;

  return (
    <section id="tools" className="py-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              Tools & Keahlian
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Teknologi dan alat yang saya gunakan sehari-hari
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {list.map((tool, index) => (
            <div
              key={tool.id}
              className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 flex flex-col items-center text-center hover:bg-white/10 hover:-translate-y-1 transition-all duration-300 animate-fade-up"
              style={{ animationDelay: `${index * 60}ms` }}
            >
              {tool.image ? (
                <img
                  src={resolveAsset(tool.image)}
                  alt={tool.name}
                  className="w-14 h-14 object-contain mb-4 group-hover:scale-110 transition-transform duration-300"
                />
              ) : (
                <div className="w-14 h-14 mb-4 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-2xl font-bold group-hover:scale-110 transition-transform duration-300">
                  {tool.name.charAt(0)}
                </div>
              )}
              <h3 className="text-white font-semibold text-sm">{tool.name}</h3>
              {tool.category && (
                <p className="text-gray-400 text-xs mt-1">{tool.category}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tools;
