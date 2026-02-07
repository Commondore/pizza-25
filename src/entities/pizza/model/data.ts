import { type Pizza } from './schema';

export const pizza: Pizza = {
  id: 'pizza-margherita',
  title: 'Pizza Margherita',
  description: '',
  options: {
    size: [
      { id: 'small', title: 'S', price: 200 },
      { id: 'medium', title: 'M', price: 250 },
      { id: 'large', title: 'L', price: 300 }
    ],
    toppings: [
      { id: 'sausage', title: 'Sausage', price: 70 },
      { id: 'tomato', title: 'Tomato', price: 50 },
      { id: 'mushroom', title: 'Mushroom', price: 60 },
      { id: 'pepperoni', title: 'Pepperoni', price: 40 },
      { id: 'olive', title: 'Olive', price: 30 }
    ]
  }
};