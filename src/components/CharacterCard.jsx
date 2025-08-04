
import React, { useState } from 'react';
import styles from './card.module.css';

export default function CharacterCard({ character }) {
  const [currentSlide, setCurrentSlide] = useState(0);

 
  const slides = [
    { content: character.location.name, label: "Localização" },
    { content: character.species, label: "Espécie" },
    { content: character.status, label: "Status" },
    { content: character.gender, label: "Gênero" },
    { content: character.origin.name, label: "Origem" }
  ].filter(slide => slide.content); 

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className={`${styles.card} ${styles[character.status.toLowerCase()]}`}>
      <div className={styles.cardContent}>
        <h2>{character.name}</h2>
        <img 
          src={character.image} 
          alt={character.name} 
          className={styles.characterImage}
        />
        
       
        <div className={styles.carousel}>
          <button 
            onClick={prevSlide} 
            className={styles.navButton}
            aria-label="Slide anterior"
          >
            &lt;
          </button>
          
          <div className={styles.slide}>
            <p className={styles.slideLabel}>{slides[currentSlide].label}</p>
            <p className={styles.slideContent}>{slides[currentSlide].content}</p>
          </div>
          
          <button 
            onClick={nextSlide} 
            className={styles.navButton}
            aria-label="Próximo slide"
          >
            &gt;
          </button>
        </div>

       
        <div className={styles.dots}>
          {slides.map((_, index) => (
            <button
              key={index}
              className={`${styles.dot} ${index === currentSlide ? styles.activeDot : ''}`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Ir para slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}