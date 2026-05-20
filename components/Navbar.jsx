'use client';

import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
  const scrollTo = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={styles.navbar}>
      <div className={`container ${styles.navContainer}`}>
        <div className={styles.navLinks}>
          <a href="#hero" onClick={(e) => scrollTo(e, 'hero')} className={styles.link}>Ana Sayfa</a>
          <a href="#hakkimda" onClick={(e) => scrollTo(e, 'hakkimda')} className={styles.link}>Hakkımda</a>
          <a href="#projeler" onClick={(e) => scrollTo(e, 'projeler')} className={styles.link}>Projeler</a>
          <a href="#sosyal" onClick={(e) => scrollTo(e, 'sosyal')} className={styles.link}>Sosyal Medya</a>
          <a href="#galeri" onClick={(e) => scrollTo(e, 'galeri')} className={styles.link}>AI Galerisi</a>
        </div>
        
        <div className={styles.navActions}>
          <a href="/cv/cv.pdf" target="_blank" rel="noopener noreferrer" className={styles.link}>
            Özgeçmiş (CV)
          </a>
          <a href="#iletisim" onClick={(e) => scrollTo(e, 'iletisim')} className={styles.contactBtn}>
            İletişim
          </a>
        </div>
      </div>
    </nav>
  );
}
