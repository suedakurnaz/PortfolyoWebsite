import fs from 'fs';
import path from 'path';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import styles from './page.module.css';

export default function SocialMediaPage() {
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

  return (
    <>
      <Navbar />
      <main className={styles.socialMain}>
        <div className="container">
          <Link href="/#sosyal" className={styles.backLink}>← Ana Sayfa</Link>
          
          <div className={styles.header}>
            <h1>Sosyal Medya İçerikleri / Kartvizit</h1>
            <p>Topluluklar, etkinlikler ve kurumsal markalar için hazırlanan tüm tasarımlar.</p>
          </div>
          
          {images.length === 0 ? (
            <div className={styles.emptyState}>
              <p>Henüz görsel yüklenmedi.</p>
              <p><code>public/social-media/</code> klasörüne tasarım görsellerinizi (PNG/JPG) atın.</p>
              <p>Görseller otomatik olarak Pinterest tarzı Masonry Grid ile dizilecektir.</p>
            </div>
          ) : (
            <div className={styles.masonryGrid}>
              {images.map((image, idx) => (
                <div key={idx} className={styles.masonryItem}>
                  <img src={`/social-media/${image}`} alt={`Sosyal Medya Tasarımı ${idx + 1}`} loading="lazy" />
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
