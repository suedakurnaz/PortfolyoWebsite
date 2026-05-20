import fs from 'fs';
import path from 'path';
import ProjectNavbar from '@/components/ProjectNavbar';
import Footer from '@/components/Footer';
import styles from './page.module.css';
import Link from 'next/link';

/* ─────────────── PROJE VERİTABANI ─────────────── */
const projectDatabase = {
  "sparkzone": {
    title: "SparkZone",
    subtitle: "Spor Odaklı Veri Platformu",
    description: "Kapsamlı bir spor odaklı veri platformu. Kullanıcıların aktivitelerini, antrenmanlarını ve metriklerini takip edebileceği dinamik web uygulaması arayüzü tasarımı.",
    tags: ["UI/UX", "Figma", "SaaS", "Tasarım Sistemi", "Prototipleme"],
    liveLink: "#"
  },
  "haberver": {
    title: "HaberVer",
    subtitle: "AI Destekli Medya ve Eşleştirme Platformu",
    description: "Sektörel haber akışı sağlayan, CV ve portfolyo analiziyle yapay zeka entegrasyonlarına sahip yenilikçi medya ve eşleştirme platformu.",
    tags: ["React", "AI", "Frontend", "Responsive", "Kullanıcı Deneyimi"],
    liveLink: "#"
  }
};

/* ─────────────── GÖRSEL AÇIKLAMA + TİP PARSE ─────────────── 
   Dosya adı formatı:
   - "01T_Güncel Akış.png"  → Telefon boyutu (T)
   - "01W_Güncel Akış.png"  → Web/site boyutu (W)
   - "01_Güncel Akış.png"   → Varsayılan (web)
   
   Sıra numarasının sonundaki T veya W harfi boyutu belirler.
*/
function parseImageInfo(filename) {
  const nameWithoutExt = filename.replace(/\.(jpg|jpeg|png|gif|webp)$/i, '');
  const parts = nameWithoutExt.split('_');
  
  let type = 'web'; // varsayılan
  let label = nameWithoutExt;
  
  if (parts.length >= 2) {
    const prefix = parts[0]; // "01T" veya "01W" veya "01"
    label = parts.slice(1).join(' ');
    
    if (prefix.endsWith('T') || prefix.endsWith('t')) {
      type = 'phone';
    } else if (prefix.endsWith('W') || prefix.endsWith('w')) {
      type = 'web';
    }
  }
  
  return { label, type };
}

/* ─────────────── SAYFA BİLEŞENİ ─────────────── */
export default async function ProjectDetail({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  
  const project = projectDatabase[slug];
  
  // Klasördeki dinamik UI ekranlarını oku
  let uiImages = [];
  const uiDirPath = path.join(process.cwd(), `public/projects/${slug}/ui`);
  try {
    if (fs.existsSync(uiDirPath)) {
      const files = fs.readdirSync(uiDirPath);
      uiImages = files
        .filter(file => /\.(jpg|jpeg|png|gif|webp)$/i.test(file))
        .sort((a, b) => a.localeCompare(b));
    }
  } catch (err) {
    console.log("UI images could not be read", err);
  }

  // Hero mockup kontrolü
  const mockupPath = `/projects/${slug}/hero.png`;
  const mockupExists = fs.existsSync(path.join(process.cwd(), `public/projects/${slug}/hero.png`));

  // Proje adı (database'de yoksa slug'dan üret)
  const title = project?.title || slug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  const subtitle = project?.subtitle || '';
  const description = project?.description || '';
  const tags = project?.tags || [];

  return (
    <>
      <ProjectNavbar projectName={title} />
      <main className={styles.projectMain}>
        
        {/* ═══ HERO BAR ═══ */}
        <section className={styles.heroBar}>
          <div className={`container ${styles.heroBarInner}`}>
            <h1 className={styles.projectTitle}>{title}</h1>
            {subtitle && <p className={styles.projectSubtitle}>{subtitle}</p>}
          </div>
        </section>

        {/* ═══ KAPSAM (BİLGİ KARTI) ═══ */}
        <section className={`container ${styles.infoSection}`} id="kapsam">
          <div className={styles.infoGrid}>
            {/* Sol — Mockup */}
            <div className={styles.mockupBox}>
              {mockupExists ? (
                <img src={mockupPath} alt={`${title} Mockup`} className={styles.mockupImg} />
              ) : (
                <div className={styles.mockupPlaceholder}>
                  <span>hero.png</span>
                  <small>public/projects/{slug}/hero.png</small>
                </div>
              )}
            </div>

            {/* Sağ — Açıklama & Etiketler */}
            <div className={styles.infoContent}>
              <p className={styles.descriptionText}>{description}</p>
              <div className={styles.tagRow}>
                {tags.map((tag, i) => (
                  <span key={i} className={styles.tagChip}>{tag}</span>
                ))}
              </div>
              {project?.liveLink && (
                <Link href={project.liveLink} className={styles.liveButton}>
                  Canlı Proje →
                </Link>
              )}
            </div>
          </div>
        </section>

        {/* ═══ ARAYÜZ GÖRSELLERİ ═══ */}
        <section className={`container ${styles.screensSection}`} id="gorseller">
          <div className={styles.screensSectionHeader}>
            <div className={styles.neonDot}></div>
            <h2>Arayüz Ekranları</h2>
          </div>

          {uiImages.length === 0 ? (
            <div className={styles.emptyState}>
              <p>Henüz arayüz görseli eklenmedi.</p>
              <p>
                <code>public/projects/{slug}/ui/</code> klasörüne ekran görüntülerini ekleyin.
              </p>
              <p style={{ color: '#666', marginTop: '1rem', fontSize: '0.9rem' }}>
                İpucu: Dosya adlarını <code>01_Güncel Akış.png</code> formatında verin — 
                alt çizgiden sonraki kısım otomatik açıklama kutucuğunda görünecektir.
              </p>
            </div>
          ) : (
            <div className={styles.screensStack}>
              {uiImages.map((img, i) => {
                const { label, type } = parseImageInfo(img);
                const cardClass = type === 'phone' ? styles.screenCardPhone : styles.screenCardWeb;
                return (
                  <div key={i} className={`${styles.screenCard} ${cardClass}`}>
                    {/* Açıklama Kutucuğu */}
                    <div className={styles.screenLabel}>
                      <div className={styles.labelDot}></div>
                      <span>{label}</span>
                      <span className={styles.typeTag}>{type === 'phone' ? 'Mobil' : 'Web'}</span>
                    </div>
                    {/* Görsel */}
                    <img 
                      src={`/projects/${slug}/ui/${img}`} 
                      alt={label} 
                      className={styles.screenImg}
                      loading="lazy" 
                    />
                  </div>
                );
              })}
            </div>
          )}
        </section>

      </main>
      <Footer />
    </>
  );
}
