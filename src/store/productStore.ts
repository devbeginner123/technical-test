import { create } from 'zustand';
import { Product, SortOption } from '@/types/product';
import { staticProducts } from '@/data/product';

interface ProductState {
  // State
  products: Product[];
  filteredProducts: Product[];
  loading: boolean;
  searchTerm: string;
  sortBy: SortOption;
  showForm: boolean;
  editingProduct: Product | null;
  deleteProduct: Product | null;

  // Actions
  setProducts: (products: Product[]) => void;
  setLoading: (loading: boolean) => void;
  setSearchTerm: (term: string) => void;
  setSortBy: (sort: SortOption) => void;
  setShowForm: (show: boolean) => void;
  setEditingProduct: (product: Product | null) => void;
  setDeleteProduct: (product: Product | null) => void;
  
  // Product operations
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (product: Product) => void;
  deleteProductById: (id: string) => void;
  
  // Filter and sort
  filterAndSortProducts: () => void;
  
  // Initialize
  initializeProducts: () => void;
}

export const useProductStore = create<ProductState>((set, get) => ({
  // Initial state
  products: [],
  filteredProducts: [],
  loading: true,
  searchTerm: '',
  sortBy: 'name',
  showForm: false,
  editingProduct: null,
  deleteProduct: null,

  // Basic setters
  setProducts: (products) => set({ products }),
  setLoading: (loading) => set({ loading }),
  setSearchTerm: (searchTerm) => {
    set({ searchTerm });
    // Debounced filter will be handled by useEffect in component
  },
  setSortBy: (sortBy) => {
    set({ sortBy });
    // Debounced filter will be handled by useEffect in component
  },
  setShowForm: (showForm) => set({ showForm }),
  setEditingProduct: (editingProduct) => set({ editingProduct }),
  setDeleteProduct: (deleteProduct) => set({ deleteProduct }),

  // Product operations
  addProduct: (newProduct) => {
    const product: Product = {
      ...newProduct,
      id: Date.now().toString(),
    };
    set((state) => ({
      products: [...state.products, product]
    }));
    get().filterAndSortProducts();
  },

  updateProduct: (updatedProduct) => {
    set((state) => ({
      products: state.products.map(product =>
        product.id === updatedProduct.id ? updatedProduct : product
      )
    }));
    get().filterAndSortProducts();
  },

  deleteProductById: (id) => {
    set((state) => ({
      products: state.products.filter(product => product.id !== id)
    }));
    get().filterAndSortProducts();
  },

  // Filter and sort logic
  filterAndSortProducts: () => {
    const { products, searchTerm, sortBy } = get();
    
    // Filter by search term (case sensitive)
    const filtered = products.filter(product =>
      product.name.includes(searchTerm)
    );
    
    // Sort the filtered results
    const sorted = filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'stock-asc':
          return a.stock - b.stock;
        case 'stock-desc':
          return b.stock - a.stock;
        default:
          return a.name.localeCompare(b.name);
      }
    });
    
    set({ filteredProducts: sorted });
  },

  // Initialize with static data
  initializeProducts: () => {
    set({ products: staticProducts, loading: false });
    get().filterAndSortProducts();
  },
}));
