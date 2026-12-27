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
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  const active = triggerOnView ? inView : true;

  useEffect(() => {
    if (!active) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplayed(text);
      setDone(true);
      onCompleteRef.current?.();
      return;
    }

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
          onCompleteRef.current?.();
        }
      }, speed);
    }, delay);

    return () => {
      clearTimeout(startTimeout);
      if (intervalId) clearInterval(intervalId);
    };
  }, [active, text, speed, delay]);

  return (
    <span ref={ref} className={`inline font-mono break-words ${className}`}>
      <span>{displayed}</span>
      {showCursor && (
        <span
          aria-hidden="true"
          className={`inline-block w-[0.55em] h-[1.1em] ml-1 align-[-0.14em] ${
            done ? 'animate-cursor' : ''
          } ${cursorClassName}`}
        />
      )}
    </span>
  );
}
