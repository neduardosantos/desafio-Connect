import Logo from '../../assets/logo.png';
import Whatsapp from '../../assets/whatsapp.png';
import Instagram from '../../assets/instagram.png';
import Linkedin from '../../assets/linkedin.png';
import styles from './Footer.module.scss';

function Footer() {
  const socialLinks = [
    { name: 'WhatsApp', icon: Whatsapp, url: 'https://wa.me/' },
    { name: 'Instagram', icon: Instagram, url: 'https://instagram.com/' },
    { name: 'LinkedIn', icon: Linkedin, url: 'https://linkedin.com/' }
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        <div className={styles.logoSection}>
          <img src={Logo} alt="Logo da Connect" className={styles.logo} />
          <h2 className={styles.logoText}>Connect</h2>
        </div>

        <div className={styles.infoSection}>
          <p className={styles.copyright}>
            © {currentYear} Vai na Web & Empower. Todos os direitos reservados.
          </p>
          <p className={styles.disclaimer}>
            Projeto destinado exclusivamente a fins educativos.
          </p>
        </div>

        <nav className={styles.socialLinks} aria-label="Redes sociais">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label={social.name}
            >
              <img src={social.icon} alt={`${social.name} icon`} />
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
