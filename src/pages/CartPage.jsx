import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext.jsx';

export default function CartPage() {
  const { cart, updateCartQuantity, removeFromCart, favorites, user } = useContext(AppContext);
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState('');

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const categories = [
    { id: 'cakes', name: 'עוגות' },
    { id: 'cookies', name: 'עוגיות' },
    { id: 'cupcakes', name: 'קאפקייקס' },
    { id: 'packages', name: 'מארזים' },
  ];

  return (
    <div className="container py-4" dir="rtl">

      <div className="d-flex justify-content-end mb-3 gap-3 align-items-center flex-wrap">

        <Link to="/profile" className="btn btn-outline-primary">
          {user ? `שלום, ${user.name}` : 'התחבר'}
        </Link>

        <input
          type="search"
          placeholder="חיפוש מוצר..."
          className="form-control"
          style={{ width: '250px', direction: 'rtl' }}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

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

      {cart.length === 0 ? (
        <div>
          <h2 className="mb-4">העגלה שלך ריקה</h2>
          <Link to="/" className="btn btn-primary">
            חזרה לחנות
          </Link>
        </div>
      ) : (
        <>
          <h2 className="mb-4">עגלה</h2>
          <table className="table table-striped align-middle">
            <thead>
              <tr>
                <th>מוצר</th>
                <th>כמות</th>
                <th>מחיר ליחידה</th>
                <th>סה"כ</th>
                <th>פעולות</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.id}>
                  <td>{item.title}</td>
                  <td>
                    <input
                      type="number"
                      min="1"
                      className="form-control"
                      style={{ width: '80px' }}
                      value={item.quantity}
                      onChange={(e) =>
                        updateCartQuantity(item.id, Number(e.target.value))
                      }
                    />
                  </td>
                  <td>{item.price} ש"ח</td>
                  <td>{item.price * item.quantity} ש"ח</td>
                  <td>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => removeFromCart(item.id)}
                    >
                      הסר
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="d-flex justify-content-between align-items-center mt-4">
            <h4>סה"כ לתשלום: {total} ש"ח</h4>
            <button className="btn btn-success" onClick={() => navigate('/checkout')}>
              המשך לתשלום
            </button>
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
