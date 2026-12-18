'use client';

import { useEffect, useState } from 'react';

import { layout } from '@/config/content';

const STORAGE_KEY = 'motion';
const PAUSED = 'paused';

const MotionToggle = () => {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    setPaused(localStorage.getItem(STORAGE_KEY) === PAUSED);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-motion', paused ? PAUSED : 'playing');
  }, [paused]);

  const toggle = () => {
    const next = !paused;
    setPaused(next);
    if (next) localStorage.setItem(STORAGE_KEY, PAUSED);
    else localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <button
      type='button'
      onClick={toggle}
      className='inline-flex min-h-11 items-center text-zinc-300 underline-offset-4 transition-colors hover:text-primary-400 hover:underline focus:outline-none focus:ring-2 focus:ring-primary-300 rounded-md'
    >
      {paused ? layout.footer.motion.play : layout.footer.motion.pause}
    </button>
  );
};

export default MotionToggle;
