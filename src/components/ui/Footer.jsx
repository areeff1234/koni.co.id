import "./Footer.css";

const footerLinks = {
  "Tentang KONI": ["Profil Organisasi", "Sejarah", "Visi & Misi", "Struktur Pengurus", "Laporan Tahunan"],
  "Cabang Olahraga": ["Bulutangkis", "Atletik", "Renang", "Pencak Silat", "Semua Cabor →"],
  "Program": ["Pelatihan Nasional", "Beasiswa Atlet", "Sertifikasi Pelatih", "Pengembangan Daerah"],
  "Media": ["Berita", "Video Highlight", "Galeri Foto", "Press Kit", "Kontak Media"],
};

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="container">
          <div className="footer__grid">
            {/* Brand */}
            <div className="footer__brand">
              <div className="footer__logo">
                <div className="footer__logo-badge">🏅</div>
                <div>
                  <span className="footer__logo-main">KONI</span>
                  <span className="footer__logo-sub">Komite Olahraga Nasional Indonesia</span>
                </div>
              </div>
              <p className="footer__tagline">
                Membangun Atlet Berprestasi, Mengharumkan Nama Bangsa di Kancah Dunia.
              </p>
              <div className="footer__socials">
                {["𝕏", "📘", "📸", "▶️", "💬"].map((icon, i) => (
                  <a key={i} href="#" className="footer__social" aria-label={`Social ${i}`}>
                    {icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Links */}
            {Object.entries(footerLinks).map(([group, links]) => (
              <div className="footer__col" key={group}>
                <h4 className="footer__col-title">{group}</h4>
                <ul className="footer__col-links">
                  {links.map((link) => (
                    <li key={link}>
                      <a href="#">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <div className="footer__bottom-inner">
            <p className="footer__copy">
              © {new Date().getFullYear()} KONI – Komite Olahraga Nasional Indonesia. Hak cipta dilindungi.
            </p>
            <div className="footer__bottom-links">
              <a href="#">Kebijakan Privasi</a>
              <a href="#">Syarat & Ketentuan</a>
              <a href="#">Peta Situs</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
