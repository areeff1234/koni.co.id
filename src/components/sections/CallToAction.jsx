import "./CallToAction.css";

export default function CallToAction() {
  return (
    <section className="cta" id="cta">
      <div className="cta__bg" aria-hidden="true">
        <div className="cta__bg-circle cta__bg-circle--1" />
        <div className="cta__bg-circle cta__bg-circle--2" />
        <div className="cta__bg-grid" />
      </div>

      <div className="container">
        <div className="cta__inner">
          {/* Left – Daftar Atlet */}
          <div className="cta__card cta__card--atlet">
            <span className="cta__icon">🏃</span>
            <h3 className="cta__card-title">Daftar sebagai Atlet</h3>
            <p className="cta__card-desc">
              Bergabunglah dengan lebih dari 45.000 atlet nasional. Raih prestasi, dapatkan dukungan, dan bawa nama Indonesia ke kancah dunia.
            </p>
            <ul className="cta__benefits">
              <li>✅ Akses program pelatihan nasional</li>
              <li>✅ Dukungan dana & fasilitas</li>
              <li>✅ Jalur ke PON & SEA Games</li>
            </ul>
            <a href="#" className="btn-primary cta__btn">
              Daftar Sekarang →
            </a>
          </div>

          {/* Divider */}
          <div className="cta__divider">
            <span>atau</span>
          </div>

          {/* Right – Daftar Event */}
          <div className="cta__card cta__card--event">
            <span className="cta__icon">🏟️</span>
            <h3 className="cta__card-title">Daftarkan Event Anda</h3>
            <p className="cta__card-desc">
              Instansi, federasi, atau organisasi olahraga? Daftarkan event Anda di platform KONI dan jangkau lebih banyak peserta.
            </p>
            <ul className="cta__benefits">
              <li>✅ Promosi ke seluruh Indonesia</li>
              <li>✅ Manajemen peserta terintegrasi</li>
              <li>✅ Laporan & statistik lengkap</li>
            </ul>
            <a href="#" className="btn-outline cta__btn">
              Daftarkan Event →
            </a>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="cta__strip">
          <p className="cta__strip-text">
            Butuh informasi lebih lanjut? Hubungi kami
          </p>
          <div className="cta__contacts">
            <a href="mailto:info@koni.or.id" className="cta__contact">
              📧 info@koni.or.id
            </a>
            <a href="tel:+62211234567" className="cta__contact">
              📞 (021) 123-4567
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
