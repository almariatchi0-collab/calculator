import { clear, createStore, del, set, setMany, values } from 'idb-keyval';
import type { Product } from '../types';
import { DEFAULT_PRODUCTS } from '../config';

const SEED_KEY = 'hz34_seeded_v1';

type Store = ReturnType<typeof createStore>;
let store: Store | null = null;

function getStore(): Store | null {
  if (store) return store;
  if (typeof indexedDB === 'undefined') return null;
  try {
    store = createStore('habib-zouali-34', 'products');
  } catch {
    store = null;
  }
  return store;
}

const entries = (list: Product[]) => list.map((p) => [p.id, p] as [string, Product]);

export const sortProducts = (list: Product[]) => [...list].sort((a, b) => b.createdAt - a.createdAt);

export function isValidProduct(p: unknown): p is Product {
  if (!p || typeof p !== 'object') return false;
  const o = p as Record<string, unknown>;
  return (
    typeof o.id === 'string' &&
    typeof o.name === 'string' &&
    typeof o.image === 'string' &&
    typeof o.category === 'string' &&
    typeof o.createdAt === 'number'
  );
}

export async function loadProducts(): Promise<Product[]> {
  const s = getStore();
  if (!s) return sortProducts(DEFAULT_PRODUCTS);
  try {
    let seeded = false;
    try {
      seeded = localStorage.getItem(SEED_KEY) === '1';
    } catch {
      /* ignore */
    }
    if (!seeded) {
      await setMany(entries(DEFAULT_PRODUCTS), s);
      try {
        localStorage.setItem(SEED_KEY, '1');
      } catch {
        /* ignore */
      }
    }
    const list = await values<Product>(s);
    return sortProducts(list.filter(isValidProduct));
  } catch (err) {
    console.warn('IndexedDB unavailable — showing sample products only.', err);
    return sortProducts(DEFAULT_PRODUCTS);
  }
}

export async function saveProduct(p: Product) {
  const s = getStore();
  if (s) await set(p.id, p, s);
}

export async function saveProducts(list: Product[]) {
  const s = getStore();
  if (s && list.length) await setMany(entries(list), s);
}

export async function removeProduct(id: string) {
  const s = getStore();
  if (s) await del(id, s);
}

export async function removeAll() {
  const s = getStore();
  if (s) await clear(s);
}

export async function replaceAll(list: Product[]) {
  const s = getStore();
  if (!s) return;
  await clear(s);
  if (list.length) await setMany(entries(list), s);
}

export async function storageEstimate(): Promise<{ usage: number; quota: number } | null> {
  try {
    if (navigator.storage?.estimate) {
      const { usage = 0, quota = 0 } = await navigator.storage.estimate();
      return { usage, quota };
    }
  } catch {
    /* ignore */
  }
  return null;
}
