const cards = [
    {
        href: 'https://www.instagram.com/reels/DFocbfMTAM2/',
        className: 'card featured passport-card',
        badgeClassName: 'card-badge badge-teal',
        badge: 'Informasi',
        title: 'Alur Urus Paspor',
        description:
            'Panduan lengkap proses pembuatan paspor mulai dari pendaftaran online, pembayaran, hingga pengambilan paspor.',
        action: 'Lihat panduan',
        backgroundImage: '/images/alur.png',
        backgroundPosition: 'center 30%',
    },
    {
        href: 'https://www.instagram.com/p/DIP97MqT-vx/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA%3D%3D',
        className: 'card passport-anak-card',
        badgeClassName: 'card-badge badge-teal',
        badge: 'Layanan',
        title: 'Paspor Anak',
        description:
            'Panduan khusus pengurusan paspor untuk pemohon di bawah umur, lengkap dengan persyaratan dan dokumen yang dibutuhkan.',
        action: 'Lihat panduan',
        backgroundImage: '/images/anak.png',
        backgroundPosition: 'center 50%',
    },
    {
        href: 'https://www.instagram.com/p/DF4MLm-BbOY/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA%3D%3D',
        className: 'card gold-card passport-hilang-card',
        badgeClassName: 'card-badge badge-gold',
        badge: 'Bantuan',
        title: 'Paspor Hilang & Rusak',
        description:
            'Informasi prosedur penggantian paspor hilang maupun rusak lengkap dengan syarat dan tahapan pengurusannya.',
        action: 'Lihat prosedur',
        backgroundImage: '/images/hilang.png',
        backgroundPosition: 'center 50%',
    },
    {
        href: 'https://makassar.imigrasi.go.id/',
        className: 'card gold-card website-card',
        badgeClassName: 'card-badge badge-gold',
        badge: 'Portal',
        title: 'Website Imigrasi',
        description:
            'Kunjungi website resmi Kantor Imigrasi Kelas I Khusus TPI Makassar untuk informasi layanan, berita, dan pengumuman terbaru.',
        action: 'Kunjungi website',
        backgroundImage: '/images/web.jpg',
        backgroundPosition: 'center 25%',
    },
    {
        href: 'https://makassar.imigrasi.go.id/',
        className: 'card gold-card website-card',
        badgeClassName: 'card-badge badge-gold',
        badge: 'Portal',
        title: 'Website Imigrasi',
        description:
            'Kunjungi website resmi Kantor Imigrasi Kelas I Khusus TPI Makassar untuk informasi layanan, berita, dan pengumuman terbaru.',
        action: 'Kunjungi website',
        backgroundImage: '/images/web.jpg',
        backgroundPosition: 'center 25%',
    },
];

function ServiceCard({
    href,
    className,
    badgeClassName,
    badge,
    title,
    description,
    action,
    backgroundImage,
    backgroundPosition,
}) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className={className}
            style={{
                backgroundImage: `url('${backgroundImage}')`,
                backgroundSize: 'cover',
                backgroundPosition,
                backgroundRepeat: 'no-repeat',
            }}
        >
            <div className="overlay"></div>

            <div className="card-content">
                <div className="card-header">
                    <span className={badgeClassName}>{badge}</span>
                </div>

                <h2 className="card-title">{title}</h2>

                <p className="card-desc">{description}</p>

                <div className="card-arrow">
                    <div className="arrow-line"></div>
                    {action}
                </div>
            </div>
        </a>
    );
}

export default function App() {
    return (
        <div className="wrap">
            <nav>
                <div className="nav-brand">
                    <div className="nav-logo">
                        <img
                            src="/images/logo.png"
                            alt="Logo Imigrasi"
                            className="w-12 h-12 object-contain"
                        />
                    </div>
                    <div>
                        <div className="nav-title">Imigrasi Makassar</div>
                        <div className="nav-sub">Kelas I Khusus TPI Makassar</div>
                    </div>
                </div>
                <div className="nav-links">
                    <a href="/" className="nav-link active">
                        Beranda
                    </a>
                    <a href="#layanan" className="nav-link">
                        Layanan
                    </a>
                    <a
                        href="https://makassar.imigrasi.go.id/"
                        target="_blank"
                        rel="noreferrer"
                        className="nav-link"
                    >
                        Website Resmi
                    </a>
                </div>
            </nav>

            <div className="kuota-card">
                <div className="kuota-center">
                    <h1 className="hero-title">
                        <span style={{ color: '#033566' }}>MEDIA</span> CENTER
                        <br />
                        <span className="gold">INTERAKTIF</span>
                    </h1>
                </div>

                <div className="kuota-icon">
                    <img
                        src="/images/logo.png"
                        alt="Logo Imigrasi"
                        className="kuota-logo"
                    />
                </div>
            </div>

            <div className="divider">
                <div className="divider-line"></div>
                <span className="divider-label" id="layanan">
                    Pilih Layanan
                </span>
                <div className="divider-line"></div>
            </div>

            <div className="grid-wrap">
                {cards.map((card) => (
                    <ServiceCard key={card.title} {...card} />
                ))}
            </div>

            <footer>
                <div className="footer-brand">
                    © 2026 &nbsp;
                    <strong>Kantor Imigrasi Kelas I Khusus TPI Makassar</strong>
                    &nbsp;—&nbsp; Direktorat Jenderal Imigrasi
                </div>
                <div className="footer-links">
                    <a href="#" className="footer-link">
                        Kebijakan Privasi
                    </a>
                    <a href="#" className="footer-link">
                        Hubungi Kami
                    </a>
                    <a
                        href="https://imigrasi.go.id"
                        target="_blank"
                        rel="noreferrer"
                        className="footer-link"
                    >
                        imigrasi.go.id
                    </a>
                </div>
            </footer>
        </div>
    );
}
