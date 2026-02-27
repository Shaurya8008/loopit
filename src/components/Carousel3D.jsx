import React from 'react';

/**
 * Carousel3D — Recreation of Framer 3D Gallery.
 * CSS perspective + rotateY animation. Items orbit in 3D space.
 * Pauses on hover. Pass images or React children.
 */
const Carousel3D = ({
    images = [],
    itemWidth = 200,
    itemHeight = 130,
    rotateSpeed = 22,
    translateZ = 320,
    borderRadius = 16,
    pauseOnHover = true,
    className = '',
}) => {
    const items = images.filter(Boolean);
    const total = Math.max(items.length, 3);
    const spreadAngle = 360 / total;

    return (
        <div
            className={`relative ${className}`}
            style={{ perspective: '1000px', height: itemHeight + 60, overflow: 'hidden' }}
        >
            <style>{`
        @keyframes carousel-rotate {
          from { transform: translate(-50%, -50%) rotateY(0deg); }
          to   { transform: translate(-50%, -50%) rotateY(360deg); }
        }
        .carousel-3d {
          position: absolute;
          top: 50%; left: 50%;
          transform-style: preserve-3d;
          animation: carousel-rotate ${rotateSpeed}s infinite linear;
        }
        .carousel-3d:hover {
          animation-play-state: ${pauseOnHover ? 'paused' : 'running'};
        }
        .carousel-3d figure {
          position: absolute; margin: 0;
          top: 50%; left: 50%;
          transform-origin: center center;
          overflow: hidden;
          transition: transform 0.5s ease, box-shadow 0.5s ease;
          backface-visibility: visible;
        }
        .carousel-3d figure:hover {
          box-shadow: 0 8px 32px rgba(0,0,0,0.3);
        }
        .carousel-3d figure img {
          width: 100%; height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }
        .carousel-3d figure:hover img {
          transform: scale(1.1);
        }
      `}</style>

            <div className="carousel-3d">
                {items.map((src, i) => {
                    const angle = i * spreadAngle;
                    return (
                        <figure
                            key={i}
                            style={{
                                width: itemWidth,
                                height: itemHeight,
                                transform: `translate(-50%, -50%) rotateY(${angle}deg) translateZ(${translateZ}px)`,
                                borderRadius,
                            }}
                        >
                            <img src={src} alt={`product-${i}`} style={{ borderRadius }} />
                        </figure>
                    );
                })}
            </div>
        </div>
    );
};

export default Carousel3D;
