import { Options, Pizza } from '../model/schema';

export const calculatePrice = ( product: Pizza, options: Options ) => {
  const sizePrice = product.options.size.find( item => item.id === options.size )?.price || 0;

  const toppingsPrice = options.toppings.reduce( ( acc, optionTopping ) => {
    const existsProduct = product.options.toppings.find( productTopping => productTopping.id === optionTopping );
    if ( !existsProduct ) return acc;
    return acc = acc + existsProduct.price;
  }, 0 );

  return sizePrice + toppingsPrice;
};