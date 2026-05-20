import fs from 'fs';
import path from 'path';
import styles from './LogoCarousel.module.css';

export default function LogoCarousel() {
  const directoryPath = path.join(process.cwd(), 'public/logos');
  let logos = [];
  
  try {
    if (fs.existsSync(directoryPath)) {
      const files = fs.readdirSync(directoryPath);
      logos = files.filter(file => /\.(jpg|jpeg|png|gif|svg|webp)$/i.test(file));
    }
  } catch (error) {
    console.error("Logos folder read error:", error);
  }

  if (logos.length === 0) return null;

  // Döngünün asla kesilmemesi için logoları 10 defa klonluyoruz (güvenlik payı)
  // Bu şekilde ekranda her zaman bir akış olacak.
  const renderLogos = [...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos];

  return (
    <div className={styles.carouselContainer}>
      <div className={styles.carouselTrack}>
        {renderLogos.map((logo, idx) => (
          <div key={idx} className={styles.logoSlide}>
            <img src={`/logos/${logo}`} alt="Tech Logo" loading="lazy" className={styles.logoImg} />
          </div>
        ))}
      </div>
    </div>
  );
}
