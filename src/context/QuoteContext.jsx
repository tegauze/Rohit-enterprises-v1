import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

export const QUOTE_STORAGE_KEY = 'rohit_quote_cart_v1';

const QuoteContext = createContext(null);

function sanitizeQuantity(value) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return 1;
  return Math.min(9999, Math.max(1, Math.round(parsed)));
}

function loadInitialItems() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(QUOTE_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item) =>
          item &&
          typeof item.key === 'string' &&
          typeof item.sku === 'string' &&
          typeof item.productName === 'string',
      )
      .map((item) => ({
        key: item.key,
        sku: item.sku,
        productSlug: item.productSlug || '',
        productName: item.productName,
        variant: item.variant || '',
        packing: item.packing || '',
        unit: item.unit || '',
        moqNote: item.moqNote || '',
        qty: sanitizeQuantity(item.qty),
      }));
  } catch {
    return [];
  }
}

export function QuoteProvider({ children }) {
  const [items, setItems] = useState(loadInitialItems);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [notice, setNotice] = useState(null);
  const noticeTimer = useRef(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(QUOTE_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage can be unavailable in private browsing; the quote list still works in memory.
    }
  }, [items]);

  useEffect(
    () => () => {
      if (noticeTimer.current) window.clearTimeout(noticeTimer.current);
    },
    [],
  );

  const announce = useCallback((message) => {
    setNotice({ id: Date.now(), message });
    if (noticeTimer.current) window.clearTimeout(noticeTimer.current);
    noticeTimer.current = window.setTimeout(() => setNotice(null), 2800);
  }, []);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addItem = useCallback(
    (product, sku, quantity = 1) => {
      const key = `${product.slug}:${sku.code}`;
      const amount = sanitizeQuantity(quantity);
      setItems((previous) => {
        const existing = previous.find((item) => item.key === key);
        if (existing) {
          return previous.map((item) =>
            item.key === key
              ? { ...item, qty: sanitizeQuantity(item.qty + amount) }
              : item,
          );
        }
        return [
          ...previous,
          {
            key,
            sku: sku.code,
            productSlug: product.slug,
            productName: product.name,
            variant: sku.variant,
            packing: sku.packing,
            unit: sku.unit,
            moqNote: sku.moqNote || '',
            qty: amount,
          },
        ];
      });
      announce(`Added ${product.name} (${sku.code}) to your quote list.`);
    },
    [announce],
  );

  const removeItem = useCallback((key) => {
    setItems((previous) => previous.filter((item) => item.key !== key));
  }, []);

  const updateQty = useCallback((key, qty) => {
    const nextQty = sanitizeQuantity(qty);
    setItems((previous) =>
      previous.map((item) => (item.key === key ? { ...item, qty: nextQty } : item)),
    );
  }, []);

  const value = useMemo(() => {
    const totalQuantity = items.reduce((sum, item) => sum + item.qty, 0);
    return {
      items,
      totalQuantity,
      totalLines: items.length,
      isDrawerOpen,
      notice,
      announce,
      openDrawer,
      closeDrawer,
      addItem,
      removeItem,
      updateQty,
    };
  }, [
    items,
    isDrawerOpen,
    notice,
    announce,
    openDrawer,
    closeDrawer,
    addItem,
    removeItem,
    updateQty,
  ]);

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>;
}

export function useQuote() {
  const context = useContext(QuoteContext);
  if (!context) {
    throw new Error('useQuote must be used inside a QuoteProvider');
  }
  return context;
}
