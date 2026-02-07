import { createContext } from 'react';

import { type Context } from './schema';

export const PizzaContext = createContext<Context>( {
  size: 'medium',
  toppings: [],
  toggleSize: () => {},
  toggleToppings: () => {}
} );