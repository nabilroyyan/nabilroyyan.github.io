import { useCollection } from "../hooks/useContent";

const Footer = () => {
  const profile = useCollection("/profile");
  const socials = useCollection("/socials") || [];

  return (
    <footer className="border-t border-white/10 py-10 px-4 md:px-8">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-4">
        {socials.length > 0 && (
          <div className="flex gap-4">
            {socials.map((social) => (
              <a
                key={social.id}
                href={social.url || "#"}
                target="_blank"
                rel="noopener noreferrer"
                title={social.platform}
                className="text-gray-400 hover:text-purple-400 text-2xl transition-colors"
              >
                <i className={social.icon || "ri-link"}></i>
              </a>
            ))}
          </div>
        )}
        <p className="text-gray-400 text-sm text-center">
          &copy; {new Date().getFullYear()} {profile?.full_name || "Portofolio"}.
          Dibuat dengan React &amp; Vite.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
