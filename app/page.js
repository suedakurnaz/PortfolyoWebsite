import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import LogoCarousel from '@/components/LogoCarousel';
import FeaturesRow from '@/components/FeaturesRow';
import ProjectCard from '@/components/ProjectCard';
import SocialMedia from '@/components/SocialMedia';
import Gallery from '@/components/Gallery';
import styles from './page.module.css';

const projectsData = [
  {
    title: "SparkZone",
    description: "Kapsamlı bir spor odaklı veri platformu. Kullanıcıların aktivitelerini, antrenmanlarını ve metriklerini takip edebileceği dinamik web uygulaması arayüzü tasarımı.",
    tags: ["UI/UX", "Figma", "SaaS"],
    link: "/projects/sparkzone",
    image: "/projects/sparkzone-cover.png"
  },
  {
    title: "HaberVer",
    description: "Sektörel haber akışı sağlayan, CV ve portfolyo analiziyle yapay zeka entegrasyonlarına sahip yenilikçi medya ve eşleştirme platformu.",
    tags: ["React", "AI", "Frontend"],
    link: "/projects/haberver",
    image: "/projects/haberver-cover.png"
  },
  {
    title: "Kişisel Odak Paneli",
    description: "Günlük akışınızı hızlandıran ve verimliliği artıran, yüksek derecede kişiselleştirilebilir, minimalist görev yönetim panosu tasarımı.",
    tags: ["Figma", "Product Design"],
    link: "/projects/kisisel-odak-paneli",
    image: "/projects/kisisel-odak-cover.png"
  },
  {
    title: "Wix42",
    description: "Sıfırdan tasarlanan modern ve kurumsal web varlığı çözümleri markası için yaratıcı dijital içerikler ve pazarlama arayüzleri.",
    tags: ["Web Design", "Corporate"],
    link: "/projects/wix42",
    image: "/projects/wix42-cover.png"
  },
  {
    title: "ANADOLU AI",
    description: "Tasarım süreçlerini hızlandırmak için geliştirilen, yöresel motifler üretebilen bir yapay zeka modelinin kullanıcı dostu arayüzü.",
    tags: ["Python", "Machine Learning"],
    link: "/projects/anadolu-ai",
    image: "/projects/anadolu-ai-cover.png"
  }
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main style={{ scrollSnapType: 'y mandatory', overflowY: 'auto', height: '100vh' }}>
        {/* 1. HERO */}
        <div id="hero">
          <Hero />
        </div>
        
        {/* Logo Şeridi (hero ile hakkımda arası) */}
        <LogoCarousel />
        
        {/* 2. HAKKIMDA */}
        <div id="hakkimda">
          <FeaturesRow />
        </div>
        
        {/* 3. PROJELER */}
        <section className={styles.projectsSection} id="projeler">
          <div className="container">
            <div className={styles.sectionHeader}>
              <h2 className={styles.projectTitle}>Projeler</h2>
            </div>
            
            <div className={styles.projectsVerticalList}>
              {projectsData.map((proj, idx) => (
                <ProjectCard key={idx} project={proj} />
              ))}
            </div>
          </div>
        </section>
        
        {/* 4. SOSYAL MEDYA İÇERİKLERİ */}
        <SocialMedia />
        
        {/* 5. AI GALERİSİ */}
        <Gallery />
        
        {/* 6. İLETİŞİM (Footer) */}
        <Footer />
      </main>
    </>
  );
}
