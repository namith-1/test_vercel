import React, { useState, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { productApi, wishlistApi } from '../api/api';
import ProductCard from '../components/ProductCard';
import Hero from '../components/Hero';
import { Loader2, PackageSearch } from 'lucide-react';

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
    } catch (err) {
      console.error(err);
    }
  };

  if (loading && page === 1) {
    return (
      <div className="loading-shimmer">
        <Loader2 className="animate-spin" size={40} />
        <span style={{ marginLeft: '12px' }}>Curating your excellence...</span>
      </div>
    );
  }

  const categories = [...new Set(products.map(p => p.category))];

  return (
    <div className="home-page">
      {!searchTerm && <Hero />}
      
      <div className="home-content">
        {searchTerm ? (
          <div className="search-results">
            <h1 className="section-title">Found for "{searchTerm}"</h1>
            {products.length > 0 ? (
              <div className="product-row">
                {products.map(p => (
                  <ProductCard 
                    key={p.id} 
                    product={p} 
                    onAddToCart={onAddToCart} 
                    onAddToWishlist={handleAddToWishlist}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <PackageSearch size={64} style={{ marginBottom: '20px', color: 'var(--text-muted)' }} />
                <h2>No items matched your search</h2>
                <p>Try adjusting your keywords or categories.</p>
              </div>
            )}
          </div>
        ) : (
          <>
            {categories.map(cat => (
              <section key={cat} className="category-section">
                <div className="section-header">
                  <h2 className="section-title">{cat}</h2>
                  <span className="see-all-link">Browse All →</span>
                </div>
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
              </section>
            ))}
            
            {page < totalPages && (
              <div className="load-more-container">
                <button className="btn-load-more" onClick={loadMore} disabled={loading}>
                  {loading ? 'Fetching more...' : 'Discover More'}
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
