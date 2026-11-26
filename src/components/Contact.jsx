import { useState } from "react";
import { useCollection } from "../hooks/useContent";

const emptyForm = { name: "", email: "", subject: "", message: "" };

const Contact = () => {
  const profile = useCollection("/profile");
  const socials = useCollection("/socials") || [];
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState({ type: "idle", message: "" });

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!profile?.email) {
      setStatus({
        type: "error",
        message: "Email tujuan belum diisi. Silakan isi lewat panel admin.",
      });
      return;
    }
    const subject = encodeURIComponent(form.subject || `Pesan dari ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus({
      type: "success",
      message: "Aplikasi email kamu akan terbuka untuk mengirim pesan.",
    });
  };

  const contactInfo = [
    profile?.email && {
      icon: "ri-mail-line",
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    profile?.phone && { icon: "ri-phone-line", value: profile.phone },
    profile?.location && { icon: "ri-map-pin-line", value: profile.location },
  ].filter(Boolean);

  return (
    <section id="kontak" className="py-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              Hubungi Saya
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Punya pertanyaan atau ingin bekerja sama? Kirim pesan lewat form di
            bawah ini.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Info & Socials */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 md:p-8">
            <h3 className="text-2xl font-bold text-white mb-6">
              Informasi Kontak
            </h3>

            {contactInfo.length > 0 ? (
              <div className="space-y-4 mb-8">
                {contactInfo.map((info) => (
                  <div
                    key={info.value}
                    className="flex items-center gap-3 text-gray-300"
                  >
                    <i className={`${info.icon} text-purple-400 text-2xl`}></i>
                    {info.href ? (
                      <a href={info.href} className="hover:text-purple-300">
                        {info.value}
                      </a>
                    ) : (
                      <span>{info.value}</span>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-400 mb-8">
                Informasi kontak belum diisi.
              </p>
            )}

            {socials.length > 0 && (
              <div>
                <h4 className="text-white font-semibold mb-3">Media Sosial</h4>
                <div className="flex flex-wrap gap-3">
                  {socials.map((social) => (
                    <a
                      key={social.id}
                      href={social.url || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={social.platform}
                      className="w-12 h-12 flex items-center justify-center rounded-xl bg-white/10 text-white hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 transition-all duration-300 hover:scale-110"
                    >
                      <i className={`${social.icon || "ri-link"} text-2xl`}></i>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 md:p-8 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Nama"
                required
                className="w-full px-4 py-3 rounded-xl bg-white/10 text-white placeholder-gray-400 border border-white/10 focus:border-purple-500 focus:outline-none"
              />
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email"
                required
                className="w-full px-4 py-3 rounded-xl bg-white/10 text-white placeholder-gray-400 border border-white/10 focus:border-purple-500 focus:outline-none"
              />
            </div>
            <input
              type="text"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="Subjek"
              className="w-full px-4 py-3 rounded-xl bg-white/10 text-white placeholder-gray-400 border border-white/10 focus:border-purple-500 focus:outline-none"
            />
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Pesan"
              rows={5}
              required
              className="w-full px-4 py-3 rounded-xl bg-white/10 text-white placeholder-gray-400 border border-white/10 focus:border-purple-500 focus:outline-none resize-none"
            ></textarea>

            {status.message && (
              <p
                className={`text-sm ${
                  status.type === "success" ? "text-green-400" : "text-red-400"
                }`}
              >
                {status.message}
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold py-3 rounded-xl hover:scale-[1.02] transition-transform"
            >
              Kirim Pesan
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
