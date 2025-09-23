// src/components/Gallery.jsx
import './Gallery.css';
import PropImage from '../assets/PropImage.png'; // Correct path to your image

// Create an array of 20 image objects, all using the same image source
const images = Array.from({ length: 20 }, (_, index) => ({
  id: index,
  src: PropImage,
  alt: `Gallery image ${index + 1}`,
}));

const Gallery = () => {
  return (
    <div className="gallery-container">
      <h1>Gallery</h1>
      <div className="masonry-grid">
        {images.map(image => (
          <div key={image.id} className="masonry-item">
            <img src={image.src} alt={image.alt} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;