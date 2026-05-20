'use client';

import Link from 'next/link';
import styles from './ProjectCard.module.css';

export default function ProjectCard({ project }) {
  return (
    <Link href={project.link || "#"} className={styles.horizontalCard}>
      <div className={styles.imageZone}>
        {project.image ? (
          <>
            <img 
               src={project.image} 
               alt={project.title} 
               className={styles.thumbnailImg} 
               onError={(e) => {
                 e.target.style.display = 'none';
                 if(e.target.nextSibling) e.target.nextSibling.style.display = 'flex';
               }} 
            />
            <div className={styles.thumbnail} style={{display: 'none', height: '100%', alignItems: 'center', justifyContent: 'center', backgroundColor: '#111'}}>
               <span style={{color: '#888'}}>Görsel Yükleniyor...</span>
            </div>
          </>
        ) : (
          <div className={styles.thumbnail}>
             <span>Görsel Yükleniyor...</span>
          </div>
        )}
      </div>
      
      <div className={styles.contentZone}>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.desc}>{project.description}</p>
        
        {project.tags && (
          <div className={styles.tagsContainer}>
            {project.tags.map((tag, i) => (
              <span key={i} className={styles.modernTag}>{tag}</span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
