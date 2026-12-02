import hero from './assets/images/hero.jpg';
import store from './assets/images/store.jpg';
import catClothing from './assets/images/cat-clothing.jpg';
import catShoes from './assets/images/cat-shoes.jpg';
import pSuit from './assets/images/p-suit.jpg';
import pCoat from './assets/images/p-coat.jpg';
import pKnit from './assets/images/p-knit.jpg';
import pOxford from './assets/images/p-oxford.jpg';
import pSneakers from './assets/images/p-sneakers.jpg';
import pBoots from './assets/images/p-boots.jpg';

export const IMAGES = { hero, store, catClothing, catShoes };

/** Built-in sample product photos, referenced in stored products as "asset:<key>" */
export const PRODUCT_ASSETS: Record<string, string> = {
  'p-suit': pSuit,
  'p-coat': pCoat,
  'p-knit': pKnit,
  'p-oxford': pOxford,
  'p-sneakers': pSneakers,
  'p-boots': pBoots,
};
