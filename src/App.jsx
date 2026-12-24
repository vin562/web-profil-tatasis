import { useEffect, useState } from "react"
import { siteConfig } from "./config/site"
import { navigation, portfolio, process, services, values } from "./data/content"
import "./App.css"

function Icon({ name, size = 24 }) {
  const paths = {
    globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/></>,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></>,
    chip: <><rect x="7" y="7" width="10" height="10" rx="2"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3"/><rect x="10" y="10" width="4" height="4"/></>,
    grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
    structure: <><rect x="3" y="3" width="18" height="5" rx="2"/><path d="M6 8v12M12 8v12M18 8v12M6 14h12"/></>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 21c.8-4.3 3.5-7 8-7s7.2 2.7 8 7"/></>,
    network: <><circle cx="12" cy="5" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="18" r="2"/><path d="M12 7v5M12 12l-7 4M12 12l7 4"/></>,
    scale: <><path d="M4 20V8M10 20V4M16 20v-9M22 20V7"/><path d="M2 20h22"/></>,
    chat: <><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8Z"/><path d="M8 9h8M8 13h5"/></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
    phone: <><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

function Logo({ light = false, onLight = false }) {
  const logoFile = light
    ? "logo-tatasis-main.png"
    : onLight
      ? "logo-tatasis-dark.png"
      : "logo-tatasis-main.png"

  return (
    <a className={`logo ${light ? "logo-light" : ""}`} href="#home" aria-label="Beranda TataSis">
      <img
        className="logo-image"
        src={`${import.meta.env.BASE_URL}${logoFile}`}
        alt="TataSis — Digital Systems & Technology"
      />
    </a>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [formStatus, setFormStatus] = useState("")

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const whatsappUrl = siteConfig.whatsapp
    ? `https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`
    : "#contact"

  const closeMenu = () => setMenuOpen(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.checkValidity()) {
      form.reportValidity()
      setFormStatus("Mohon lengkapi semua kolom yang wajib diisi.")
      return
    }
    const data = new FormData(form)
    const message = [
      "Halo TataSis,",
      `Nama: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Nomor WhatsApp: ${data.get("phone")}`,
      `Layanan yang dibutuhkan: ${data.get("service")}`,
      `Kebutuhan: ${data.get("message")}`,
    ].join("\n")

    if (!siteConfig.whatsapp) {
      setFormStatus("Permintaan Anda sudah siap, tetapi nomor WhatsApp TataSis belum tersedia untuk mengirimkannya.")
      return
    }
    window.open(`${whatsappUrl}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer")
    setFormStatus("WhatsApp dibuka dengan detail permintaan konsultasi Anda.")
    form.reset()
  }

  return (
    <>
      <header className={`header ${scrolled ? "header-scrolled" : ""}`}>
        <div className="container nav-wrap">
          <Logo onLight={scrolled} />
          <button
            className={`menu-button ${menuOpen ? "is-open" : ""}`}
            type="button"
            aria-label="Buka atau tutup navigasi"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span /><span /><span />
          </button>
          <nav className={menuOpen ? "nav-open" : ""} aria-label="Navigasi utama">
            {navigation.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>
            ))}
          </nav>
          <a className="button button-small nav-cta" href={whatsappUrl} target={siteConfig.whatsapp ? "_blank" : undefined} rel="noreferrer">
            Let&apos;s Talk <Icon name="arrow" size={17} />
          </a>
        </div>
      </header>

      <main>
        <section className="hero section-dark" id="home">
          <div className="hero-grid" aria-hidden="true" />
          <div className="container hero-layout">
            <div className="hero-copy">
              <div className="eyebrow"><span />Digital systems & technology</div>
              <h1>Building Ideas into <em>Intelligent Systems.</em></h1>
              <p>Kami membantu mewujudkan kebutuhan bisnis menjadi solusi digital yang praktis—mulai dari website hingga sistem yang memudahkan pekerjaan sehari-hari.</p>
              <div className="hero-actions">
                <a className="button" href="#services">Explore Our Services <Icon name="arrow" size={18} /></a>
                <a className="button button-ghost" href="#contact">Let&apos;s Work Together</a>
              </div>
              <div className="hero-meta">
                <div><strong>4</strong><span>Bidang layanan utama</span></div>
                <div><strong>∞</strong><span>Peluang untuk dikembangkan</span></div>
              </div>
            </div>

            <div className="hero-visual" aria-label="Ilustrasi sistem digital yang saling terhubung">
              <div className="orbital orbital-one" />
              <div className="orbital orbital-two" />
              <div className="system-core">
                <div className="core-grid" />
                <div className="core-ring ring-a" />
                <div className="core-ring ring-b" />
                <span className="core-dot dot-a" />
                <span className="core-dot dot-b" />
                <span className="core-dot dot-c" />
              </div>
              <div className="floating-card card-a">
                <span className="card-icon"><Icon name="network" size={19}/></span>
                <div><small>Terhubung</small><strong>Sistem digital</strong></div>
              </div>
              <div className="floating-card card-b">
                <span className="card-icon"><Icon name="chip" size={19}/></span>
                <div><small>IoT &amp; automasi</small><strong>Perangkat pintar</strong></div>
              </div>
              <div className="floating-card card-c">
                <span className="card-icon"><Icon name="grid" size={19}/></span>
                <div><small>Terstruktur</small><strong>Solusi web</strong></div>
              </div>
            </div>
          </div>
        </section>

        <section className="about section-white" id="about">
          <div className="container about-layout">
            <div className="about-heading">
              <div className="section-label"><span>01</span> About TataSis</div>
              <h2>Technology Built Around <em>Your Ideas.</em></h2>
            </div>
            <div className="about-copy">
              <p className="lead">TataSis membantu bisnis dan organisasi menemukan solusi digital yang terstruktur, saling terhubung, dan praktis digunakan.</p>
              <p>Kami mendengarkan kebutuhan Anda, menyusun rencana yang jelas, lalu merancang solusi yang sesuai—baik berupa website, aplikasi, maupun sistem yang membantu pekerjaan sehari-hari.</p>
            </div>
            <div className="founders">
              <article>
                <div className="founder-avatar" aria-hidden="true">A</div>
                <div><small>Pendiri</small><strong>Arvin</strong></div>
              </article>
              <article>
                <div className="founder-avatar" aria-hidden="true">P</div>
                <div><small>Pendiri</small><strong>Padill</strong></div>
              </article>
            </div>
          </div>
        </section>

        <section className="services section-light" id="services">
          <div className="container">
            <div className="section-heading">
              <div>
                <div className="section-label"><span>02</span> Our Services</div>
                <h2>Technology Solutions for <em>Your Next Step.</em></h2>
              </div>
              <p>Empat bidang layanan untuk membantu mengubah kebutuhan Anda menjadi solusi digital yang berguna.</p>
            </div>
            <div className="service-grid">
              {services.map((service) => (
                <article className="service-card" key={service.title}>
                  <div className="service-top">
                    <span className="service-number">{service.number}</span>
                    <span className="service-icon"><Icon name={service.icon} size={28}/></span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ul>
                    {service.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <a href="#contact" aria-label={`Diskusikan layanan ${service.title}`}>
                    Discuss this service <Icon name="arrow" size={17}/>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="why section-dark">
          <div className="container why-layout">
            <div className="why-copy">
              <div className="section-label section-label-light"><span>03</span> Our Principles</div>
              <h2>Why Work With <em>TataSis?</em></h2>
              <p>Anda mendapat proses kerja yang terarah, komunikasi yang jelas, dan teknologi yang dipilih sesuai kebutuhan.</p>
            </div>
            <div className="value-grid">
              {values.map(([icon, title, description], index) => (
                <article className="value-card" key={title}>
                  <div className="value-number">0{index + 1}</div>
                  <span className="value-icon"><Icon name={icon} size={23}/></span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="portfolio section-white" id="portfolio">
          <div className="container">
            <div className="section-heading portfolio-heading">
              <div>
                <div className="section-label"><span>04</span> Portfolio</div>
                <h2>Selected Works <em>& Projects.</em></h2>
              </div>
              <p>Contoh berikut menggambarkan jenis solusi yang dapat dikembangkan; semuanya merupakan konsep, bukan proyek klien yang telah dikerjakan.</p>
            </div>
            <div className="portfolio-grid">
              {portfolio.map((project, index) => (
                <article className={`project-card project-${index + 1}`} key={project.title}>
                  <div className={`project-preview preview-${project.accent}`}>
                    <span className="preview-label">Pratinjau konsep</span>
                    <div className="browser-ui">
                      <div className="browser-bar"><i/><i/><i/></div>
                      <div className="browser-body">
                        <span className="mock-sidebar" />
                        <div className="mock-content">
                          <span /><span /><span />
                          <div className="mock-chart"><i/><i/><i/><i/><i/></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="project-info">
                    <div><small>{project.category}</small><h3>{project.title}</h3></div>
                    <a href="#contact" aria-label={`Diskusikan solusi seperti ${project.title}`}><Icon name="arrow" size={20}/></a>
                  </div>
                  <p>{project.description}</p>
                  <div className="tech-list">{project.tech.map((item) => <span key={item}>{item}</span>)}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="process section-light" id="process">
          <div className="container">
            <div className="section-heading process-heading">
              <div>
                <div className="section-label"><span>05</span> Working Process</div>
                <h2>From Ideas to <em>Real Solutions.</em></h2>
              </div>
              <p>Enam tahapan kerja membantu menjaga kebutuhan, rancangan, dan hasil tetap sejalan.</p>
            </div>
            <div className="process-grid">
              {process.map(([number, title, description]) => (
                <article className="process-card" key={title}>
                  <div className="process-number">{number}</div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="cta section-dark">
          <div className="cta-lines" aria-hidden="true" />
          <div className="container cta-layout">
            <div>
              <div className="section-label section-label-light"><span>Next</span> Start a Conversation</div>
              <h2>Have an Idea? <em>Let&apos;s Build It Together.</em></h2>
            </div>
            <div>
              <p>Ceritakan kebutuhan Anda. Kami akan membantu mencari solusi digital yang sesuai untuk bisnis Anda.</p>
              <a className="button" href="#contact">Start a Project <Icon name="arrow" size={18}/></a>
            </div>
          </div>
        </section>

        <section className="contact section-white" id="contact">
          <div className="container contact-layout">
            <div className="contact-info">
              <div className="section-label"><span>06</span> Contact</div>
              <h2>Let&apos;s Talk About <em>Your Next Project.</em></h2>
              <p>Ceritakan kebutuhan atau kendala yang ingin Anda atasi. Kita mulai dengan memahami masalahnya dan menentukan langkah yang tepat.</p>
              <div className="contact-links">
                <a href={whatsappUrl} target={siteConfig.whatsapp ? "_blank" : undefined} rel="noreferrer">
                  <span><Icon name="phone" size={20}/></span>
                  <div><small>WhatsApp</small><strong>{siteConfig.whatsapp || "Nomor WhatsApp belum tersedia"}</strong></div>
                </a>
                <a href={siteConfig.email ? `mailto:${siteConfig.email}` : "#contact"}>
                  <span><Icon name="mail" size={20}/></span>
                  <div><small>Email</small><strong>{siteConfig.email || "Alamat email belum tersedia"}</strong></div>
                </a>
              </div>
              <div className="social-links">
                {siteConfig.instagram ? <a href={siteConfig.instagram} target="_blank" rel="noreferrer">Instagram</a> : <span>Instagram belum tersedia</span>}
                {siteConfig.linkedin ? <a href={siteConfig.linkedin} target="_blank" rel="noreferrer">LinkedIn</a> : <span>LinkedIn belum tersedia</span>}
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <label>Nama <input name="name" type="text" required placeholder="Nama Anda" /></label>
                <label>Email <input name="email" type="email" required placeholder="nama@perusahaan.com" /></label>
              </div>
              <div className="form-row">
                <label>Nomor WhatsApp <input name="phone" type="tel" required placeholder="+62..." /></label>
                <label>Jenis layanan
                  <select name="service" required defaultValue="">
                    <option value="" disabled>Pilih layanan</option>
                    {services.map((service) => <option key={service.title}>{service.title}</option>)}
                  </select>
                </label>
              </div>
              <label>Deskripsi kebutuhan <textarea name="message" required rows="5" placeholder="Ceritakan kebutuhan atau kendala yang ingin Anda atasi..." /></label>
              <button className="button form-button" type="submit">Kirim Permintaan Konsultasi <Icon name="arrow" size={18}/></button>
              <p className={`form-status ${formStatus ? "visible" : ""}`} role="status">{formStatus}</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand">
              <Logo light />
              <p>Sistem digital yang terstruktur dan saling terhubung untuk membantu bisnis dan organisasi.</p>
            </div>
            <div className="footer-column">
              <strong>Navigation</strong>
              {navigation.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
            </div>
            <div className="footer-column">
              <strong>Services</strong>
              {services.map((service) => <a key={service.title} href="#services">{service.title}</a>)}
            </div>
            <div className="footer-column">
              <strong>Contact</strong>
              <span>{siteConfig.email || "Email belum tersedia"}</span>
              <span>{siteConfig.whatsapp || "WhatsApp belum tersedia"}</span>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 TataSis. Hak cipta dilindungi.</span>
            <span>Digital Systems & Technology</span>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
