import { createContext, useContext, useState, type ReactNode, useEffect } from 'react';
import { allProducts as defaultProducts, type Product } from '../data/products';

export type { Product };

interface ProductContextType {
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => Product;
  updateProduct: (id: number, fields: Partial<Product>) => void;
  deleteProduct: (id: number) => void;
  categories: string[];
}

const ProductContext = createContext<ProductContextType | null>(null);

const PRODUCTS_KEY = 'ap_products_v1';

export function ProductProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const stored = localStorage.getItem(PRODUCTS_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error('Failed to parse products from localStorage:', e);
    }
    // Fallback: merge with grid details (like hoverImage)
    return defaultProducts.map(p => {
      // Add hoverImage for default products based on known assets
      let hoverImage = '';
      if (p.id === 1) hoverImage = '/new_assets/products/beardforge/beardforge_oil.png';
      else if (p.id === 2) hoverImage = '/new_assets/products/core/core_pills.png';
      else if (p.id === 3) hoverImage = '/new_assets/products/ignite/ignite_pills.png';
      else if (p.id === 4) hoverImage = '/new_assets/products/midnight/midnight_back.png';
      else if (p.id === 5) hoverImage = '/new_assets/products/rootforce/rootforce_oil.png';
      else if (p.id === 6) hoverImage = '/new_assets/products/darkwoods/darkwoods_back.png';
      else if (p.id === 7) hoverImage = '/new_assets/products/icestrom/icestrom_back.png';
      else if (p.id === 8) hoverImage = '/new_assets/products/titanwash/3 titan wash in 1.png';
      else if (p.id === 19) hoverImage = '/new_assets/products/oceansteel/oceansteel_back.png';
      else if (p.id === 20) hoverImage = '/new_assets/products/smoothzone/smoothzone_back.png';

      return {
        ...p,
        originalPrice: p.id === 10 ? 60 : null, // Skin Synbiotic has a 'Sale' badge, let's give it an original price
        hoverImage: hoverImage || (p.images && p.images[1]) || '',
      };
    });
  });

  const saveProducts = (updatedProducts: Product[]) => {
    setProducts(updatedProducts);
    try {
      localStorage.setItem(PRODUCTS_KEY, JSON.stringify(updatedProducts));
    } catch (e) {
      console.error('Failed to save products to localStorage:', e);
    }
  };

  const addProduct = (newP: Omit<Product, 'id'>): Product => {
    const nextId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
    const product: Product = {
      ...newP,
      id: nextId,
    };
    const updated = [...products, product];
    saveProducts(updated);
    return product;
  };

  const updateProduct = (id: number, fields: Partial<Product>) => {
    const updated = products.map(p => {
      if (p.id === id) {
        const merged = { ...p, ...fields };
        // If updating main image, make sure it's reflected in the images gallery
        if (fields.image && p.images.length > 0) {
          const newImages = [...merged.images];
          newImages[0] = fields.image;
          merged.images = newImages;
        }
        return merged;
      }
      return p;
    });
    saveProducts(updated);
  };

  const deleteProduct = (id: number) => {
    const updated = products.filter(p => p.id !== id);
    saveProducts(updated);
  };

  // Get list of unique categories dynamically
  const categories = Array.from(new Set(products.map(p => p.category).filter(Boolean)));

  return (
    <ProductContext.Provider value={{ products, addProduct, updateProduct, deleteProduct, categories }}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const ctx = useContext(ProductContext);
  if (!ctx) {
    throw new Error('useProducts must be used inside a ProductProvider');
  }
  return ctx;
}
