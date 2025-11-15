import React from 'react';
import '../styles/ProductCard.css';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.title} />
      </div>
      <div className="product-info">
        <h3>{product.title}</h3>
        <p className="description">{product.description}</p>
        <div className="product-footer">
          <span className="price">${product.price}</span>
          <span className="rating">★ {product.rating?.rate || 'N/A'}</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
