import { DetailedHTMLProps, type FC, HTMLAttributes } from 'react';

import { Options } from '../model/schema';

interface Props extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  options: Options
}

const PizzaPreview: FC<Props> = ( { options, ...others } ) => {

  return (
    <div role="img" aria-label={`${options.size} pizza with ${options.toppings.join( ', ' )}`} className={`pizza pizza--${options.size}`} {...others}>
      {options.toppings.map( topping => (
        <img key={topping} src={`pizza/${topping}-topping.svg`} alt="" className="pizza__topping" />
      ) )}
      <img src="pizza/pizza-body.svg" alt="" className="pizza__image" />
    </div>
  );
};

export default PizzaPreview;