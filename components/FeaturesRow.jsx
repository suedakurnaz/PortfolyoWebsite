import styles from './FeaturesRow.module.css';

export default function FeaturesRow() {
  return (
    <section className={styles.featuresSection}>
      <div className={`container ${styles.featuresContainer}`}>
        <div className={styles.titleArea}>
          <h2>Mühendislik Temelli<br />Tasarım.</h2>
          <p>Kapsamlı analiz ve sistemli planlamayı estetikle buluşturup; teknik altyapısı güçlü, görsel olarak yenilikçi dijital ürünler geliştiriyorum. Figma'dan koda uzanan her pikselin özenle hesaplandığı bir üretim süreci.</p>
          <a href="#iletisim" className={`${styles.outlineBtn} neon-border neon-text`}>Daha Fazla Bilgi</a>
        </div>
        
        <div className={styles.boxesArea}>
          <div className={styles.featureBox}>
            <div className={styles.boxHeader}>Proje Yönetimi</div>
            <p>Süreci en baştan ele alıp hedef ve kitleyi belirleyerek doğru yol haritası çıkartıyorum.</p>
          </div>
          <div className={styles.featureBox}>
            <div className={styles.boxHeader}>Kullanıcı Deneyimi</div>
            <p>Karmaşık sistemleri, sezgisel ve kolay erişilebilir ekran akışlarına çeviriyorum.</p>
          </div>
          <div className={styles.featureBox}>
            <div className={styles.boxHeader}>Görsel Tasarım</div>
            <p>Markanın dijital hikayesini siber/neon vurgularla çarpıcı arayüzlere döküyorum.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
