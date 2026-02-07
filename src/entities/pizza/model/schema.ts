export interface Pizza {
  id: string,
  title: string,
  description?: string,
  options: {
    size: Array<{ id: string, title: string, description?: string, price: number }>,
    toppings: Array<{ id: string, title: string, description?: string, price: number}>,
  }
}

export type Size = 'small' | 'medium' | 'large'

export type Toppings = 'sausages' | 'tomatoes' | 'mushrooms' | 'olives' | 'pepperonis'

export interface Options {
  size: Size,
  toppings: Array<Toppings>
}

export interface Context extends Options {
  toggleSize: ( id: Size ) => void,
  toggleToppings: ( id: Toppings ) => void,
}