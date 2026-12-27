import { useRef, useState } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { TRAIL_PHOTOS } from '../data/portfolioData';
import WavyLink from './WavyLink';

const PhotoTrailBand = () => {
  const sectionRef = useRef(null);
  const lastCellRef = useRef('');
  const photoIdxRef = useRef(0);
  const idRef = useRef(0);
  const [trails, setTrails] = useState([]);

  const handlePointerMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;

    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;

    // 4 cols x 3 rows grid trigger matching reference feel
    const col = Math.floor((relX / rect.width) * 4);
    const row = Math.floor((relY / rect.height) * 3);
    const cellKey = `${col}-${row}`;

    if (cellKey === lastCellRef.current) return;
    lastCellRef.current = cellKey;

    const photo = TRAIL_PHOTOS[photoIdxRef.current % TRAIL_PHOTOS.length];
    photoIdxRef.current += 1;

    const id = ++idRef.current;
    const rotate = ((id % 5) - 2) * 3.5;

    setTrails((prev) => [
      ...prev.slice(-6),
      { id, x: relX, y: relY, rotate, src: photo.src, caption: photo.caption },
    ]);

    window.setTimeout(() => {
      setTrails((prev) => prev.filter((item) => item.id !== id));
    }, 1450);
  };

  return (
    <section
      id="gallery"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        lastCellRef.current = '';
      }}
      className="page-card grid-coconut text-[#16130F] relative min-h-[500px] sm:min-h-[580px] flex items-center justify-center px-6 sm:px-10 md:px-16 py-24 overflow-hidden select-none"
    >
      {/* Pointer-driven photo trail */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {trails.map((item) => (
          <figure
            key={item.id}
            style={{
              left: `${item.x}px`,
              top: `${item.y}px`,
              '--r': `${item.rotate}deg`,
            }}
            className="trail-photo absolute w-[148px] sm:w-[168px] aspect-[3/4] p-2 pb-7 bg-[#F4F3EF] rounded-[10px] border border-[#16130F]/15 shadow-[0_18px_38px_rgba(14,12,10,0.24)]"
          >
            <img
              src={item.src}
              alt={item.caption}
              className="w-full h-full object-cover rounded-[6px]"
            />
            <figcaption className="font-code text-[9.5px] uppercase tracking-wider text-[#5D584E] mt-1.5 text-center truncate">
              {item.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Centered Editorial Copy */}
      <div className="relative z-10 text-center max-w-3xl mx-auto">
        <p className="font-code text-[11px] uppercase tracking-[0.2em] text-[#5D584E] mb-4">
          Move cursor across the board
        </p>

        <h2 className="font-display text-[clamp(3.2rem,8vw,6.8rem)] leading-[0.88] text-[#16130F] mb-6">
          THE PERSON BEHIND <span className="text-[#144536]">THE WORK</span>
        </h2>

        <p className="text-base sm:text-lg text-[#5D584E] max-w-xl mx-auto leading-relaxed mb-9">
          Curiosity about code, interfaces, and building under pressure at hackathons is where the work comes from. The longer story lives on the about page.
        </p>

        <WavyLink
          to="/about"
          waveColor="#144536"
          className="font-display text-2xl sm:text-3xl tracking-[0.04em] text-[#16130F] hover:text-[#144536] transition-colors"
        >
          GET TO KNOW ME
          <FiArrowUpRight className="inline ml-1" size={22} />
        </WavyLink>

        {/* Mobile/touch fallback preview row */}
        <div className="mt-12 grid grid-cols-3 gap-3 max-w-md mx-auto md:hidden">
          {TRAIL_PHOTOS.slice(0, 3).map((photo) => (
            <div
              key={photo.src}
              className="bg-[#F4F3EF] p-1.5 pb-5 rounded-lg border border-[#16130F]/15 shadow-md -rotate-2 odd:rotate-2"
            >
              <img
                src={photo.src}
                alt={photo.caption}
                className="w-full aspect-square object-cover rounded"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PhotoTrailBand;
