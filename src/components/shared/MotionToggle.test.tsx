import { layout } from '@/config/content';

import MotionToggle from './MotionToggle';

import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

const PAUSED = 'paused';
const KEY = 'motion';

afterEach(() => {
  localStorage.clear();
  document.documentElement.removeAttribute('data-motion');
});

const { pause, play } = layout.footer.motion;
const button = (name: string) => screen.getByRole('button', { name });
const motion = () => document.documentElement.getAttribute('data-motion');

describe('MotionToggle', () => {
  it('pauses and resumes the animations and remembers the choice', () => {
    render(<MotionToggle />);
    fireEvent.click(button(pause));
    expect(button(play)).toBeInTheDocument();
    expect(motion()).toBe(PAUSED);
    expect(localStorage.getItem(KEY)).toBe(PAUSED);

    fireEvent.click(button(play));
    expect(button(pause)).toBeInTheDocument();
    expect(motion()).toBe('playing');
    expect(localStorage.getItem(KEY)).toBeNull();
  });

  it('starts paused when the visitor paused earlier', () => {
    localStorage.setItem(KEY, PAUSED);
    render(<MotionToggle />);

    expect(button(play)).toBeInTheDocument();
    expect(motion()).toBe(PAUSED);
  });
});
