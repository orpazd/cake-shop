import React, { useEffect, useState, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext.jsx';

export default function ProductPage() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart, toggleFavorite, favorites, cart, user } = useContext(AppContext);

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
        const prod = data.find((p) => p.id === Number(productId));
        setProduct(prod);
      });
  }, [productId]);

  if (!product) return <p>טוען...</p>;

  const isFavorite = favorites.some((f) => f.id === product.id);

  return (
    <div className="container py-4" dir="rtl">

      <div className="d-flex justify-content-end gap-3 mb-3 align-items-center">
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

      <div className="mb-4 d-flex justify-content-center gap-3 flex-wrap">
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

      <div className="row">
        <div className="col-md-6">
          <img
            src={product.image}
            alt={product.title}
            className="img-fluid rounded shadow"
            style={{ maxHeight: '400px', objectFit: 'cover', width: '100%' }}
          />
        </div>
        <div className="col-md-6 d-flex flex-column">
          <h1 className="mb-3">{product.title}</h1>
          <p>{product.description}</p>
          <h4 className="fw-bold">{product.price} ש"ח</h4>

          <div className="mt-auto d-flex gap-3">
            <button
              className="btn btn-success"
              onClick={() => addToCart(product)}
            >
              הוסף לעגלה
            </button>
            <button
              className={`btn ${isFavorite ? 'btn-danger' : 'btn-outline-danger'}`}
              onClick={() => toggleFavorite(product)}
            >
              {isFavorite ? 'הסר מהמועדפים' : 'הוסף למועדפים'}
            </button>
          </div>
        </div>
      </div>

      <footer
        className="mt-5 p-4"
        style={{
          border: '1px solid #ccc',
          borderRadius: '10px',
          maxWidth: '400px',
          margin: '40px auto 20px auto',
          textAlign: 'center',
          fontSize: '1rem',
          backgroundColor: '#f9f9f9',
        }}
      >
        <h3 className="mb-3">יצירת קשר עם החברה</h3>
        <p>
          מייל: <a href="mailto:cakeShop@gmail.com">cakeShop@gmail.com</a>
        </p>
        <p>
          טלפון: <a href="tel:+97212345678">+972-52-7810701</a>
        </p>
        <p>כתובת: רחוב הנשיא 10, תל אביב, ישראל</p>
      </footer>
    </div>
  );
}
