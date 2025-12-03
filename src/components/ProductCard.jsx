const usdToInr = (usd) => Math.round(usd * 83);

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img src={product.thumbnail} alt={product.title} />
      <h3>{product.title}</h3>
      <p><strong>Price:</strong> ₹{usdToInr(product.price)}</p>
      <p><strong>Category:</strong> {product.category}</p>
    </div>
  );
}

export default ProductCard;
