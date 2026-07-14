import { useState, useEffect } from 'react';
import styles from './ImageSlider.module.css';

export default function ImageSlider() {
  const [slides, setSlides] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  // Fetch slider images from database
  useEffect(() => {
    const fetchSliders = async () => {
      try {
        const res = await fetch('/api/slider');
        const data = await res.json();
        if (data.sliders && data.sliders.length > 0) {
          // Map color_gradient to color for compatibility
          const mappedSliders = data.sliders.map(slider => ({
            ...slider,
            color: slider.color_gradient || 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)'
          }));
          setSlides(mappedSliders);
        }
      } catch (error) {
        console.error('Failed to fetch sliders:', error);
      }
    };

    fetchSliders();
  }, []);

  // Auto-play functionality
  useEffect(() => {
    if (!autoPlay || slides.length === 0) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [autoPlay, slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setAutoPlay(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setAutoPlay(false);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setAutoPlay(false);
  };

  return (
    <div className={styles.sliderContainer}>
      <div className={styles.slider}>
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`${styles.slide} ${
              index === currentSlide ? styles.active : ''
            }`}
            style={{ 
              background: slide.image_url 
                ? `url(${slide.image_url}) center/cover` 
                : slide.color 
            }}
          >
            <div className={styles.slideContent}>
              {!slide.image_url && (
                <>
                  <div className={styles.slideIcon}>{slide.icon}</div>
                  <h2>{slide.title}</h2>
                  <p>{slide.subtitle}</p>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Previous Button */}
      <button
        className={styles.prevBtn}
        onClick={prevSlide}
        aria-label="Previous slide"
      >
        &#10094;
      </button>

      {/* Next Button */}
      <button
        className={styles.nextBtn}
        onClick={nextSlide}
        aria-label="Next slide"
      >
        &#10095;
      </button>

      {/* Dots Navigation */}
      <div className={styles.dotsContainer}>
        {slides.map((_, index) => (
          <button
            key={index}
            className={`${styles.dot} ${
              index === currentSlide ? styles.activeDot : ''
            }`}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          ></button>
        ))}
      </div>

      {/* Auto-play Toggle */}
      <button
        className={styles.autoPlayBtn}
        onClick={() => setAutoPlay(!autoPlay)}
        title={autoPlay ? 'Pause auto-play' : 'Resume auto-play'}
      >
        {autoPlay ? '⏸' : '▶'}
      </button>
    </div>
  );
}
