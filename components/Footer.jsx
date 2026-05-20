import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer} id="iletisim">
      <div className={`container ${styles.footerContainer}`}>
        
        {/* İletişim Başlığı */}
        <div className={styles.contactHeader}>
          <h2>İletişim</h2>
          <p>Projeleriniz, iş birlikleri veya sadece selam vermek için bana ulaşabilirsiniz.</p>
        </div>

        {/* İletişim Linkleri */}
        <div className={styles.contactLinks}>
          <a href="mailto:suedakurnaz@email.com" className={styles.contactItem}>
            <span className={styles.contactIcon}>✉</span>
            <span>suedakurnaz@email.com</span>
          </a>
          <a href="https://linkedin.com/in/suedakurnaz" target="_blank" rel="noopener noreferrer" className={styles.contactItem}>
            <span className={styles.contactIcon}>in</span>
            <span>LinkedIn</span>
          </a>
          <a href="https://behance.net/suedakurnaz" target="_blank" rel="noopener noreferrer" className={styles.contactItem}>
            <span className={styles.contactIcon}>Bē</span>
            <span>Behance</span>
          </a>
          <a href="https://github.com/suedakurnaz" target="_blank" rel="noopener noreferrer" className={styles.contactItem}>
            <span className={styles.contactIcon}>⌘</span>
            <span>GitHub</span>
          </a>
          <a href="https://instagram.com/suedakurnaz" target="_blank" rel="noopener noreferrer" className={styles.contactItem}>
            <span className={styles.contactIcon}>◎</span>
            <span>Instagram</span>
          </a>
        </div>

        {/* Alt Bar */}
        <div className={styles.bottomBar}>
          <h3>SUEDA <span className="neon-text">KURNAZ</span></h3>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} Sueda Kurnaz. Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </footer>
  );
}
