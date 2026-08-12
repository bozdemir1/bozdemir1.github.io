"use client";
import { useEffect, useState, useRef } from "react";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaRegMoon,
  FaSun,
} from "react-icons/fa";

const navLinks = [
  { name: "Anasayfa", href: "#" },
  { name: "Projeler", href: "#projects" },
  { name: "Hakkımda", href: "#about" },
];


const projects = [
  {
    title: "Yesis Global",
    desc: "Lojistik operasyonlarını dijitalleştiren web platformu; müşteri paneli ve yönetim paneli. Django, PostgreSQL ve REST API ile geliştirildi.",
    images: [
      "/img/yesis-global/web.webp",
      "/img/yesis-global/panel.webp",
    ],
    href: "https://yesisglobal.com"
  },
  {
    title: "Yesis Mobile",
    desc: "Yesis Global lojistik platformu için React Native ile geliştirilen mobil uygulama.",
    images: [
      "/img/yesis-mobile/yesis-mobile-1.webp",
      "/img/yesis-mobile/yesis-mobile-2.webp",
      "/img/yesis-mobile/yesis-mobile-3.webp",
      "/img/yesis-mobile/yesis-mobile-4.webp",
      "/img/yesis-mobile/yesis-mobile-5.webp",
    ],
    href: "#",
    status: "dev"
  },
  {
    title: "Nowlogi Panel",
    desc: "Bir kargo şirketi için geliştirilen lojistik yönetim web paneli.",
    images: ["/img/nowlogi/panel.webp"],
    href: "https://panel.nowlogi.com"
  },
  {
    title: "Vita Coach",
    desc: "Fitness, sağlık ve spor odaklı kişisel mobil uygulama projem.",
    images: [
      "/img/vita-coach/vita-coach-7.webp",
      "/img/vita-coach/vita-coach-1.webp",
      "/img/vita-coach/vita-coach-2.webp",
      "/img/vita-coach/vita-coach-3.webp",
      "/img/vita-coach/vita-coach-4.webp",
      "/img/vita-coach/vita-coach-5.webp",
      "/img/vita-coach/vita-coach-6.webp",
      "/img/vita-coach/vita-coach-8.webp",
      "/img/vita-coach/vita-coach-9.webp",
      "/img/vita-coach/vita-coach-10.webp",
      "/img/vita-coach/vita-coach-11.webp",
    ],
    href: "#",
    status: "dev"
  },
  {
    title: "Screenshotly",
    desc: "Geliştiriciler için Website Screenshot API.",
    images: ["/img/screenshotly.webp"],
    href: "https://screenshotly.net"
  },
  {
    title: "Ersa Mobilya Cila",
    desc: "Ersa Mobilya Cila için geliştirilen websitesi.",
    images: ["/img/ersamobilyacila.webp"],
    href: "http://www.ersamobilyacila.com"
  },
  {
    title: "Bigs Studios",
    desc: "Mobil oyun stüdyomuz için yaptığımız hybrid-casual bir oyun.",
    images: ["/img/zombie.mp4"],
    href: "#"
  },
  {
    title: "Sendapex/Cargomda",
    desc: "Sendapex/Cargomda için geliştirilen websitesi, admin ve müşteri paneli.",
    images: ["/img/cargomda.webp"],
    href: "#"
  },
  {
    title: "TVekstra",
    desc: "TVekstra için geliştirilen websitesi.",
    images: ["/img/tvekstra.webp"],
    href: "http://www.tvekstra.com"
  },
  {
    title: "ICMS",
    desc: "ICMS şirketinin geliştirdiği CLOUPLAY ürününün websitesi.",
    images: ["/img/icms-clouplay.webp"],
    href: "#"
  },
  {
    title: "Let him  cook",
    desc: "İnternette trend olmuş meme üzerine konsept bir alışkanlık takip mobil uygulama.",
    images: ["/img/lethimcook.mp4"],
    href: "#"
  },
  {
    title: "Dibagold",
    desc: "Kuyumculuk üzerine yönetim paneli de dahil olan tamamen dinamik website, Nextjs,tailwind,prisma,supabase kullanıldı. (Henüz faal değil)",
    images: ["/img/dibagold.webp"],
    href: "https://dibagold.vercel.app/tr"
  }
];

const skills = [
  "React",
  "Vue",
  "TypeScript",
  "Next.js",
  "Nuxt",
  "Tailwind CSS",
  "Django",
  "PostgreSQL",
];

const companies = [
  "Yesis Global",
  "Sendapex",
  "Bigs Studios",
  "TVekstra",
  "ICMS",
];
const experienceDetails = [
  <div>
    <h4 className="font-bold text-lg mb-1">
      Full-Stack Developer &amp; Co-Founder @ Yesis Global
    </h4>
    <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
      12.2025 - Devam Ediyor
    </p>
    <ul className="list-disc list-inside text-gray-700 dark:text-gray-200 space-y-1">
      <li>
        Lojistik operasyonlarını dijitalleştirmek amacıyla müşteri ve yönetim
        panellerinden oluşan web tabanlı platformun geliştirilmesi.
      </li>
      <li>
        Sevkiyat oluşturma, takip, fiyatlandırma, etiket ve proforma
        süreçlerinin uçtan uca geliştirilmesi.
      </li>
      <li>
        Django, PostgreSQL ve REST API kullanılarak backend servislerinin ve
        veri modellerinin geliştirilmesi.
      </li>
      <li>
        Üçüncü parti lojistik servisleriyle API entegrasyonları ve OAuth
        tabanlı entegrasyon süreçleri.
      </li>
      <li>
        React Native mobil uygulaması için API altyapısının oluşturulması ve
        mobil ürün geliştirme süreci.
      </li>
      <li>
        Linux VPS, Nginx, Gunicorn, Docker ve SSL ile production ve sandbox
        ortamlarının kurulumu ve yönetimi.
      </li>
    </ul>
  </div>,
  <div>
    <h4 className="font-bold text-lg mb-1">Frontend Developer @ Sendapex</h4>
    <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
      01.2023 - 10.2024
    </p>
    <ul className="list-disc list-inside text-gray-700 dark:text-gray-200 space-y-1">
      <li>
        Muhasebe, iç talep, iş akışı ve destek sistemi modüllerinin arayüzlerinin
        geliştirilmesi.
      </li>
      <li>Maliyet, fiyat ve prim yönetimi modülleri için arayüz geliştirme.</li>
      <li>
        Sevkiyat hazırlama, izleme ve acente yönetimi için arayüz geliştirme.
      </li>
      <li>
        Gümrük işlemleri otomasyonu ve raporlama modülleri için arayüz
        geliştirme.
      </li>
      <li>Operasyonel süreçlerin analizi, iyileştirilmesi ve geliştirilmesi.</li>
      <li>
        Mevcut sistem arayüzünün yenilenmesi ve modern teknolojilere geçiş.
      </li>
    </ul>
  </div>,
  <div>
    <h4 className="font-bold text-lg mb-1">
      Game Developer &amp; Co-Founder @ Bigs Studios
    </h4>
    <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
      09.2020 - 06.2023
    </p>
    <ul className="list-disc list-inside text-gray-700 dark:text-gray-200 space-y-1">
      <li>Hyper-casual ve hybrid-casual oyunların geliştirilmesi.</li>
      <li>Oyunlarda UI ve UX geliştirme.</li>
      <li>Pazarlama operasyonları faaliyetleri.</li>
      <li>Oyunlara reklam API entegrasyonları yapma.</li>
    </ul>
  </div>,
  <div>
    <h4 className="font-bold text-lg mb-1">Frontend Developer @ TVekstra</h4>
    <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
      08.2019 - 09.2020
    </p>
    <ul className="list-disc list-inside text-gray-700 dark:text-gray-200 space-y-1">
      <li>
        Adreslenebilir TV projelerinde ihtiyaç duyulan arayüzlerin
        geliştirilmesi.
      </li>
      <li>Şirketin kurumsal arayüz ihtiyaçlarının geliştirilmesi.</li>
    </ul>
  </div>,
  <div>
    <h4 className="font-bold text-lg mb-1">Frontend Developer @ ICMS</h4>
    <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
      11.2018 - 07.2019
    </p>
    <ul className="list-disc list-inside text-gray-700 dark:text-gray-200 space-y-1">
      <li>Tüm uygulamalar için önyüz tasarımlarının yapılması.</li>
      <li>
        Bir video paylaşım platformu için eksik arayüz iyileştirmelerinin
        tamamlanması.
      </li>
      <li>
        Özelleştirilebilir video oynatıcı, oynatma listesi oluşturma ve canlı
        yayın gibi web yayıncılığı arayüz ihtiyaçlarının iyileştirilmesi.
      </li>
      <li>
        Vanilla JS kullanılarak Smart TV'ler için HBB TV uyumlu bir istemci ve
        EPG uygulamasının geliştirilmesi.
      </li>
      <li>D-Smart Go projesinin arayüz geliştirmesine yardımcı olmak.</li>
      <li>
        TV8.5 ve TV8 INT için Smart TV'lerde bölgesel hedefleme, interaktif
        reklam tasarımı ve reyting ölçümü için özel bir web uygulamasının
        geliştirilmesi.
      </li>
    </ul>
  </div>,
];

const Home = () => {
  // Aktif menü için scroll takibi
  const [active, setActive] = useState("Home");
  // Tema için state
  const [theme, setTheme] = useState("light");
  const [selectedCompany, setSelectedCompany] = useState(0);
  const [videoModal, setVideoModal] = useState<{
    open: boolean;
    src: string | null;
  }>({ open: false, src: null });
  const videoRef = useRef<HTMLVideoElement>(null);
  // Çoklu görsel galerisi için state: açık mı, hangi projenin görselleri, kaçıncı görsel
  const [gallery, setGallery] = useState<{
    open: boolean;
    images: string[];
    index: number;
  }>({ open: false, images: [], index: 0 });

  useEffect(() => {
    // Tema tercihini localStorage'dan al
    const savedTheme =
      typeof window !== "undefined" ? localStorage.getItem("theme") : null;
    if (savedTheme) setTheme(savedTheme);
    // Scroll ile aktif link belirleme
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const sections = [
        { name: "Anasayfa", id: undefined },
        { name: "Projeler", id: "projects" },
        { name: "Hakkımda", id: "about" },
      ];
      let current = "Anasayfa";
      for (let i = 1; i < sections.length; i++) {
        const el = sections[i].id
          ? document.getElementById(sections[i].id as string)
          : null;
        if (el && el.offsetTop - 80 <= scrollY) {
          current = sections[i].name;
        }
      }
      setActive(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Tema değiştirici
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [theme]);

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  // Galeri açıkken klavye ile kontrol: ESC kapat, ←/→ gez.
  useEffect(() => {
    if (!gallery.open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setGallery({ open: false, images: [], index: 0 });
      } else if (e.key === "ArrowRight") {
        setGallery((g) => ({
          ...g,
          index: (g.index + 1) % g.images.length,
        }));
      } else if (e.key === "ArrowLeft") {
        setGallery((g) => ({
          ...g,
          index: (g.index - 1 + g.images.length) % g.images.length,
        }));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [gallery.open]);

  const goGallery = (dir: number) =>
    setGallery((g) => ({
      ...g,
      index: (g.index + dir + g.images.length) % g.images.length,
    }));

  // Tüm sayfada smooth scroll
  if (typeof window !== "undefined") {
    document.documentElement.style.scrollBehavior = "smooth";
  }

  const handleSmoothScroll = (
    e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
    href: string
  ) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const el = document.getElementById(href.replace("#", ""));
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <div
      className={
        "min-h-screen font-sans " +
        (theme === "dark"
          ? "bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white"
          : "bg-gradient-to-br from-gray-50 via-white to-gray-100 text-black")
      }
    >
      {/* Navbar */}
      <nav
        className={
          "w-full flex items-center justify-between px-0 sm:px-8  py-5 sticky top-0 z-30 border-b " +
          (theme === "dark"
            ? "bg-white/10 backdrop-blur-md border-gray-800"
            : "bg-white/80 backdrop-blur-md border-gray-100")
        }
      >
        <span className="font-extrabold text-xl tracking-tight invisible sm:visible ">
          BZD
        </span>
        <div className="flex gap-8 items-center">
          {navLinks.map((link, i) => (
            <a
              key={i}
              href={link.href}
              onClick={(e) => handleSmoothScroll(e, link.href)}
              className={`font-medium text-base px-1 transition-colors hover:text-indigo-600 ${
                active === link.name
                  ? "text-indigo-600"
                  : theme === "dark"
                  ? "text-gray-200"
                  : "text-gray-700"
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>
        <button
          onClick={toggleTheme}
          className="text-xl text-gray-500 hover:text-indigo-600 transition-colors p-2 rounded-full"
        >
          {theme === "dark" ? <FaSun /> : <FaRegMoon />}
        </button>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-center max-w-6xl mx-auto min-h-[70vh] px-2 md:px-16 gap-12">
        {/* Sol: Başlık ve Butonlar */}
        <div className="flex-1 flex flex-col items-start justify-end max-w-xl py-12">
          <p className="text-lg text-lime-700 dark:text-white mb-2">
            Merhaba, ben Salih <span className="inline-block">👋</span>
          </p>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-2 leading-tight">
            <span className="text-indigo-600">Front</span>end
            <br />
            <span className="text-gray-900 dark:text-white">Developer</span>
          </h1>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 mt-2">
            "Kullanıcı odaklı, modern ve responsive web arayüzleri
            geliştiriyorum."
          </p>
          <div className="flex gap-4">
            <a
              href="mailto:salihbozdemir1@gmail.com"
              className="bg-indigo-600 text-white font-semibold px-6 py-3 rounded-lg shadow hover:bg-indigo-700 transition"
            >
              İletişime Geç
            </a>
            <a
              href="#projects"
              onClick={(e) => handleSmoothScroll(e, "#projects")}
              className="bg-white border border-gray-300 dark:bg-gray-900 dark:border-gray-700 text-gray-800 dark:text-gray-100 font-semibold px-6 py-3 rounded-lg shadow hover:border-indigo-600 hover:text-indigo-600 transition"
            >
              Projeleri Gör
            </a>
          </div>
        </div>
        {/* Sağ: Profil Fotoğrafı */}
        <div className="flex-1 flex items-center justify-center md:justify-center max-w-xl py-12">
          <div className="saturn-body relative md:static flex items-center justify-center">
            <div className="scene">
              <div className="scene_titanShadow"></div>
              <div className="t_wrap">
                <div className="scene_titan">
                  <div className="eyes">
                    <div className="eye eye--left"></div>
                    <div className="eye eye--right"></div>
                  </div>
                </div>
              </div>
              <div className="scene_saturn">
                <div className="scene_saturn__face">
                  <div className="face_clip">
                    <div className="eye eye--left"></div>
                    <div className="eye eye--right"></div>
                    <div className="mouth"></div>
                  </div>
                </div>
                <div className="scene_saturn__shadow"></div>
                <div className="scene_saturn__shadowRing"></div>
                <div className="scene_saturn__sparks">
                  <div className="spark"></div>
                  <div className="spark"></div>
                  <div className="spark"></div>
                  <div className="spark"></div>
                  <div className="spark"></div>
                  <div className="spark"></div>
                  <div className="spark"></div>
                  <div className="spark"></div>
                  <div className="spark"></div>
                  <div className="spark"></div>
                  <div className="spark"></div>
                  <div className="spark"></div>
                  <div className="spark"></div>
                  <div className="spark"></div>
                  <div className="spark"></div>
                  <div className="spark"></div>
                  <div className="spark"></div>
                  <div className="spark"></div>
                  <div className="spark"></div>
                  <div className="spark"></div>
                </div>
                <div className="scene_saturn__ring">
                  <div className="small">
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                    <div className="small_part"></div>
                  </div>
                  <div className="layer">
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                  </div>
                  <div className="layer">
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                  </div>
                  <div className="layer">
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                    <div className="layer_part"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-2 max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center text-gray-900 dark:text-white">
          Projelerim
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((proj, i) => {
            const isVideo = proj.images[0].endsWith(".mp4");
            const hasMultiple = proj.images.length > 1;
            return (
              <div
                key={i}
                className={
                  "rounded-2xl shadow-lg overflow-hidden hover:scale-[1.03] hover:shadow-2xl transition-all duration-300 group cursor-pointer " +
                  (theme === "dark"
                    ? "bg-gray-900 border border-gray-800"
                    : "bg-white border border-gray-200")
                }
                onClick={() => {
                  if (isVideo) {
                    setVideoModal({ open: true, src: proj.images[0] });
                  } else if (hasMultiple) {
                    // Çoklu görsel: tıklayınca galeri aç
                    setGallery({ open: true, images: proj.images, index: 0 });
                  }
                }}
              >
                {isVideo ? (
                  <div className="w-full h-48 flex items-center justify-center bg-black relative">
                    <span className="text-white text-4xl">▶️</span>
                  </div>
                ) : (
                  <div className="w-full h-48 relative overflow-hidden">
                    <img
                      src={proj.images[0]}
                      alt={proj.title}
                      className="w-full h-48 object-cover group-hover:opacity-90 transition"
                    />
                    {/* "Geliştirme devam ediyor" rozeti — sol üst */}
                    {proj.status === "dev" && (
                      <span className="absolute top-2 left-2 bg-amber-500/95 text-white text-[11px] font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm flex items-center gap-1 shadow-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                        Geliştirme devam ediyor
                      </span>
                    )}
                    {/* Çoklu görsel varsa köşede sayaç rozeti */}
                    {hasMultiple && (
                      <span className="absolute top-2 right-2 bg-black/70 text-white text-xs font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm flex items-center gap-1">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-3.5 h-3.5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M4 5h16M4 5v14a1 1 0 001 1h14a1 1 0 001-1V5M4 5l2-2h12l2 2M9 11h6"
                          />
                        </svg>
                        {proj.images.length}
                      </span>
                    )}
                  </div>
                )}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                    {proj.title}
                  </h3>
                  <p className="text-gray-700 dark:text-gray-400 mb-4">
                    {proj.desc}
                  </p>
                  {/* Buton kuralları:
                      - Geçerli dış linki varsa: "Görüntüle" butonu yeni sekmede açar.
                      - Video kartıysa: "Görüntüle" butonu video modal'ını açar.
                      - Sendapex/Cargomda ve ICMS gibi linki olmayan statik kartlarda buton gösterilmez. */}
                  {proj.href.startsWith("http") ? (
                    <a
                      href={proj.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-5 py-2 rounded-lg shadow-sm hover:shadow-md transition text-sm"
                    >
                      Görüntüle
                    </a>
                  ) : isVideo ? (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setVideoModal({ open: true, src: proj.images[0] });
                      }}
                      className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-5 py-2 rounded-lg shadow-sm hover:shadow-md transition text-sm"
                    >
                      Görüntüle
                    </button>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
        {/* Video Modal */}
        {videoModal.open && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 max-w-2xl w-full relative flex flex-col items-center">
              <button
                className="absolute top-2 right-2 text-2xl text-gray-700 dark:text-gray-200 hover:text-red-500"
                onClick={() => {
                  setVideoModal({ open: false, src: null });
                  if (videoRef.current) videoRef.current.pause();
                }}
                aria-label="Kapat"
              >
                ×
              </button>
              <video
                ref={videoRef}
                src={videoModal.src || ""}
                controls
                autoPlay
                className="w-full rounded-lg"
                style={{ maxHeight: "60vh" }}
              />
            </div>
          </div>
        )}

        {/* Görsel Galerisi Modal'ı — çoklu görsel olan projeler için */}
        {gallery.open && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
            onClick={() => setGallery({ open: false, images: [], index: 0 })}
          >
            <div
              className="relative max-w-4xl w-full flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Kapat */}
              <button
                className="absolute -top-2 right-0 text-3xl text-white hover:text-red-400 transition z-10"
                onClick={() => setGallery({ open: false, images: [], index: 0 })}
                aria-label="Kapat"
              >
                ×
              </button>

              {/* Önceki */}
              {gallery.images.length > 1 && (
                <button
                  className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 sm:-translate-x-12 bg-white/15 hover:bg-white/30 text-white rounded-full w-11 h-11 flex items-center justify-center text-2xl backdrop-blur-sm transition"
                  onClick={() => goGallery(-1)}
                  aria-label="Önceki"
                >
                  ‹
                </button>
              )}

              {/* Görsel */}
              <img
                src={gallery.images[gallery.index]}
                alt={`Görsel ${gallery.index + 1}`}
                className="max-h-[80vh] max-w-full rounded-lg shadow-2xl object-contain"
              />

              {/* Sonraki */}
              {gallery.images.length > 1 && (
                <button
                  className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 sm:translate-x-12 bg-white/15 hover:bg-white/30 text-white rounded-full w-11 h-11 flex items-center justify-center text-2xl backdrop-blur-sm transition"
                  onClick={() => goGallery(1)}
                  aria-label="Sonraki"
                >
                  ›
                </button>
              )}

              {/* Sayaç: 2 / 5 */}
              {gallery.images.length > 1 && (
                <span className="mt-4 text-white/80 text-sm font-medium">
                  {gallery.index + 1} / {gallery.images.length}
                </span>
              )}
            </div>
          </div>
        )}
      </section>

      {/* About Section */}
      <section
        id="about"
        className="py-24 px-4 flex justify-center items-center bg-gradient-to-br from-indigo-100/60 via-white to-indigo-200/40 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900"
      >
        <div className="w-full max-w-5xl rounded-2xl shadow-2xl bg-white dark:bg-gray-900 p-10 flex flex-col md:flex-row gap-10">
          <div className="flex-1 flex flex-col gap-6 justify-center">
            <h2 className="text-4xl font-extrabold mb-2 text-black dark:text-white">
              Ben <span className="text-indigo-600">Kimim</span>
            </h2>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
              6+ yıllık arayüz geliştirme deneyimine sahibim.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Vue, React ve TypeScript ile performanslı, ölçeklenebilir ve
              kullanıcı odaklı web uygulamaları geliştiriyorum. .NET MVC, Django
              ve REST API entegrasyonları konusunda deneyimliyim; lojistik, medya,
              oyun ve SaaS alanlarında farklı projelerde görev alarak hem mevcut
              sistemlerin modernizasyonu hem de yeni ürünlerin geliştirilmesi
              süreçlerinde rol aldım.
            </p>
            <div>
              <h3 className="font-semibold mb-2 text-gray-800 dark:text-gray-200">
                My Stack:
              </h3>
              <div className="flex flex-wrap gap-2">
                <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">
                  React / Vue
                </span>
                <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">
                  Next.js / Nuxt
                </span>
                <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">
                  TypeScript
                </span>
                <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">
                  Tailwind
                </span>
                <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">
                  Django
                </span>
                <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">
                  ASP.NET MVC
                </span>
                <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">
                  PostgreSQL
                </span>
                <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">
                  Docker
                </span>
                <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">
                  React Native
                </span>
              </div>
            </div>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center">
            <span className="font-semibold mb-2 text-gray-800 dark:text-gray-200 text-[6em]">
              ?
            </span>
            <div className="w-full flex items-center justify-center"></div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section
        id="experience"
        className="py-24 px-4 flex justify-center items-center bg-gradient-to-br from-indigo-100/60 via-white to-indigo-200/40 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900"
      >
        <div className="w-full max-w-5xl rounded-2xl shadow-2xl bg-white dark:bg-gray-900 p-10 flex flex-col gap-10">
          <h2 className="text-4xl font-extrabold mb-6 text-black dark:text-white">
            Deneyim<span className="text-indigo-600">.</span>
          </h2>
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex flex-row flex-wrap md:flex-col gap-4 md:w-1/4">
              {companies.map((company, idx) => (
                <button
                  key={company}
                  onClick={() => setSelectedCompany(idx)}
                  className={`text-left px-4 py-2 rounded-lg font-semibold transition-colors text-base ${
                    selectedCompany === idx
                      ? "bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-200"
                      : "text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-800"
                  }`}
                >
                  {company}
                </button>
              ))}
            </div>
            <div className="flex-1 bg-gray-50 dark:bg-gray-800 rounded-xl p-6 shadow flex flex-col gap-2">
              {experienceDetails[selectedCompany]}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className="py-24 px-4 flex justify-center items-center bg-gradient-to-br from-indigo-100/60 via-white to-indigo-200/40 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900"
      >
        <div className="w-full max-w-5xl rounded-2xl shadow-2xl bg-white dark:bg-gray-900 p-10">
          <h2 className="text-4xl font-extrabold mb-8 text-black dark:text-white">
            Yetenekler<span className="text-indigo-600">.</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <h3 className="font-semibold mb-2 text-gray-800 dark:text-gray-200">
                Frontend
              </h3>
              <ul className="text-gray-600 dark:text-gray-300 text-base list-disc list-inside">
                <li>React</li>
                <li>Vue</li>
                <li>Next.js / Nuxt</li>
                <li>TypeScript</li>
                <li>Tailwind CSS</li>
                <li>Bootstrap</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2 text-gray-800 dark:text-gray-200">
                Backend
              </h3>
              <ul className="text-gray-600 dark:text-gray-300 text-base list-disc list-inside">
                <li>Django / Python</li>
                <li>ASP.NET MVC</li>
                <li>PostgreSQL</li>
                <li>REST API</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2 text-gray-800 dark:text-gray-200">
                Mobil &amp; DevOps
              </h3>
              <ul className="text-gray-600 dark:text-gray-300 text-base list-disc list-inside">
                <li>React Native</li>
                <li>Docker</li>
                <li>Nginx</li>
                <li>Linux</li>
                <li>Git</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2 text-gray-800 dark:text-gray-200">
                Oyun &amp; Tasarım
              </h3>
              <ul className="text-gray-600 dark:text-gray-300 text-base list-disc list-inside">
                <li>Unity / C#</li>
                <li>Firebase</li>
                <li>Illustrator</li>
                <li>UI/UX Design</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Call-to-Action */}
      <section className="py-16 px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Birlikte çalışalım mı?
        </h2>
        <p className="text-lg text-gray-500 mb-6">
          Projeleriniz veya işbirliği için bana ulaşabilirsiniz.
        </p>
        <a
          href="mailto:salih@example.com"
          className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-3 rounded-full text-lg shadow-lg transition"
        >
          İletişime Geç
        </a>
      </section>

      {/* Footer */}
      <footer className="text-center p-8 text-gray-500">
        <p>&copy; 2025 Salih Bozdemir. Tüm hakları saklıdır.</p>
      </footer>
    </div>
  );
};

export default Home;
