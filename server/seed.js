import bcrypt from "bcryptjs";
import { pool } from "./db.js";
import { config } from "./config.js";

const profile = {
  full_name: "Muhammad Nabil Royyan",
  role_title: "Web Developer & Network Engineer",
  headline: "Hi, Saya",
  bio: "Saya adalah lulusan Teknik Informatika yang memiliki minat besar dalam Programming dan Networking, terutama dalam pembuatan web dan merangkai jaringan komputer. Ketertarikan saya dalam bidang ini telah mendorong saya untuk terus belajar dan mengembangkan keterampilan saya di dunia teknologi yang sudah berlangsung selama lebih dari 4 tahun.",
  about_text:
    "Saya adalah lulusan Teknik Informatika yang berfokus pada pengembangan web dan perancangan jaringan komputer. Selama lebih dari 4 tahun, saya mengerjakan berbagai proyek mulai dari website profil sekolah, company profile, hingga aplikasi berbasis web. Saya senang mempelajari teknologi baru dan mengubahnya menjadi solusi yang bermanfaat.",
  hero_image: "/assets/foto-diri.png",
  cv_file: "",
  quote: "Kunci orang sukses adalah orang yang berani mencoba",
  quote_author: "Motivasi Hari Ini",
  stat_years: "4+",
  stat_projects: "20+",
  stat_clients: "10+",
  email: "",
  phone: "",
  location: "",
};

const tools = [
  { name: "Visual Studio Code", category: "Code Editor", description: "", image: "/assets/tools/vscode.png" },
  { name: "React JS", category: "Framework", description: "", image: "/assets/tools/reactjs.png" },
  { name: "Next JS", category: "Framework", description: "", image: "/assets/tools/nextjs.png" },
  { name: "Tailwind CSS", category: "Framework", description: "", image: "/assets/tools/tailwind.png" },
  { name: "Bootstrap", category: "Framework", description: "", image: "/assets/tools/bootstrap.png" },
  { name: "Javascript", category: "Language", description: "", image: "/assets/tools/js.png" },
  { name: "Node JS", category: "Javascript Runtime", description: "", image: "/assets/tools/nodejs.png" },
  { name: "Github", category: "Repository", description: "", image: "/assets/tools/github.png" },
  { name: "Adobe Illustrator", category: "Design App", description: "", image: "/assets/tools/ai.png" },
  { name: "Canva", category: "Design App", description: "", image: "/assets/tools/canva.png" },
  { name: "Figma", category: "Design App", description: "", image: "/assets/tools/figma.png" },
];

const categories = ["Web Development", "Networking", "Mobile App"];

const projects = [
  {
    title: "Website Sekolah",
    slug: "website-sekolah",
    category: "Web Development",
    description: "Website profil sekolah yang menampilkan informasi, berita, dan galeri kegiatan.",
    long_description:
      "Website profil sekolah yang menampilkan informasi sekolah, berita terbaru, dan galeri kegiatan dengan tampilan responsif.",
    image: "/assets/proyek/proyek1.webp",
    demo_link: "",
    github_link: "",
    year: "",
    featured: 1,
    tech: ["HTML", "CSS", "Javascript", "AOS"],
  },
  {
    title: "Company Profile",
    slug: "company-profile",
    category: "Web Development",
    description: "Website company profile dengan halaman produk, layanan, dan galeri.",
    long_description:
      "Website company profile yang menampilkan profil perusahaan, layanan, produk, serta galeri foto dengan slider dan lightbox.",
    image: "/assets/proyek/proyek2.webp",
    demo_link: "",
    github_link: "",
    year: "",
    featured: 0,
    tech: ["HTML", "CSS", "Javascript", "AOS", "Swiper", "Lightbox Gallery"],
  },
  {
    title: "Web Pernikahan 2.0",
    slug: "web-pernikahan-2-0",
    category: "Web Development",
    description: "Website undangan pernikahan digital dengan animasi halus.",
    long_description:
      "Website undangan pernikahan digital yang dibangun dengan Vite, ReactJS, dan TailwindCSS, lengkap dengan animasi saat halaman di-scroll.",
    image: "/assets/proyek/proyek3.webp",
    demo_link: "",
    github_link: "",
    year: "",
    featured: 1,
    tech: ["Vite", "ReactJS", "TailwindCSS", "AOS"],
  },
  {
    title: "Website Course",
    slug: "website-course",
    category: "Web Development",
    description: "Platform kursus online dengan katalog kelas dan halaman materi.",
    long_description:
      "Website kursus online yang menampilkan katalog kelas, detail materi, dan informasi pengajar menggunakan ReactJS dan Bootstrap.",
    image: "/assets/proyek/proyek4.webp",
    demo_link: "",
    github_link: "",
    year: "",
    featured: 0,
    tech: ["Vite", "ReactJS", "Bootstrap", "AOS"],
  },
  {
    title: "Web Portfolio",
    slug: "web-portfolio",
    category: "Web Development",
    description: "Website portofolio pribadi untuk menampilkan profil dan karya.",
    long_description:
      "Website portofolio pribadi yang menampilkan profil, keahlian, dan daftar proyek dengan layout bersih dan responsif.",
    image: "/assets/proyek/proyek5.webp",
    demo_link: "",
    github_link: "",
    year: "",
    featured: 0,
    tech: ["HTML", "CSS", "Javascript", "Bootstrap"],
  },
  {
    title: "Company Profile 2.0",
    slug: "company-profile-2-0",
    category: "Web Development",
    description: "Versi modern website company profile dengan animasi Framer Motion.",
    long_description:
      "Versi terbaru website company profile yang dibangun ulang menggunakan NextJS, TailwindCSS, dan Framer Motion untuk animasi yang lebih halus.",
    image: "/assets/proyek/proyek6.webp",
    demo_link: "",
    github_link: "",
    year: "",
    featured: 0,
    tech: ["NextJS", "TailwindCSS", "Framer Motion"],
  },
  {
    title: "Web SAKSI SMK Negeri 1 Sumenep",
    slug: "web-saksi-smk-negeri-1-sumener",
    category: "Web Development",
    description:
      "WEB SAKSI adalah aplikasi berbasis web untuk memudahkan pendataan absensi dan pencatatan pelanggaran siswa.",
    long_description:
      "WEB SAKSI adalah sebuah aplikasi berbasis web yang dirancang untuk memudahkan proses pendataan dalam absensi dan pencatatan pelanggaran.",
    image: "/assets/image/logo-smk.png",
    demo_link: "",
    github_link: "",
    year: "2024",
    featured: 1,
    tech: ["JS", "Node.js", "PHP", "Laravel 11"],
  },
];

const socials = [
  { platform: "GitHub", url: "https://github.com/", icon: "ri-github-fill" },
  { platform: "LinkedIn", url: "https://www.linkedin.com/", icon: "ri-linkedin-fill" },
  { platform: "Instagram", url: "https://www.instagram.com/", icon: "ri-instagram-line" },
  { platform: "Email", url: "mailto:", icon: "ri-mail-line" },
];

const experiences = [
  {
    title: "Programming & Web Development",
    organization: "Belajar Mandiri & Freelance",
    start_year: "",
    end_year: "Sekarang",
    description:
      "Mendalami pengembangan web modern serta mengerjakan berbagai proyek website secara mandiri.",
  },
  {
    title: "Networking",
    organization: "Belajar Mandiri & Praktik",
    start_year: "",
    end_year: "Sekarang",
    description:
      "Mempelajari dan mempraktikkan perancangan serta konfigurasi jaringan komputer.",
  },
];

async function tableIsEmpty(table) {
  const [rows] = await pool.query(`SELECT COUNT(*) AS total FROM ${table}`);
  return rows[0].total === 0;
}

async function seedAdmin() {
  const [rows] = await pool.query("SELECT id FROM admins WHERE username = ?", [
    config.adminUsername,
  ]);
  if (rows.length > 0) {
    console.log(`Admin "${config.adminUsername}" sudah ada, dilewati.`);
    return;
  }
  const passwordHash = await bcrypt.hash(config.adminPassword, 10);
  await pool.query("INSERT INTO admins (username, password_hash) VALUES (?, ?)", [
    config.adminUsername,
    passwordHash,
  ]);
  console.log(
    `Admin dibuat -> username: ${config.adminUsername} | password: ${config.adminPassword}`,
  );
}

async function seedProfile() {
  if (!(await tableIsEmpty("profile"))) {
    console.log("Profile sudah ada, dilewati.");
    return;
  }
  const columns = Object.keys(profile);
  await pool.query(
    `INSERT INTO profile (id, ${columns.join(", ")}) VALUES (1, ${columns
      .map(() => "?")
      .join(", ")})`,
    Object.values(profile),
  );
  console.log("Profile diisi.");
}

async function seedTools() {
  if (!(await tableIsEmpty("tools"))) {
    console.log("Tools sudah ada, dilewati.");
    return;
  }
  const rows = tools.map((tool, index) => [
    tool.name,
    tool.category,
    tool.description,
    tool.image,
    index + 1,
  ]);
  await pool.query(
    "INSERT INTO tools (name, category, description, image, sort_order) VALUES ?",
    [rows],
  );
  console.log(`${tools.length} tools diisi.`);
}

async function seedCategories() {
  const rows = categories.map((name, index) => [name, index + 1]);
  await pool.query(
    "INSERT IGNORE INTO project_categories (name, sort_order) VALUES ?",
    [rows],
  );
  console.log("Kategori proyek diisi.");
}

async function seedProjects() {
  if (!(await tableIsEmpty("projects"))) {
    console.log("Proyek sudah ada, dilewati.");
    return;
  }
  for (const [index, project] of projects.entries()) {
    const [result] = await pool.query(
      `INSERT INTO projects
        (title, slug, category, description, long_description, image, demo_link, github_link, year, featured, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        project.title,
        project.slug,
        project.category,
        project.description,
        project.long_description,
        project.image,
        project.demo_link,
        project.github_link,
        project.year,
        project.featured,
        index + 1,
      ],
    );
    if (project.tech.length > 0) {
      await pool.query(
        "INSERT INTO project_technologies (project_id, name) VALUES ?",
        [project.tech.map((name) => [result.insertId, name])],
      );
    }
  }
  console.log(`${projects.length} proyek diisi.`);
}

async function seedSocials() {
  if (!(await tableIsEmpty("socials"))) {
    console.log("Socials sudah ada, dilewati.");
    return;
  }
  const rows = socials.map((social, index) => [
    social.platform,
    social.url,
    social.icon,
    index + 1,
  ]);
  await pool.query(
    "INSERT INTO socials (platform, url, icon, sort_order) VALUES ?",
    [rows],
  );
  console.log(`${socials.length} socials diisi.`);
}

async function seedExperiences() {
  if (!(await tableIsEmpty("experiences"))) {
    console.log("Experiences sudah ada, dilewati.");
    return;
  }
  const rows = experiences.map((experience, index) => [
    experience.title,
    experience.organization,
    experience.start_year,
    experience.end_year,
    experience.description,
    index + 1,
  ]);
  await pool.query(
    "INSERT INTO experiences (title, organization, start_year, end_year, description, sort_order) VALUES ?",
    [rows],
  );
  console.log(`${experiences.length} experiences diisi.`);
}

async function run() {
  await seedAdmin();
  await seedProfile();
  await seedTools();
  await seedCategories();
  await seedProjects();
  await seedSocials();
  await seedExperiences();
  await pool.end();
  console.log("Seeding selesai.");
}

run().catch(async (error) => {
  console.error("Seeding gagal:", error.message);
  await pool.end();
  process.exit(1);
});
