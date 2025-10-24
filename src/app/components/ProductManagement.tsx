'use client';

import { useEffect, useState } from 'react';
import { Product } from '@/types/product';
import { useProductStore } from '@/store/productStore';
import ProductCard from '@/app/components/ProductCard'
import ProductForm from '@/app/components/ProductForm';
import DeleteModal from '@/app/components/DeleteModal';
import SearchBar from '@/app/components/SearchBar';
import SortDropdown from '@/app/components/SortDropdown';

export default function ProductManagement() {
  const {
    products,
    filteredProducts,
    loading,
    searchTerm,
    sortBy,
    showForm,
    editingProduct,
    deleteProduct,
    setSearchTerm,
    setSortBy,
    setShowForm,
    setEditingProduct,
    setDeleteProduct,
    addProduct,
    updateProduct,
    deleteProductById,
    filterAndSortProducts,
    initializeProducts
  } = useProductStore();

  const [isSearching, setIsSearching] = useState(false);

  // Initialize products
  useEffect(() => {
    const timer = setTimeout(() => {
      initializeProducts();
    }, 1000); // Simulate loading

    return () => clearTimeout(timer);
  }, [initializeProducts]);

  // Debounced search and sort
  useEffect(() => {
    if (searchTerm) {
      setIsSearching(true);
    }
    
    const timer = setTimeout(() => {
      filterAndSortProducts();
      setIsSearching(false);
    }, 300);

    return () => {
      clearTimeout(timer);
      setIsSearching(false);
    };
  }, [searchTerm, sortBy, products, filterAndSortProducts]);

  const handleAddProduct = (newProduct: Omit<Product, 'id'>) => {
    addProduct(newProduct);
    setShowForm(false);
  };

  const handleEditProduct = (updatedProduct: Product) => {
    updateProduct(updatedProduct);
    setEditingProduct(null);
    setShowForm(false);
  };

  const handleSave = (product: Product | Omit<Product, 'id'>) => {
    if ('id' in product) {
      handleEditProduct(product);
    } else {
      handleAddProduct(product);
    }
  };

  const handleDeleteProduct = (productId: string) => {
    deleteProductById(productId);
    setDeleteProduct(null);
  };

  const openEditForm = (product: Product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const openDeleteModal = (product: Product) => {
    setDeleteProduct(product);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingProduct(null);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Product Management</h1>
        <p className="text-gray-600">Manage your product inventory</p>
      </div>

      {/* Controls */}
      <div className="mb-6 flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search products..."
            isSearching={isSearching}
          />
        </div>
        <div className="flex gap-2">
          <SortDropdown value={sortBy} onChange={setSortBy} />
          <button
            onClick={() => setShowForm(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Add Product
          </button>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {searchTerm ? 'No products found' : 'No products available'}
          </h3>
          <p className="text-gray-500 mb-4">
            {searchTerm 
              ? 'Try adjusting your search terms' 
              : 'Get started by adding your first product'
            }
          </p>
          {!searchTerm && (
            <button
              onClick={() => setShowForm(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Add Product
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onEdit={openEditForm}
              onDelete={openDeleteModal}
              formatPrice={formatPrice}
            />
          ))}
        </div>
      )}

      {/* Product Form Modal */}
      {showForm && (
        <ProductForm
          product={editingProduct}
          onSave={handleSave}
          onClose={closeForm}
        />
      )}

      {/* Delete Confirmation Modal */}
      {deleteProduct && (
        <DeleteModal
          product={deleteProduct}
          onConfirm={() => handleDeleteProduct(deleteProduct.id)}
          onClose={() => setDeleteProduct(null)}
          formatPrice={formatPrice}
        />
      )}
    </div>
  );
}
