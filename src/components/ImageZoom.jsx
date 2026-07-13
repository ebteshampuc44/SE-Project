import React, { useRef, useState } from 'react';

/**
 * ImageZoom
 * Hover over the image (desktop) to see a magnified portion follow the cursor,
 * rendered in a floating panel beside the image — the classic e-commerce
 * product-zoom pattern.
 */
const ImageZoom = ({ src, alt, zoom = 2.2 }) => {
  const containerRef = useRef(null);
  const [showZoom, setShowZoom] = useState(false);
  const [lensPos, setLensPos] = useState({ x: 0, y: 0 });
  const [bgPos, setBgPos] = useState({ x: 0, y: 0 });

  const LENS_SIZE = 140;

  const handleMouseMove = (e) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Keep the lens fully inside the image
    const lensX = Math.min(Math.max(x - LENS_SIZE / 2, 0), rect.width - LENS_SIZE);
    const lensY = Math.min(Math.max(y - LENS_SIZE / 2, 0), rect.height - LENS_SIZE);
    setLensPos({ x: lensX, y: lensY });

    const bgX = (lensX / rect.width) * 100;
    const bgY = (lensY / rect.height) * 100;
    setBgPos({ x: bgX, y: bgY });
  };

  return (
    <div className="relative">
      <div
        ref={containerRef}
        className="relative w-full aspect-square overflow-hidden bg-white rounded-lg border border-neutral-200 cursor-crosshair"
        onMouseEnter={() => setShowZoom(true)}
        onMouseLeave={() => setShowZoom(false)}
        onMouseMove={handleMouseMove}
      >
        <img src={src} alt={alt} className="absolute inset-0 w-full h-full object-contain p-6" />

        {/* Lens overlay - shows which part is being magnified */}
        {showZoom && (
          <div
            className="hidden md:block absolute border-2 border-yellow-400 bg-yellow-400/20 pointer-events-none"
            style={{
              width: LENS_SIZE,
              height: LENS_SIZE,
              left: lensPos.x,
              top: lensPos.y,
            }}
          />
        )}
      </div>

      {/* Magnified result panel - desktop only, sits beside the image */}
      {showZoom && (
        <div
          className="hidden md:block absolute top-0 left-[calc(100%+16px)] w-full aspect-square bg-white rounded-lg border border-neutral-200 shadow-xl z-30 overflow-hidden"
          style={{
            backgroundImage: `url(${src})`,
            backgroundRepeat: 'no-repeat',
            backgroundSize: `${zoom * 100}%`,
            backgroundPosition: `${bgPos.x}% ${bgPos.y}%`,
          }}
        />
      )}
    </div>
  );
};

export default ImageZoom;