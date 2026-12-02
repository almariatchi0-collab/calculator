import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { NewProduct, OwnerTab, Product, Settings } from '../types';
import { DEFAULT_PRODUCTS } from '../config';
import * as db from '../lib/db';
import { loadSettings, saveSettings } from '../lib/settings';
import { hashString, uid } from '../lib/utils';

const OWNER_KEY = 'hz34_owner_session';

interface StoreValue {
  products: Product[];
  loading: boolean;
  settings: Settings;
  /** WhatsApp number if set, otherwise the shop phone */
  whatsappNumber: string;
  isOwner: boolean;
  login: (password: string) => boolean;
  logout: () => void;
  addProducts: (items: NewProduct[]) => Promise<Product[]>;
  updateProduct: (product: Product) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  restoreDefaults: () => Promise<void>;
  deleteAll: () => Promise<void>;
  replaceProducts: (items: Product[]) => Promise<void>;
  updateSettings: (patch: Partial<Settings>) => void;
  loginOpen: boolean;
  closeLogin: () => void;
  dashboardOpen: boolean;
  dashboardTab: OwnerTab;
  setDashboardTab: (tab: OwnerTab) => void;
  openOwner: (tab?: OwnerTab) => void;
  closeDashboard: () => void;
}

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [settings, setSettings] = useState<Settings>(loadSettings);
  const [isOwner, setIsOwner] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(OWNER_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [loginOpen, setLoginOpen] = useState(false);
  const [dashboardOpen, setDashboardOpen] = useState(false);
  const [dashboardTab, setDashboardTab] = useState<OwnerTab>('add');

  useEffect(() => {
    let alive = true;
    db.loadProducts().then((list) => {
      if (!alive) return;
      setProducts(list);
      setLoading(false);
    });
    return () => {
      alive = false;
    };
  }, []);

  const login = useCallback(
    (password: string) => {
      if (hashString(password) !== settings.passwordHash) return false;
      setIsOwner(true);
      try {
        sessionStorage.setItem(OWNER_KEY, '1');
      } catch {
        /* ignore */
      }
      // Ask the browser to keep the owner's photos (avoid automatic eviction)
      navigator.storage?.persist?.().catch(() => undefined);
      setLoginOpen(false);
      setDashboardOpen(true);
      return true;
    },
    [settings.passwordHash],
  );

  const logout = useCallback(() => {
    setIsOwner(false);
    setDashboardOpen(false);
    try {
      sessionStorage.removeItem(OWNER_KEY);
    } catch {
      /* ignore */
    }
  }, []);

  const addProducts = useCallback(async (items: NewProduct[]) => {
    const now = Date.now();
    const created: Product[] = items.map((item, i) => ({
      ...item,
      id: uid(),
      createdAt: now + (items.length - i),
    }));
    await db.saveProducts(created);
    setProducts((prev) => db.sortProducts([...created, ...prev]));
    return created;
  }, []);

  const updateProduct = useCallback(async (product: Product) => {
    await db.saveProduct(product);
    setProducts((prev) => prev.map((p) => (p.id === product.id ? product : p)));
  }, []);

  const deleteProduct = useCallback(async (id: string) => {
    await db.removeProduct(id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const restoreDefaults = useCallback(async () => {
    await db.saveProducts(DEFAULT_PRODUCTS);
    setProducts((prev) =>
      db.sortProducts([...prev.filter((p) => !DEFAULT_PRODUCTS.some((d) => d.id === p.id)), ...DEFAULT_PRODUCTS]),
    );
  }, []);

  const deleteAll = useCallback(async () => {
    await db.removeAll();
    setProducts([]);
  }, []);

  const replaceProducts = useCallback(async (items: Product[]) => {
    await db.replaceAll(items);
    setProducts(db.sortProducts(items));
  }, []);

  const updateSettings = useCallback((patch: Partial<Settings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      saveSettings(next);
      return next;
    });
  }, []);

  const openOwner = useCallback(
    (tab?: OwnerTab) => {
      if (tab) setDashboardTab(tab);
      if (isOwner) setDashboardOpen(true);
      else setLoginOpen(true);
    },
    [isOwner],
  );

  const closeLogin = useCallback(() => setLoginOpen(false), []);
  const closeDashboard = useCallback(() => setDashboardOpen(false), []);

  const value = useMemo<StoreValue>(
    () => ({
      products,
      loading,
      settings,
      whatsappNumber: settings.whatsapp.trim() || settings.phone,
      isOwner,
      login,
      logout,
      addProducts,
      updateProduct,
      deleteProduct,
      restoreDefaults,
      deleteAll,
      replaceProducts,
      updateSettings,
      loginOpen,
      closeLogin,
      dashboardOpen,
      dashboardTab,
      setDashboardTab,
      openOwner,
      closeDashboard,
    }),
    [
      products,
      loading,
      settings,
      isOwner,
      login,
      logout,
      addProducts,
      updateProduct,
      deleteProduct,
      restoreDefaults,
      deleteAll,
      replaceProducts,
      updateSettings,
      loginOpen,
      closeLogin,
      dashboardOpen,
      dashboardTab,
      openOwner,
      closeDashboard,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside <StoreProvider>');
  return ctx;
}
