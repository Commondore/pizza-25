import { useContext } from 'react';

import { PizzaContext } from './pizza-context';

export const usePizza = () => {
  const context = useContext( PizzaContext );
  if ( !context ) throw new Error( 'usePizza must be used inside PizzaProvider' );
  return context;
};