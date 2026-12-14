import React, { useState, useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';

export default function TypedLine({
  text,
  speed = 28,
  delay = 0,
  className = '',
  cursorClassName = 'bg-[#191919]',
  showCursor = true,
  triggerOnView = true,
  onComplete,
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  const active = triggerOnView ? inView : true;

  useEffect(() => {
    if (!active) return;

    let idx = 0;
    let intervalId = null;

    const startTimeout = setTimeout(() => {
      setDisplayed('');
      setDone(false);
      intervalId = setInterval(() => {
        idx += 1;
        setDisplayed(text.slice(0, idx));
        if (idx >= text.length) {
          clearInterval(intervalId);
          setDone(true);
          if (onComplete) onComplete();
        }
      }, speed);
    }, delay);

    return () => {
      clearTimeout(startTimeout);
      if (intervalId) clearInterval(intervalId);
    };
  }, [active, text, speed, delay]);

  return (
    <span ref={ref} className={`inline-flex items-center font-mono ${className}`}>
      <span>{displayed}</span>
      {showCursor && (
        <span
          aria-hidden="true"
          className={`inline-block w-[0.55em] h-[1.15em] ml-1 align-middle ${
            done ? 'animate-cursor' : ''
          } ${cursorClassName}`}
        />
      )}
    </span>
  );
}
