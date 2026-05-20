import fs from 'fs';
import path from 'path';
import Link from 'next/link';
import styles from './SocialMedia.module.css';

export default function SocialMedia() {
  const directoryPath = path.join(process.cwd(), 'public/social-media');
  let images = [];
  
  try {
    if (fs.existsSync(directoryPath)) {
      const files = fs.readdirSync(directoryPath);
      images = files.filter(file => /\.(jpg|jpeg|png|gif|webp)$/i.test(file));
      images.sort();
    }
  } catch (error) {
    console.error("Social media folder read error:", error);
  }

  // Ana sayfada sadece ilk 7 görseli göster
  const previewImages = images.slice(0, 7);

  return (
    <section className={styles.socialSection} id="sosyal">
      <div className="container">
        <h2 className={styles.sectionTitle}>Sosyal Medya İçerikleri / Kartvizit</h2>
        
        {images.length === 0 ? (
          <div className={styles.emptyState}>
            <p>Henüz sosyal medya görseli eklenmedi.</p>
            <p><code>public/social-media/</code> dizinine PNG/JPG görsellerinizi ekleyin.</p>
          </div>
        ) : (
          <div className={styles.bentoGrid}>
            {previewImages.map((image, idx) => (
              <div key={idx} className={styles.bentoItem}>
                <img src={`/social-media/${image}`} alt={`Sosyal Medya ${idx + 1}`} loading="lazy" />
              </div>
            ))}
            
            {/* DEVAMI İÇİN TIKLA */}
            <Link href="/social-media" className={styles.moreButtonBox}>
              <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
              <span>DEVAMI İÇİN TIKLA</span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
