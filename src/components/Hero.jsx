import { useCollection } from "../hooks/useContent";
import { resolveAsset } from "../lib/asset";

const Hero = () => {
  const profile = useCollection("/profile");

  if (!profile) {
    return <section id="beranda" className="min-h-screen" />;
  }

  const stats = [
    { value: profile.stat_years, label: "Tahun Pengalaman" },
    { value: profile.stat_projects, label: "Proyek Selesai" },
    { value: profile.stat_clients, label: "Klien Puas" },
  ].filter((stat) => stat.value);

  return (
    <section
      id="beranda"
      className="hero container mx-auto px-4 md:px-8 pt-32 pb-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
        {/* Left Content */}
        <div className="animate-fade-left">
          {/* Quote Card */}
          {(profile.quote || profile.hero_image) && (
            <div className="flex items-center gap-4 mb-8 bg-white/10 backdrop-blur-md border border-white/20 w-fit p-4 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
              {profile.hero_image && (
                <img
                  src={resolveAsset(profile.hero_image)}
                  alt={profile.full_name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-purple-400"
                />
              )}
              {profile.quote && (
                <div className="text-white">
                  <q className="text-lg italic font-medium">{profile.quote}</q>
                  {profile.quote_author && (
                    <p className="text-xs text-purple-300 mt-1">
                      - {profile.quote_author}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Title */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="text-white">{profile.headline}</span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-gradient">
              {profile.full_name}
            </span>
          </h1>

          {/* Description */}
          <p className="text-base md:text-lg text-gray-300 mb-8 leading-relaxed">
            {profile.bio}
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            {profile.cv_file ? (
              <a
                href={resolveAsset(profile.cv_file)}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative bg-gradient-to-r from-purple-500 to-pink-500 p-4 rounded-2xl text-white font-semibold overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Download CV
                  <i className="ri-download-2-line ri-lg group-hover:animate-bounce"></i>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              </a>
            ) : null}

            <button
              type="button"
              onClick={() =>
                document
                  .querySelector("#proyek")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="group relative px-6 py-4 rounded-2xl text-white font-semibold border-2 border-purple-500 overflow-hidden transition-all duration-300 hover:border-purple-400 hover:scale-105"
            >
              <span className="relative z-10 flex items-center gap-2">
                Lihat Proyek
                <i className="ri-arrow-right-line ri-lg group-hover:translate-x-1 transition-transform"></i>
              </span>
              <div className="absolute inset-0 bg-purple-500/20 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </button>
          </div>

          {/* Stats Section */}
          {stats.length > 0 && (
            <div className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-white/20">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-purple-400">
                    {stat.value}
                  </div>
                  <div className="text-xs md:text-sm text-gray-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Image */}
        {profile.hero_image && (
          <div className="relative animate-fade-right">
            <div className="absolute -top-10 -right-10 w-72 h-72 bg-purple-500 rounded-full blur-3xl opacity-20 animate-pulse pointer-events-none"></div>
            <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-pink-500 rounded-full blur-3xl opacity-20 animate-pulse delay-1000 pointer-events-none"></div>

            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur-xl opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
              <img
                src={resolveAsset(profile.hero_image)}
                alt={profile.full_name}
                className="relative w-full max-w-md lg:max-w-lg mx-auto rounded-2xl shadow-2xl transform group-hover:scale-105 transition-transform duration-500 object-cover"
              />

              {profile.role_title && (
                <div className="absolute -top-5 -left-5 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 text-sm font-semibold text-white border border-white/20 animate-bounce">
                  🚀 {profile.role_title}
                </div>
              )}
              <div className="absolute -bottom-5 -right-5 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 text-sm font-semibold text-white border border-white/20 animate-bounce delay-150">
                💻 Programming & Networking
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Hero;
