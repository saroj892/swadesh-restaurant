import React, { useState, useEffect } from 'react';
import Slider from 'react-slick';
import styles from './Gallery.module.css';

import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const slideshowImages = [
  '/Images/Restaurant.png',
  '/Images/Dining.png',
  '/Images/kitchen.png',
  '/Images/Garden.png',
];

const galleryItems = [
  {
    id: 1,
    title: 'Fine Dining Area',
    description: 'Enjoy an elegant dining experience with ambient lighting and plush seating, perfect for special occasions.',
    image: ['/Images/Dining.png'],
  },
  {
    id: 2,
    title: 'Restaurant Hall',
    description: 'A spacious and inviting hall designed for comfort, group gatherings, and memorable dining experiences.',
    image: ['/Images/Restaurant.png'],
  },
  {
    id: 3,
    title: 'Kitchen',
    description: 'A modern, hygienic open kitchen where our culinary team crafts dishes with care and precision.',
    image: ['/Images/kitchen.png'],
  },
  {
    id: 4,
    title: 'Garden Area',
    description: 'Lush greenery surrounds this outdoor space, ideal for relaxed dining in a natural environment.',
    image: ['/Images/Garden.png'],
  },
  {
    id: 5,
    title: 'Outdoor Space',
    description: 'A cozy, tastefully decorated patio area where you can unwind with food, drinks, and fresh air.',
    image: ['/Images/Outdoor.png'],
  },
  {
    id: 6,
    title: 'Food Items',
    description: 'Tasty bites and sweet treats—pizza, burgers, sushi, and desserts all in one place!',
    image: [
      '/Images/Pancake.jpg',
      '/Images/Sandwich.jpg',
      '/Images/Salad.jpeg',
      '/Images/Burgers.webp',
      '/Images/Sushi.avif',
    ],
  },
];

const Gallery = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [modalImages, setModalImages] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);

  const goPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + slideshowImages.length) % slideshowImages.length);
  };

  const goNext = () => {
    setCurrentIndex((prev) => (prev + 1) % slideshowImages.length);
  };

  // Auto slide effect for slideshow
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slideshowImages.length);
    }, 3000); // Change slide every 3 seconds

    return () => clearInterval(interval); // Clean up on unmount
  }, []);

  const openModal = (images) => {
    setModalImages(images);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setModalImages([]);
  };

  const gallerySettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: true,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 600, settings: { slidesToShow: 1 } },
    ],
  };

  const modalSliderSettings = {
    dots: true,
    infinite: true,
    speed: 300,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
  };

  return (
    <div className={styles.galleryWrapper}>
      {/* Slideshow */}
      <div className={styles.slideshow}>
        <img src={slideshowImages[currentIndex]} alt="Slideshow" className={styles.slideImage} />
        <div className={styles.arrows}>
          <span onClick={goPrev}>&#8249;</span>
          <span onClick={goNext}>&#8250;</span>
        </div>
      </div>

      {/* Gallery Slider */}
      <div className={styles.gallerySlider}>
        <Slider {...gallerySettings}>
          {galleryItems.map((item) => (
            <div key={item.id} className={styles.galleryCard}>
              <img
                src={item.image[0]}
                alt={item.title}
                onClick={() => openModal(item.image)}
                className={styles.galleryImage}
              />
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </div>
          ))}
        </Slider>
      </div>

      {/* Modal with slider for images */}
      {modalOpen && (
        <div className={styles.modalOverlay} onClick={closeModal}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <Slider {...modalSliderSettings}>
              {modalImages.map((img, index) => (
                <div key={index}>
                  <img src={img} alt={`Gallery ${index}`} className={styles.fullImage} />
                </div>
              ))}
            </Slider>
            <button className={styles.closeButton} onClick={closeModal}>×</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
