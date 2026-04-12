import { describe, it, expect, beforeEach } from 'vitest';
import { useCartStore } from './cartStore';
import { Product } from '@/types';

// Mock localStorage for persist middleware
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] ?? null,
    setItem: (key: string, value: string) => { store[key] = value; },
    removeItem: (key: string) => { delete store[key]; },
    clear: () => { store = {}; },
  };
})();
Object.defineProperty(global, 'localStorage', { value: localStorageMock });

const makeProduct = (overrides: Partial<Product> = {}): Product => ({
  id: 'prod-1',
  category_id: 'cat-1',
  name: 'Test Product',
  description: null,
  price: 50000,
  stock: 10,
  image_url: null,
  ...overrides,
});

describe('cartStore', () => {
  beforeEach(() => {
    useCartStore.setState({ items: [] });
  });

  // ── Requirement 12.2 ─────────────────────────────────────────────────────
  it('addItem adds a new product to cart', () => {
    const product = makeProduct();
    useCartStore.getState().addItem(product);

    const { items } = useCartStore.getState();
    expect(items).toHaveLength(1);
    expect(items[0].product.id).toBe('prod-1');
    expect(items[0].quantity).toBe(1);
  });

  it('addItem merges quantity when product already in cart', () => {
    const product = makeProduct();
    useCartStore.getState().addItem(product, 2);
    useCartStore.getState().addItem(product, 3);

    const { items } = useCartStore.getState();
    expect(items).toHaveLength(1);
    expect(items[0].quantity).toBe(5);
  });

  it('addItem supports custom quantity', () => {
    const product = makeProduct();
    useCartStore.getState().addItem(product, 4);

    expect(useCartStore.getState().items[0].quantity).toBe(4);
  });

  // ── Requirement 12.2 ─────────────────────────────────────────────────────
  it('updateQuantity changes item quantity', () => {
    const product = makeProduct();
    useCartStore.getState().addItem(product, 2);
    useCartStore.getState().updateQuantity('prod-1', 5);

    expect(useCartStore.getState().items[0].quantity).toBe(5);
  });

  it('updateQuantity removes item when quantity <= 0', () => {
    const product = makeProduct();
    useCartStore.getState().addItem(product);
    useCartStore.getState().updateQuantity('prod-1', 0);

    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it('updateQuantity removes item when quantity is negative', () => {
    const product = makeProduct();
    useCartStore.getState().addItem(product);
    useCartStore.getState().updateQuantity('prod-1', -1);

    expect(useCartStore.getState().items).toHaveLength(0);
  });

  // ── Requirement 12.3 ─────────────────────────────────────────────────────
  it('removeItem removes the correct product', () => {
    const p1 = makeProduct({ id: 'prod-1', name: 'Product 1' });
    const p2 = makeProduct({ id: 'prod-2', name: 'Product 2' });
    useCartStore.getState().addItem(p1);
    useCartStore.getState().addItem(p2);

    useCartStore.getState().removeItem('prod-1');

    const { items } = useCartStore.getState();
    expect(items).toHaveLength(1);
    expect(items[0].product.id).toBe('prod-2');
  });

  // ── Requirement 12.7 ─────────────────────────────────────────────────────
  it('clearCart empties all items', () => {
    useCartStore.getState().addItem(makeProduct({ id: 'prod-1' }));
    useCartStore.getState().addItem(makeProduct({ id: 'prod-2' }));

    useCartStore.getState().clearCart();

    expect(useCartStore.getState().items).toHaveLength(0);
  });

  // ── Requirement 12.4 ─────────────────────────────────────────────────────
  it('totalPrice calculates correct total', () => {
    const p1 = makeProduct({ id: 'prod-1', price: 50000 });
    const p2 = makeProduct({ id: 'prod-2', price: 30000 });
    useCartStore.getState().addItem(p1, 2); // 100000
    useCartStore.getState().addItem(p2, 3); // 90000

    expect(useCartStore.getState().totalPrice()).toBe(190000);
  });

  it('totalPrice returns 0 for empty cart', () => {
    expect(useCartStore.getState().totalPrice()).toBe(0);
  });
});
