import React, { useState, useEffect } from 'react';

const SLIDES = [
  'https://m.media-amazon.com/images/I/61lwJy4B8PL._SX3000_.jpg',
  'https://m.media-amazon.com/images/I/71Ie3JXGfVL._SX3000_.jpg',
  'https://m.media-amazon.com/images/I/61TD5JLGhIL._SX3000_.jpg',
];

const Hero = () => {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % SLIDES.length), 4000);
    return () => clearInterval(t);
  }, []);

  const prev = () => setIdx(i => (i - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setIdx(i => (i + 1) % SLIDES.length);

  return (
    <div className="hero-wrap">
      <div className="hero-track" style={{ transform: `translateX(-${idx * 100}%)` }}>
        {SLIDES.map((src, i) => (
          <img key={i} src={src} alt="" className="hero-img" />
        ))}
      </div>
      <button className="hero-btn prev" onClick={prev}>&#8249;</button>
      <button className="hero-btn next" onClick={next}>&#8250;</button>
      <div className="hero-fade" />
    </div>
  );
};

export default Hero;
