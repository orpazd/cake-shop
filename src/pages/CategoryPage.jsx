import React, { useEffect, useState, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext.jsx';

export default function CategoryPage() {
  const { categoryId } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { cart, favorites, user } = useContext(AppContext);
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'cakes', name: 'עוגות' },
    { id: 'cookies', name: 'עוגיות' },
    { id: 'cupcakes', name: 'קאפקייקס' },
    { id: 'packages', name: 'מארזים' },
  ];

  useEffect(() => {
    fetch('/src/data/products.json')
      .then((res) => res.json())
      .then((data) => {
        const filtered = data.filter((p) =>
          Array.isArray(p.category)
            ? p.category.includes(categoryId)
            : p.category === categoryId
        );
        setProducts(filtered);
        setLoading(false);
      })
      .catch(() => {
        setProducts([]);
        setLoading(false);
      });
  }, [categoryId]);

  if (loading) return <p>טוען מוצרים...</p>;
  if (products.length === 0) return <p>לא נמצאו מוצרים בקטגוריה זו.</p>;

  return (
    <div className="container py-4" dir="rtl">
      
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <input
          type="search"
          placeholder="חיפוש מוצר..."
          className="form-control"
          style={{ maxWidth: '250px' }}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <div className="d-flex gap-2">
          <Link to="/profile" className="btn btn-outline-primary">
            {user ? `שלום, ${user.name}` : 'התחבר'}
          </Link>

          <Link to="/cart" className="btn btn-outline-dark position-relative">
            עגלה 🛒
            {cart.length > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                {cart.length}
              </span>
            )}
          </Link>

          <Link to="/favorites" className="btn btn-outline-danger position-relative">
            מועדפים ❤️
            {favorites.length > 0 && (
              <span className="badge bg-danger ms-1">{favorites.length}</span>
            )}
          </Link>
        </div>
      </div>

      <div className="d-flex justify-content-center gap-3 flex-wrap mb-4">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            to={`/category/${cat.id}`}
            className="px-3 py-1 bg-pink-100 text-pink-800 rounded hover:bg-pink-200 transition"
          >
            {cat.name}
          </Link>
        ))}
      </div>

      <h2 className="mb-4 text-center">קטגוריה: {categoryId}</h2>

      <div className="row">
        {products.map((p) => (
          <div key={p.id} className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm">
              <img
                src={p.image}
                alt={p.title}
                className="card-img-top"
                style={{ height: '200px', objectFit: 'cover' }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{p.title}</h5>
                <p className="text-truncate">{p.description}</p>
                <div className="mt-auto d-flex justify-content-between align-items-center">
                  <span className="fw-bold">{p.price} ש"ח</span>
                  <Link to={`/product/${p.id}`} className="btn btn-primary btn-sm">
                    לפרטים
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
