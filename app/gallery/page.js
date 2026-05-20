import fs from 'fs';
import path from 'path';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './page.module.css';

export default function FullGallery() {
  const directoryPath = path.join(process.cwd(), 'public/gallery');
  let images = [];
  
  try {
    if (fs.existsSync(directoryPath)) {
      const files = fs.readdirSync(directoryPath);
      images = files.filter(file => /\.(jpg|jpeg|png|gif|webp)$/i.test(file));
      images.sort();
    }
  } catch (error) {
    console.error("Gallery folder read error:", error);
  }

  return (
    <>
      <Navbar />
      <main className={styles.galleryMain}>
        <div className="container">
          <div className={styles.header}>
            <h1>AI Galerisi / Tasarım Arşivi</h1>
            <p>Burada tüm çalışmalarım listelenmektedir.</p>
          </div>
          
          {images.length === 0 ? (
            <div className={styles.emptyGallery}>
              <p>Galeri Klasörüne henüz görsel yüklenmedi.</p>
              <p><code>public/gallery/</code> içerisine atacağınız görseller AI galerisinde listelenecek.</p>
            </div>
          ) : (
            <div className={styles.masonryGrid}>
              {images.map((image, idx) => (
                <div key={idx} className={styles.galleryItem}>
                  <img src={`/gallery/${image}`} alt={`Sueda Kurnaz AI Artwork ${idx + 1}`} loading="lazy" />
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
