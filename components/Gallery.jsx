import fs from 'fs';
import path from 'path';
import Link from 'next/link';
import styles from './Gallery.module.css';

export default function Gallery() {
  const directoryPath = path.join(process.cwd(), 'public/gallery');
  let images = [];
  
  try {
    if (fs.existsSync(directoryPath)) {
      const files = fs.readdirSync(directoryPath);
      images = files.filter(file => /\.(jpg|jpeg|png|gif|webp)$/i.test(file));
    }
  } catch (error) {
    console.error("Gallery folder read error:", error);
  }

  // Sadece ilk 11 görseli gösterelim (12. kutu "Devamı İçin Tıkla" olacak)
  const previewImages = images.slice(0, 11);

  return (
    <section className={styles.gallerySection} id="galeri">
      <div className="container">
        <h2 className={styles.galleryTitle}>AI Galerisi</h2>
        
        {images.length === 0 ? (
          <div className={styles.emptyGallery}>
            <p>Galeri Klasörüne henüz görsel yüklenmedi.</p>
            <p><code>public/gallery/</code> içerisine atacağınız görseller AI galerisinde listelenecek.</p>
          </div>
        ) : (
          <div className={styles.galleryGrid}>
            {previewImages.map((image, idx) => (
              <div key={idx} className={styles.galleryItem}>
                <img src={`/gallery/${image}`} alt={`AI Generation ${idx + 1}`} loading="lazy" />
              </div>
            ))}
            
            {/* Devamı İçin Tıkla (Sarı Kutu) */}
            <Link href="/gallery" className={styles.moreButtonBox}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
