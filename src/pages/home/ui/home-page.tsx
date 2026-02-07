import { FC } from 'react';

import { pizza, PizzaPreview, usePizza } from '@/entities/pizza';
import { PizzaBuilder } from '@/features/pizza-builder';

const HomePage: FC = () => {
  const { size, toppings } = usePizza();

  return (
    <main>
      <section className="widget">
        <div className="widget__block widget__block--sticky widget__block--centered">
          <PizzaPreview options={{ size, toppings }} />
        </div>
        <div className="widget__block">
          <h1 className="widget__title">{pizza.title}</h1>
          <p className="widget__text">Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi perferendis ex, at cumque eos tenetur odit adipisci nesciunt voluptatem doloribus eaque, quibusdam rerum facere molestiae ea magnam veniam. Sapiente nostrum ex amet officia ullam provident quae iusto expedita eaque non!</p>
          <PizzaBuilder product={pizza} />
        </div>
      </section>
    </main>
  );
};

export default HomePage;