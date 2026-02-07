import { type ChangeEvent, DetailedHTMLProps, type FC, type FormEvent, FormHTMLAttributes } from 'react';

import { calculatePrice, Pizza, usePizza } from '@/entities/pizza';

interface Props extends DetailedHTMLProps<FormHTMLAttributes<HTMLFormElement>, HTMLFormElement> {
  product: Pizza
}

const PizzaBuilder: FC<Props> = ( { product, ...others } ) => {
  const { size, toppings, toggleSize, toggleToppings } = usePizza();

  const handleFormChange = ( e: ChangeEvent<HTMLFormElement> ) => {
    if ( e.target.name === 'size' ) {
      toggleSize( e.target.value );
    }

    if ( e.target.name === 'topping' ) {
      toggleToppings( e.target.value );
    }
  };

  const handleFormSubmit = ( e: FormEvent<HTMLFormElement> ) => {
    e.preventDefault();
    e.stopPropagation();
    console.log( {
      id: product.id,
      options: { size, toppings },
      price: calculatePrice( product, { size, toppings } ),
      createdAt: Date.now()
    } );
  };

  return (
    <form onSubmit={handleFormSubmit} onChange={handleFormChange} className="form" {...others}>

      <fieldset className="fieldset">
        <legend className="sr-only">Toppings</legend>
        {product.options.toppings.map( item => (
          <div key={item.id} className="box">
            <div className="field">
              <img src={`pizza/${item.id}-button.svg`} alt={item.title} className="field__image" aria-hidden="true" />
              <input id={item.id} type="checkbox" name="topping" value={item.id} className="sr-only" />
              <label htmlFor={item.id} className="field__label field__label--with-image">
                <span className="field__checkbox"></span>
                <span>{item.title}</span>
              </label>
            </div>
            <p className="box__text">Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi perferendis ex, at cumque eos tenetur odit adipisci nesciunt voluptatem doloribus eaque, quibusdam rerum facere molestiae ea magnam veniam. Sapiente nostrum ex amet officia ullam provident quae iusto expedita eaque non!</p>
          </div>
        ) )}
      </fieldset>

      <fieldset className="fieldset">
        <legend className="sr-only">Size</legend>
        <div className="box">
          <div className="box__grid">
            {product.options.size.map( item => (
              <div key={item.id} className="field">
                <input id={item.id} type="radio" name="size" value={item.id} className="sr-only" defaultChecked={item.id == size} />
                <label htmlFor={item.id} className="field__label">
                  <span className="field__checkbox field__checkbox"></span>
                  <span>{item.title}</span>
                </label>
              </div>
            ) )}
          </div>
          <p className="box__text">Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi perferendis ex, at cumque eos tenetur odit adipisci nesciunt voluptatem doloribus eaque, quibusdam rerum facere molestiae ea magnam veniam. Sapiente nostrum ex amet officia ullam provident quae iusto expedita eaque non!</p>
        </div>
      </fieldset>

      <div className="box">
        <div className="field">
          <button type="submit" className="field__button">Buy now for {calculatePrice( product, { size, toppings } )} som</button>
        </div>
        <p className="box__text">Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi perferendis ex, at cumque eos tenetur odit adipisci nesciunt voluptatem doloribus eaque, quibusdam rerum facere molestiae ea magnam veniam. Sapiente nostrum ex amet officia ullam provident quae iusto expedita eaque non!</p>
      </div>
    </form>
  );
};

export default PizzaBuilder;