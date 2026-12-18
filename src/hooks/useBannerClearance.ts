import { type RefObject, useEffect } from 'react';

const PROPERTY = '--cookie-banner-clearance';

export const useBannerClearance = (ref: RefObject<HTMLElement | null>, active: boolean): void => {
  useEffect(() => {
    const element = ref.current;
    if (!active || !element) return;
    const root = document.documentElement;
    const update = () => {
      const offset = Number.parseFloat(getComputedStyle(element).bottom) || 0;
      root.style.setProperty(PROPERTY, `${element.offsetHeight + offset}px`);
    };
    const observer = new ResizeObserver(update);
    observer.observe(element);
    update();
    return () => {
      observer.disconnect();
      root.style.removeProperty(PROPERTY);
    };
  }, [ref, active]);
};
