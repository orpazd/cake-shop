import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext.jsx';

export default function FavoritesPage() {
  const { favorites, toggleFavorite, addToCart, cart, user } = useContext(AppContext);
  const [searchTerm, setSearchTerm] = useState(''); 

  const categories = [
    { id: 'cakes', name: 'עוגות' },
    { id: 'cookies', name: 'עוגיות' },
    { id: 'cupcakes', name: 'קאפקייקס' },
    { id: 'packages', name: 'מארזים' },
  ];

  return (
    <div className="container py-4" dir="rtl">

      <div className="d-flex justify-content-end mb-3">
        <input
          type="search"
          placeholder="חיפוש מוצר..."
          className="form-control"
          style={{ width: '250px' }}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="d-flex justify-content-end gap-3 mb-4 align-items-center">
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
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              {favorites.length}
            </span>
          )}
        </Link>
      </div>

      <div className="d-flex justify-content-center gap-3 flex-wrap">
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

      {favorites.length === 0 ? (
        <p>אין מוצרים במועדפים שלך.</p>
      ) : (
        <>
          <h2 className="mb-4">המוצרים המועדפים שלך</h2>
          <div className="row">
            {favorites.map((item) => (
              <div key={item.id} className="col-md-4 mb-4">
                <div className="card h-100 shadow-sm">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="card-img-top"
                    style={{ height: '200px', objectFit: 'cover' }}
                  />
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{item.title}</h5>
                    <p className="text-truncate">{item.description}</p>
                    <div className="mt-auto d-flex justify-content-between align-items-center">
                      <span className="fw-bold">{item.price} ש"ח</span>
                      <div>
                        <button
                          className="btn btn-success btn-sm me-2"
                          onClick={() => addToCart(item)}
                        >
                          הוסף לעגלה
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => toggleFavorite(item)}
                        >
                          הסר
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      <footer
        className="mt-10 p-4"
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
