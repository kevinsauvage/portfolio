// @vitest-environment happy-dom
import { useBannerClearance } from './useBannerClearance';

import { cleanup, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

const PROPERTY = '--cookie-banner-clearance';

afterEach(() => {
  cleanup();
  document.documentElement.style.removeProperty(PROPERTY);
});

const banner = (): HTMLElement => {
  const element = document.createElement('div');
  Object.defineProperty(element, 'offsetHeight', { value: 120 });
  element.style.bottom = '24px';
  document.body.append(element);
  return element;
};

describe('useBannerClearance', () => {
  it('publishes the banner height plus its bottom offset and clears it on unmount', () => {
    const { unmount } = renderHook(() => useBannerClearance({ current: banner() }, true));
    expect(document.documentElement.style.getPropertyValue(PROPERTY)).toBe('144px');
    unmount();
    expect(document.documentElement.style.getPropertyValue(PROPERTY)).toBe('');
  });

  it('does nothing while inactive', () => {
    renderHook(() => useBannerClearance({ current: banner() }, false));
    expect(document.documentElement.style.getPropertyValue(PROPERTY)).toBe('');
  });
});
