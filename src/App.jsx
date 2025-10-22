import React, { useState, useEffect } from 'react';
import { db } from './firebase';
import { 
  collection, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  query, 
  where,
  orderBy,
  Timestamp 
} from 'firebase/firestore';

// Navigation structure for categories and subcategories
const NAVIGATION_STRUCTURE = {
  men: {
    label: 'MEN',
    columns: [
      {
        title: 'MEN',
        items: ['tanks', 'compressions', 'hoodies-jackets', 'shorts', 'jeans', 'joggers-pants', 'underwear']
      },
      {
        title: 'SHOP ALL',
        items: ['t-shirts', 'shirts', 'polos', 'shorts']
      },
      {
        title: 'COLLECTIONS',
        items: ['premium', 'oversize-tee', 'essentials', 'seamless']
      }
    ]
  },
  women: {
    label: 'WOMEN',
    columns: [
      {
        title: 'WOMEN',
        items: ['leggings', 'sports-bras', 'tops', 'hoodies', 'shorts', 'joggers', 'underwear']
      },
      {
        title: 'SHOP ALL',
        items: ['t-shirts', 'tanks', 'sweatshirts', 'dresses']
      },
      {
        title: 'COLLECTIONS',
        items: ['premium', 'essentials', 'seamless', 'activewear']
      }
    ]
  },
  accessories: {
    label: 'ACCESSORIES',
    columns: [
      {
        title: 'ACCESSORIES',
        items: ['caps', 'socks', 'bottles', 'bags', 'belts', 'gloves']
      },
      {
        title: 'SHOP ALL',
        items: ['headwear', 'footwear', 'equipment', 'lifestyle']
      }
    ]
  },
  gifts: {
    label: 'GIFTS',
    columns: []
  }
};

// ===== NAVBAR COMPONENT =====
function Navbar({ currentView, setCurrentView }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const handleCategoryClick = (category, subCategory = null) => {
    if (subCategory) {
      setCurrentView({ page: 'category', category, subCategory });
    } else if (category === 'gifts') {
      setCurrentView({ page: 'category', category: 'gifts', subCategory: 'all' });
    } else {
      // For other categories, show all products in that category
      setCurrentView({ page: 'category', category, subCategory: 'all' });
    }
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  };

  const formatLabel = (str) => {
    return str.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-gray-900 text-white text-center py-2 text-sm">
        FREE SG SHIPPING FOR ORDERS OVER $150
      </div>

      {/* Header */}
      <header className="bg-white sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Mobile Menu Toggle */}
            <div className="lg:hidden">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-800"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
            
            {/* Logo */}
            <div className="flex-shrink-0">
              <button 
                onClick={() => setCurrentView({ page: 'home' })}
                className="text-3xl font-black tracking-tighter text-gray-900"
              >
                WAYNN
              </button>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex lg:space-x-8">
              {Object.entries(NAVIGATION_STRUCTURE).map(([key, navItem]) => (
                <div
                  key={key}
                  className="relative"
                  onMouseEnter={() => navItem.columns.length > 0 && setActiveDropdown(key)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    onClick={() => handleCategoryClick(key)}
                    className="text-gray-600 hover:text-gray-900 font-semibold py-2"
                  >
                    {navItem.label}
                  </button>
                  
                  {/* Mega Menu Dropdown */}
                  {navItem.columns.length > 0 && (
                    <div className={`absolute left-0 top-full mt-0 bg-white shadow-xl border border-gray-200 rounded-lg p-6 min-w-[700px] transition-all duration-150 ${activeDropdown === key ? 'opacity-100 visible' : 'opacity-0 invisible'}`} style={{ pointerEvents: activeDropdown === key ? 'auto' : 'none' }}>
                      <div className="grid grid-cols-3 gap-8">
                        {navItem.columns.map((column, idx) => (
                          <div key={idx}>
                            <h3 className="font-bold text-gray-900 mb-3 text-sm">
                              {column.title}
                            </h3>
                            <ul className="space-y-2">
                              {column.items.map((item) => (
                                <li key={item}>
                                  <button
                                    onClick={() => handleCategoryClick(key, item)}
                                    className="text-gray-600 hover:text-gray-900 text-sm block w-full text-left hover:bg-gray-100 px-2 py-1 rounded"
                                  >
                                    {formatLabel(item)}
                                  </button>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
              <button
                onClick={() => setCurrentView({ page: 'admin' })}
                className="text-gray-600 hover:text-gray-900 font-semibold"
              >
                ADMIN
              </button>
            </nav>

            {/* Icons */}
            <div className="flex items-center space-x-4">
              <button className="text-gray-600 hover:text-gray-900">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              <button className="text-gray-600 hover:text-gray-900">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </button>
              <button className="text-gray-600 hover:text-gray-900 relative">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span className="absolute -top-1 -right-1 bg-gray-900 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">0</span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden px-4 pb-4 border-t">
            {Object.entries(NAVIGATION_STRUCTURE).map(([key, navItem]) => (
              <div key={key} className="py-2">
                <button
                  onClick={() => handleCategoryClick(key)}
                  className="block w-full text-left text-gray-600 hover:text-gray-900 font-semibold"
                >
                  {navItem.label}
                </button>
                {navItem.columns.length > 0 && (
                  <div className="pl-4 mt-2 space-y-1">
                    {navItem.columns.map((column, idx) => (
                      <div key={idx}>
                        {column.items.map((item) => (
                          <button
                            key={item}
                            onClick={() => handleCategoryClick(key, item)}
                            className="block text-sm text-gray-500 hover:text-gray-900 py-1"
                          >
                            {formatLabel(item)}
                          </button>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <button
              onClick={() => setCurrentView({ page: 'admin' })}
              className="block py-2 text-gray-600 hover:text-gray-900 font-semibold"
            >
              ADMIN
            </button>
          </div>
        )}
      </header>
    </>
  );
}

// ===== PRODUCT CARD COMPONENT =====
function ProductCard({ product, onEdit, isAdmin = false }) {
  return (
    <div className="flex-shrink-0 w-64 md:w-72">
      <img 
        src={product.imageUrl || 'https://placehold.co/400x500/e5e7eb/111827?text=Product'} 
        alt={product.name} 
        className="w-full h-80 object-cover rounded-lg mb-2"
      />
      <h3 className="font-semibold">{product.name}</h3>
      <p className="text-gray-600">${product.price.toFixed(2)}</p>
      {product.description && (
        <p className="text-sm text-gray-500 mt-1">{product.description}</p>
      )}
      {isAdmin && (
        <button
          onClick={() => onEdit(product)}
          className="mt-2 text-sm text-blue-600 hover:text-blue-800"
        >
          Edit
        </button>
      )}
    </div>
  );
}

// ===== HOME PAGE COMPONENT =====
function HomePage() {
  const [newDropProducts, setNewDropProducts] = useState([]);

  useEffect(() => {
    fetchNewDropProducts();
  }, []);

  const fetchNewDropProducts = async () => {
    try {
      const q = query(collection(db, 'products'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      const products = querySnapshot.docs.slice(0, 6).map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setNewDropProducts(products);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  return (
    <main>
      {/* Hero Section */}
      <section className="hero-bg h-[60vh] lg:h-[80vh] flex items-end justify-start text-white">
        <div className="container mx-auto px-4 lg:px-8 pb-16">
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-wider">
            Racing<br/>Collection
          </h1>
          <button className="mt-6 inline-block bg-white text-gray-900 font-bold py-3 px-10 rounded-full hover:bg-gray-200 transition duration-300">
            VIEW
          </button>
        </div>
      </section>

      {/* Product Carousel Section */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 lg:px-0">
          <div className="flex justify-between items-center mb-6 px-4 lg:px-8">
            <h2 className="text-2xl font-bold">NEW DROP</h2>
            <button className="text-sm font-semibold text-gray-600 hover:text-gray-900">
              VIEW ALL
            </button>
          </div>
          <div className="flex overflow-x-auto space-x-4 pb-4 no-scrollbar pl-4 lg:pl-8">
            {newDropProducts.length > 0 ? (
              newDropProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <>
                <ProductCard product={{ 
                  name: 'Waynn Classic Tee', 
                  price: 45.00, 
                  imageUrl: 'https://placehold.co/400x500/e5e7eb/111827?text=Product+1' 
                }} />
                <ProductCard product={{ 
                  name: 'Waynn Oversized Tee', 
                  price: 55.00, 
                  imageUrl: 'https://placehold.co/400x500/e5e7eb/111827?text=Product+2' 
                }} />
                <ProductCard product={{ 
                  name: 'Waynn Racing Jersey', 
                  price: 80.00, 
                  imageUrl: 'https://placehold.co/400x500/e5e7eb/111827?text=Product+3' 
                }} />
              </>
            )}
          </div>
        </div>
      </section>

      {/* Category Grid */}
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-2xl font-bold mb-8 text-center">SHOP BY CATEGORY</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="category-card h-64">
              <img 
                src="https://placehold.co/400x600/111827/e5e7eb?text=MEN" 
                alt="Men" 
                className="w-full h-full object-cover"
              />
              <div className="overlay-text">MEN</div>
            </div>
            <div className="category-card h-64">
              <img 
                src="https://placehold.co/400x600/111827/e5e7eb?text=WOMEN" 
                alt="Women" 
                className="w-full h-full object-cover"
              />
              <div className="overlay-text">WOMEN</div>
            </div>
            <div className="category-card h-64">
              <img 
                src="https://placehold.co/400x600/111827/e5e7eb?text=ACCESSORIES" 
                alt="Accessories" 
                className="w-full h-full object-cover"
              />
              <div className="overlay-text">ACCESSORIES</div>
            </div>
            <div className="category-card h-64">
              <img 
                src="https://placehold.co/400x600/111827/e5e7eb?text=GIFTS" 
                alt="Gifts" 
                className="w-full h-full object-cover"
              />
              <div className="overlay-text">GIFTS</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-xl mb-4">WAYNN</h3>
              <p className="text-gray-400 text-sm">
                Premium performance apparel for athletes and enthusiasts.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">SHOP</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white">Men</a></li>
                <li><a href="#" className="hover:text-white">Women</a></li>
                <li><a href="#" className="hover:text-white">Accessories</a></li>
                <li><a href="#" className="hover:text-white">Gifts</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">SUPPORT</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white">Contact Us</a></li>
                <li><a href="#" className="hover:text-white">Shipping Info</a></li>
                <li><a href="#" className="hover:text-white">Returns</a></li>
                <li><a href="#" className="hover:text-white">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">FOLLOW US</h4>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2025 WAYNN. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}

// ===== CATEGORY PAGE COMPONENT =====
function CategoryPage({ category, subCategory }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategoryProducts();
  }, [category, subCategory]);

  const fetchCategoryProducts = async () => {
    setLoading(true);
    try {
      let q;
      if (subCategory === 'all' || !subCategory) {
        q = query(
          collection(db, 'products'),
          where('category', '==', category),
          orderBy('createdAt', 'desc')
        );
      } else {
        q = query(
          collection(db, 'products'),
          where('category', '==', category),
          where('subCategory', '==', subCategory),
          orderBy('createdAt', 'desc')
        );
      }
      
      const querySnapshot = await getDocs(q);
      const productsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setProducts(productsData);
    } catch (error) {
      console.error('Error fetching category products:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatTitle = (str) => {
    return str.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  return (
    <main className="min-h-screen bg-white">
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-2">
          {formatTitle(category)}'s {subCategory !== 'all' ? formatTitle(subCategory) : 'All Products'}
        </h1>
        <p className="text-gray-600 mb-8">
          {products.length} {products.length === 1 ? 'product' : 'products'}
        </p>

        {loading ? (
          <div className="text-center py-20">
            <p className="text-gray-500">Loading products...</p>
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map(product => (
              <div key={product.id} className="w-full">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-gray-50 rounded-lg">
            <p className="text-gray-500 text-lg">No products found in this category.</p>
            <p className="text-gray-400 text-sm mt-2">Check back soon for new items!</p>
          </div>
        )}
      </div>
    </main>
  );
}

// ===== PRODUCT FORM COMPONENT =====
function ProductForm({ editingProduct, setEditingProduct, onSave }) {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    imageUrl: '',
    description: '',
    category: 'men',
    subCategory: 't-shirts'
  });

  useEffect(() => {
    if (editingProduct) {
      setFormData({
        name: editingProduct.name || '',
        price: editingProduct.price || '',
        imageUrl: editingProduct.imageUrl || '',
        description: editingProduct.description || '',
        category: editingProduct.category || 'men',
        subCategory: editingProduct.subCategory || 't-shirts'
      });
    }
  }, [editingProduct]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const productData = {
      ...formData,
      price: parseFloat(formData.price),
      createdAt: editingProduct ? editingProduct.createdAt : Timestamp.now()
    };

    try {
      if (editingProduct) {
        // Update existing product
        await updateDoc(doc(db, 'products', editingProduct.id), productData);
        alert('Product updated successfully!');
      } else {
        // Add new product
        await addDoc(collection(db, 'products'), productData);
        alert('Product added successfully!');
      }
      
      // Reset form
      setFormData({
        name: '',
        price: '',
        imageUrl: '',
        description: '',
        category: 'men',
        subCategory: 't-shirts'
      });
      setEditingProduct(null);
      onSave();
    } catch (error) {
      console.error('Error saving product:', error);
      alert('Error saving product. Please try again.');
    }
  };

  const handleCancel = () => {
    setFormData({
      name: '',
      price: '',
      imageUrl: '',
      description: '',
      category: 'men',
      subCategory: 't-shirts'
    });
    setEditingProduct(null);
  };

  const getSubCategoriesForCategory = (category) => {
    const structure = NAVIGATION_STRUCTURE[category];
    if (!structure || !structure.columns.length) return [];
    return structure.columns.flatMap(col => col.items);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
      <h2 className="text-2xl font-bold mb-6">
        {editingProduct ? 'Edit Product' : 'Add New Product'}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold mb-2">Product Name *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
              placeholder="e.g., Oversize Tee"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Price ($) *</label>
            <input
              type="number"
              required
              step="0.01"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
              placeholder="e.g., 55.00"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">Image URL *</label>
          <input
            type="url"
            required
            value={formData.imageUrl}
            onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
            placeholder="https://example.com/image.jpg"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">Description</label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
            rows="3"
            placeholder="e.g., Premium heavyweight cotton tee."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold mb-2">Category *</label>
            <select
              required
              value={formData.category}
              onChange={(e) => {
                const newCategory = e.target.value;
                const subCats = getSubCategoriesForCategory(newCategory);
                setFormData({ 
                  ...formData, 
                  category: newCategory,
                  subCategory: subCats[0] || ''
                });
              }}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
            >
              <option value="men">Men</option>
              <option value="women">Women</option>
              <option value="accessories">Accessories</option>
              <option value="gifts">Gifts</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Sub-Category *</label>
            <select
              required
              value={formData.subCategory}
              onChange={(e) => setFormData({ ...formData, subCategory: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
            >
              {getSubCategoriesForCategory(formData.category).map(sub => (
                <option key={sub} value={sub}>
                  {sub.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex space-x-4 pt-4">
          <button
            type="submit"
            className="bg-gray-900 text-white px-6 py-2 rounded-lg font-semibold hover:bg-gray-800 transition"
          >
            {editingProduct ? 'Update Product' : 'Add Product'}
          </button>
          {editingProduct && (
            <button
              type="button"
              onClick={handleCancel}
              className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg font-semibold hover:bg-gray-400 transition"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

// ===== ADMIN PAGE COMPONENT =====
function AdminPage() {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllProducts();
  }, []);

  const fetchAllProducts = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, 'products'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      const productsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setProducts(productsData);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteDoc(doc(db, 'products', productId));
        alert('Product deleted successfully!');
        fetchAllProducts();
      } catch (error) {
        console.error('Error deleting product:', error);
        alert('Error deleting product. Please try again.');
      }
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-8">Admin Panel</h1>

        {/* Product Form */}
        <ProductForm 
          editingProduct={editingProduct}
          setEditingProduct={setEditingProduct}
          onSave={fetchAllProducts}
        />

        {/* Products List */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-6">All Products ({products.length})</h2>
          
          {loading ? (
            <p className="text-center py-8 text-gray-500">Loading products...</p>
          ) : products.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4">Image</th>
                    <th className="text-left py-3 px-4">Name</th>
                    <th className="text-left py-3 px-4">Price</th>
                    <th className="text-left py-3 px-4">Category</th>
                    <th className="text-left py-3 px-4">Sub-Category</th>
                    <th className="text-left py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map(product => (
                    <tr key={product.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <img 
                          src={product.imageUrl || 'https://placehold.co/100x100'} 
                          alt={product.name}
                          className="w-16 h-16 object-cover rounded"
                        />
                      </td>
                      <td className="py-3 px-4 font-medium">{product.name}</td>
                      <td className="py-3 px-4">${product.price.toFixed(2)}</td>
                      <td className="py-3 px-4 capitalize">{product.category}</td>
                      <td className="py-3 px-4">
                        {product.subCategory.split('-').map(word => 
                          word.charAt(0).toUpperCase() + word.slice(1)
                        ).join(' ')}
                      </td>
                      <td className="py-3 px-4">
                        <button
                          onClick={() => handleEdit(product)}
                          className="text-blue-600 hover:text-blue-800 font-semibold mr-4"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="text-red-600 hover:text-red-800 font-semibold"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-center py-8 text-gray-500">
              No products yet. Add your first product above!
            </p>
          )}
        </div>
      </div>
    </main>
  );
}

// ===== MAIN APP COMPONENT =====
function App() {
  const [currentView, setCurrentView] = useState({ page: 'home' });

  return (
    <div className="App">
      <Navbar currentView={currentView} setCurrentView={setCurrentView} />
      
      {/* Conditional Rendering based on currentView */}
      {currentView.page === 'home' && <HomePage />}
      
      {currentView.page === 'category' && (
        <CategoryPage 
          category={currentView.category} 
          subCategory={currentView.subCategory} 
        />
      )}
      
      {currentView.page === 'admin' && <AdminPage />}
    </div>
  );
}

export default App;
