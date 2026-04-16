import React, { useState, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { productApi, wishlistApi } from '../api/api';
import ProductCard from '../components/ProductCard';
import Hero from '../components/Hero';

const Home = ({ onAddToCart }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const searchTerm = searchParams.get('search') || '';

  const fetchProducts = useCallback(async (pageNum) => {
    setLoading(true);
    try {
      const response = await productApi.getAll({ 
        search: searchTerm, 
        page: pageNum, 
        limit: 8 
      });
      
      const data = response.data;
      // CRITICAL FIX: The API returns { products, totalCount, page, totalPages }
      if (pageNum === 1) {
        setProducts(data.products || []);
      } else {
        setProducts(prev => [...prev, ...(data.products || [])]);
      }
      setTotalPages(data.totalPages || 1);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  }, [searchTerm]);

  useEffect(() => {
    setPage(1);
    fetchProducts(1);
  }, [searchTerm, fetchProducts]);

  const loadMore = () => {
    if (page < totalPages) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchProducts(nextPage);
    }
  };

  const handleAddToWishlist = async (id) => {
    try {
      await wishlistApi.addItem(id);
      alert('Added to wishlist!');
    } catch (err) {
      console.error(err);
    }
  };

  if (loading && page === 1) return <div className="loading-shimmer">Loading Top Excellence...</div>;

  const categories = [...new Set(products.map(p => p.category))];

  return (
    <div className="home-page">
      {!searchTerm && <Hero />}
      
      <div className="home-content">
        {searchTerm ? (
          <div className="search-results">
            <h2 className="section-title">Results for "{searchTerm}"</h2>
            <div className="product-grid">
              {products.map(p => (
                <ProductCard 
                  key={p.id} 
                  product={p} 
                  onAddToCart={onAddToCart} 
                  onAddToWishlist={handleAddToWishlist}
                />
              ))}
            </div>
          </div>
        ) : (
          <>
            {categories.map(cat => (
              <section key={cat} className="category-section">
                <div className="section-header">
                  <h2 className="section-title">{cat} Highlights</h2>
                  <span className="see-all-link">See all</span>
                </div>
                <div className="product-scroller">
                  <div className="product-row">
                    {products
                      .filter(p => p.category === cat)
                      .map(p => (
                        <ProductCard 
                          key={p.id} 
                          product={p} 
                          onAddToCart={onAddToCart} 
                          onAddToWishlist={handleAddToWishlist}
                        />
                      ))}
                  </div>
                </div>
              </section>
            ))}
            
            {page < totalPages && (
              <div className="load-more-container">
                <button className="btn-load-more" onClick={loadMore} disabled={loading}>
                  {loading ? 'Fetching Excellence...' : 'Load More Products'}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Home;
