import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import ThankYouPage from './thank-you-page/ThankYouPage';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThankYouPage />
  </StrictMode>,
);
