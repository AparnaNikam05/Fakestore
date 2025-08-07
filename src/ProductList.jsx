import React, { useEffect, useState } from 'react';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch products on mount
  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <p style={{ textAlign: 'center' }}>Loading products...</p>;

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
      {products.map((product) => (
        <div
          key={product.id}
          style={{
            border: '1px solid #ccc',
            margin: '10px',
            padding: '10px',
            width: '200px',
            textAlign: 'center',
            borderRadius: '8px'
          }}
        >
          <img src={product.image} alt={product.title} style={{ height: '100px', objectFit: 'contain' }} />
          <h4>{product.title.slice(0, 30)}...</h4>
          <p>₹ {product.price}</p>
          <button style={{ padding: '5px 10px', cursor: 'pointer' }}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
