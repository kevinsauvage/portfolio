'use client';

import { useEffect, useRef, useState } from 'react';
import Script from 'next/script';

type Properties = {
  children: React.ReactNode;
  reCaptchaKey: string;
};

/**
 * Injects Google's reCAPTCHA v3 script once the wrapped form nears the viewport;
 * `getRecaptchaToken` reads `window.grecaptcha` directly, so no provider is needed.
 */
const GoogleReCaptchaProviderWrapper = ({ children, reCaptchaKey }: Properties) => {
  const [shouldLoad, setShouldLoad] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = wrapperRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px', threshold: 0 }
    );
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrapperRef}>
      {children}
      {shouldLoad ? (
        <Script
          id='google-recaptcha-v3'
          src={`https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(reCaptchaKey)}`}
        />
      ) : null}
    </div>
  );
};

export default GoogleReCaptchaProviderWrapper;
