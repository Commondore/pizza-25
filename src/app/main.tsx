import './reset.css';
import './index.css';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { PizzaProvider } from '@/entities/pizza';
import { HomePage } from '@/pages/home';

createRoot( document.getElementById( 'root' )! ).render(
  <StrictMode>
    <PizzaProvider>
      <HomePage />
    </PizzaProvider>
  </StrictMode>
);
