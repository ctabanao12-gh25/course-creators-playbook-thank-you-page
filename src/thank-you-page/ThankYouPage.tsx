import { useEffect, useLayoutEffect } from 'react';
import './campaign.css';
import { startPage } from './behavior';
import { Navigation } from './sections/Navigation';
import { Hero } from './sections/Hero';
import { WhatYoullHave } from './sections/WhatYoullHave';
import { Proof } from './sections/Proof';
import { Closing } from './sections/Closing';
import { Footer } from './sections/Footer';

const useStart = typeof window === 'undefined' ? useEffect : useLayoutEffect;

// Finished design. The words are approved copy and the look lives in campaign.css.
export default function ThankYouPage() {
  useStart(() => startPage(), []);
  return (
    <div className="cc-thanks">
      <a className="skip" href="#main">Skip to content</a>
      <Navigation />
      <main id="main">
        <Hero />
        <WhatYoullHave />
        <Proof />
        <Closing />
      </main>
      <Footer />
      <p className="toast" role="status" data-toast="" />
    </div>
  );
}
