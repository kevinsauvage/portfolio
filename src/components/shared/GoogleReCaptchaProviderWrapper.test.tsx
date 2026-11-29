import GoogleReCaptchaProviderWrapper from './GoogleReCaptchaProviderWrapper';

import { act, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

const { SCRIPT_TEST_ID } = vi.hoisted(() => ({ SCRIPT_TEST_ID: 'recaptcha-script' }));

vi.mock('next/script', async () => {
  const { createElement } = await import('react');
  return {
    default: ({ src }: { src: string }) =>
      createElement('script', { 'data-testid': SCRIPT_TEST_ID, 'data-src': src }),
  };
});

type ObserverStub = {
  /** Simulates the entry that appears when the observed element scrolls into view. */
  fireIntersection: () => void;
};

const stubIntersectionObserver = (): ObserverStub => {
  let callback: IntersectionObserverCallback | undefined;
  let observed: Element | undefined;
  class IntersectionObserverStub {
    constructor(cb: IntersectionObserverCallback) {
      callback = cb;
    }
    observe = (target: Element) => {
      observed = target;
    };
    unobserve = vi.fn();
    disconnect = vi.fn();
    takeRecords = vi.fn(() => []);
    root = null;
    rootMargin = '';
    thresholds = [];
  }
  vi.stubGlobal('IntersectionObserver', IntersectionObserverStub);

  return {
    fireIntersection: () => {
      callback?.(
        [{ isIntersecting: true, target: observed } as unknown as IntersectionObserverEntry],
        { disconnect: vi.fn() } as unknown as IntersectionObserver
      );
    },
  };
};

const renderWrapper = () =>
  render(
    <GoogleReCaptchaProviderWrapper reCaptchaKey='test-key'>
      <input aria-label='name' />
    </GoogleReCaptchaProviderWrapper>
  );

describe('GoogleReCaptchaProviderWrapper', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('renders children without the reCAPTCHA script before intersecting', () => {
    stubIntersectionObserver();

    renderWrapper();

    expect(screen.getByLabelText('name')).toBeInTheDocument();
    expect(screen.queryByTestId(SCRIPT_TEST_ID)).not.toBeInTheDocument();
  });

  it('injects the script once it intersects, without remounting the children', () => {
    const observer = stubIntersectionObserver();
    renderWrapper();
    const input = screen.getByLabelText('name');

    act(() => observer.fireIntersection());

    expect(screen.getByTestId(SCRIPT_TEST_ID)).toHaveAttribute(
      'data-src',
      'https://www.google.com/recaptcha/api.js?render=test-key'
    );
    expect(screen.getByLabelText('name')).toBe(input);
  });
});
