import styles from './Hero.module.css';

export default function Hero() {
  const renderText = (text) => {
    return text.split('').map((char, index) => (
      <span key={index} className={styles.hoverLetter}>
        {char === ' ' ? '\u00A0' : char}
      </span>
    ));
  };

  return (
    <section className={styles.heroSection}>
      <div className={styles.heroWrapper}>
        {/* Arka plan yazısı — SUEDA solda, KURNAZ sağda, ikisi de aynı tarz */}
        <h1 className={styles.hugeBackgroundText} aria-hidden="true">
          <span className={styles.nameWord}>{renderText('SUEDA')}</span>
          <span className={styles.nameWord}>{renderText('KURNAZ')}</span>
        </h1>
        
        {/* Profil fotoğrafı — ortada */}
        <div className={styles.profileContainer}>
           <img src="/profile.png" alt="Sueda Kurnaz" className={styles.profileImg} />
        </div>

        {/* Ünvan çubuğu */}
        <div className={styles.titleBadge}>
          UI/UX TASARIMCI - AI-NATİVE GELİŞTİRİCİ
        </div>
        
        <div className={styles.scrollArrow}>↓</div>
      </div>
    </section>
  );
}
