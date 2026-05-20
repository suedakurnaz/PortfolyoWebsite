'use client';

import Link from 'next/link';
import styles from './ProjectNavbar.module.css';

export default function ProjectNavbar({ projectName }) {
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
          <Link href="/" className={styles.link}>Ana Sayfa</Link>
          <span className={styles.activeLink}>{projectName}</span>
          <a href="#kapsam" onClick={(e) => scrollTo(e, 'kapsam')} className={styles.link}>Kapsam</a>
          <a href="#gorseller" onClick={(e) => scrollTo(e, 'gorseller')} className={styles.link}>Görseller</a>
        </div>
        
        <div className={styles.navActions}>
          <Link href="/" className={styles.backBtn}>
            ← Ana Sayfa
          </Link>
        </div>
      </div>
    </nav>
  );
}
