import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "./components/ProductCard";
import "./styles.css";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");

  useEffect(() => {
    axios.get("https://dummyjson.com/products")
      .then(res => {
        setProducts(res.data.products);
        setLoading(false);
      })
      .catch(() => {
        setError("डेटा लोड करण्यात समस्या आली");
        setLoading(false);
      });
  }, []);

  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(search.toLowerCase()) &&
    (categoryFilter ? product.category === categoryFilter : true)
  );

  return (
    <div className="container">
      <h1>React Mini Dashboard</h1>

      <div className="filters">
        <input
          type="text"
          placeholder="शोधा..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setCategoryFilter(e.target.value)}>
          <option value="">सर्व Category</option>
          {Array.from(new Set(products.map(p => p.category))).map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {loading && <p className="loading">लोड होत आहे...</p>}
      {error && <p className="error">{error}</p>}

      <div className="grid">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default App;
