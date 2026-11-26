import { useCollection } from "../hooks/useContent";

const About = () => {
  const profile = useCollection("/profile");
  const experiences = useCollection("/experiences") || [];

  if (!profile) return null;

  const timeline = experiences;

  return (
    <section id="tentang" className="py-20 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              Tentang Saya
            </span>
          </h2>
        </div>

        <div
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 md:p-10 animate-fade-up"
          style={{ animationDelay: "0.15s" }}
        >
          <p className="text-gray-300 text-base md:text-lg leading-relaxed whitespace-pre-line">
            {profile.about_text || profile.bio}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8 pt-8 border-t border-white/10">
            {profile.email && (
              <div className="flex items-center gap-3 text-gray-300">
                <i className="ri-mail-line text-purple-400 text-2xl"></i>
                <a href={`mailto:${profile.email}`} className="hover:text-purple-300">
                  {profile.email}
                </a>
              </div>
            )}
            {profile.phone && (
              <div className="flex items-center gap-3 text-gray-300">
                <i className="ri-phone-line text-purple-400 text-2xl"></i>
                <span>{profile.phone}</span>
              </div>
            )}
            {profile.location && (
              <div className="flex items-center gap-3 text-gray-300">
                <i className="ri-map-pin-line text-purple-400 text-2xl"></i>
                <span>{profile.location}</span>
              </div>
            )}
            {profile.role_title && (
              <div className="flex items-center gap-3 text-gray-300">
                <i className="ri-briefcase-line text-purple-400 text-2xl"></i>
                <span>{profile.role_title}</span>
              </div>
            )}
          </div>

          {timeline.length > 0 && (
            <div className="mt-10 pt-8 border-t border-white/10">
              <h3 className="text-2xl font-bold text-white mb-6">
                Pengalaman & Keahlian
              </h3>
              <div className="space-y-6">
                {timeline.map((item) => (
                  <div key={item.id} className="relative pl-8">
                    <span className="absolute left-0 top-1 w-3 h-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"></span>
                    <span className="absolute left-[5px] top-4 bottom-0 w-px bg-white/10"></span>
                    <div className="flex flex-wrap items-center gap-x-3">
                      <h4 className="text-lg font-semibold text-white">
                        {item.title}
                      </h4>
                      {(item.start_year || item.end_year) && (
                        <span className="text-xs px-2 py-1 rounded-full bg-purple-500/20 text-purple-300">
                          {item.start_year} {item.start_year && item.end_year ? "-" : ""} {item.end_year}
                        </span>
                      )}
                    </div>
                    {item.organization && (
                      <p className="text-purple-300 text-sm">{item.organization}</p>
                    )}
                    {item.description && (
                      <p className="text-gray-400 text-sm mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default About;
