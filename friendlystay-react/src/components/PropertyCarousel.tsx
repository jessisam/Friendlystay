import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const PropertyCarousel = ({ images, name }: { images: string[], name: string }) => {
    const [index, setIndex] = useState(0);
    const [touchStart, setTouchStart] = useState<number | null>(null);

    const next = () => setIndex((index + 1) % images.length);
    const prev = () => setIndex((index - 1 + images.length) % images.length);

    const handleTouchStart = (e: React.TouchEvent) => {
        setTouchStart(e.touches[0].clientX);
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
        if (touchStart === null) return;
        const touchEnd = e.changedTouches[0].clientX;
        const diff = touchStart - touchEnd;
        if (diff > 50) next();
        else if (diff < -50) prev();
        setTouchStart(null);
    };

    return (
        <div className="property-carousel" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
            <div className="carousel-track" style={{ transform: `translateX(-${index * 100}%)`, display: 'flex', transition: 'transform 0.5s ease' }}>
                {images.map((img, i) => (
                    <img key={i} src={img} alt={`${name} - Image ${i + 1}`} style={{ width: '100%', flexShrink: 0, objectFit: 'cover' }} />
                ))}
            </div>
            <button className="carousel-btn prev" onClick={prev} aria-label="Previous image"><ChevronLeft /></button>
            <button className="carousel-btn next" onClick={next} aria-label="Next image"><ChevronRight /></button>
            <div className="carousel-dots">
                {images.map((_, i) => (
                    <span key={i} className={`dot ${i === index ? 'active' : ''}`} onClick={() => setIndex(i)}></span>
                ))}
            </div>
        </div>
    );
};

export default PropertyCarousel;