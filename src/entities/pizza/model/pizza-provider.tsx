import { FC, ReactNode, useState } from 'react';

import { PizzaContext } from './pizza-context';
import { Size, Toppings } from './schema';

type Props = { children: ReactNode }

export const PizzaProvider: FC<Props> = ( { children } ) => {
  const [ size, setSize ] = useState<Size>( 'medium' );
  const [ toppings, setToppings ] = useState<Array<Toppings>>( [] );

  const toggleSize = ( id: Size ) => {
    setSize( id );
  };

  const toggleToppings = ( id: Toppings ) => {
    setToppings( prev => prev.includes( id ) ? prev.filter( ( item ) => item !== id ) :  [ ...prev, id ] );
  };

  const value = { size, toppings, toggleSize, toggleToppings };

  return (
    <PizzaContext.Provider value={value}>
      {children}
    </PizzaContext.Provider>
  );
};