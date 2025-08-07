import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetch('/src/data/products.json')
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch(() => setProducts([]));
  }, []);

  const categories = [
    { id: 'cakes', name: 'עוגות' },
    { id: 'cookies', name: 'עוגיות' },
    { id: 'cupcakes', name: 'קאפקייקס' },
    { id: 'packages', name: 'מארזים' },
  ];

  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <input
          type="search"
          placeholder="חיפוש מוצר..."
          className="form-control w-1/3 max-w-xs"
          style={{ direction: 'rtl' }}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <div className="flex gap-4">
          <Link to="/profile" className="btn btn-outline-secondary">
            👤 משתמש
          </Link>
          <Link to="/cart" className="btn btn-success">
            🛒 לעגלה
          </Link>
          <Link to="/favorites" className="btn btn-danger">
            ❤️ מועדפים
          </Link>
        </div>
      </div>


      <section className="mb-10">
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
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">מוצרים נבחרים</h2>
        <div className="row">
          {filteredProducts.slice(0, 9).map((p) => (
            <div key={p.id} className="col-md-4 mb-4">
              <div className="card h-100 shadow-sm">
                <img
                  src={p.image}
                  className="card-img-top"
                  alt={p.title}
                  style={{ height: '280px', objectFit: 'cover' }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{p.title}</h5>
                  <p className="card-text text-truncate">{p.description}</p>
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
          {filteredProducts.length === 0 && (
            <p className="text-center w-100">לא נמצאו מוצרים מתאימים לחיפוש.</p>
          )}
        </div>
      </section>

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
