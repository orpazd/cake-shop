import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext.jsx';
import { useNavigate, Link } from 'react-router-dom';

export default function CheckoutPage() {
  const { cart, user, favorites } = useContext(AppContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullname: '',
    address: '',
    phone: '',
    email: '',
  });

  const [errors, setErrors] = useState({});
  const [searchTerm, setSearchTerm] = useState(''); 

  if (cart.length === 0) {
    return <p>עגלה ריקה, יש להוסיף מוצרים לפני תשלום.</p>;
  }

  const validate = () => {
    const newErrors = {};
    if (!formData.fullname.trim()) newErrors.fullname = 'שדה חובה';
    if (!formData.address.trim()) newErrors.address = 'שדה חובה';
    if (!/^\d{10,15}$/.test(formData.phone)) newErrors.phone = 'טלפון לא חוקי';
    if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(formData.email))
      newErrors.email = 'אימייל לא חוקי';
    return newErrors;
  };

  const handleChange = (e) => {
    setErrors((prev) => ({ ...prev, [e.target.name]: null }));
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    alert('התשלום בוצע בהצלחה! תודה על הרכישה.');
    navigate('/');
  };

  const categories = [
    { id: 'cakes', name: 'עוגות' },
    { id: 'cookies', name: 'עוגיות' },
    { id: 'cupcakes', name: 'קאפקייקס' },
    { id: 'packages', name: 'מארזים' },
  ];

  return (
    <div className="container py-4" dir="rtl">

      <div className="d-flex justify-content-end mb-3 gap-3 flex-wrap align-items-center">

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

        <input
          type="search"
          placeholder="חיפוש מוצר..."
          className="form-control"
          style={{ width: '250px' }}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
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

      <h2>תשלום</h2>
      <form
        onSubmit={handleSubmit}
        style={{ maxWidth: '400px' }}
        className="mt-3"
        noValidate
      >
        <div className="mb-3">
          <label htmlFor="fullname" className="form-label">
            שם מלא
          </label>
          <input
            type="text"
            id="fullname"
            name="fullname"
            className={`form-control ${errors.fullname ? 'is-invalid' : ''}`}
            value={formData.fullname}
            onChange={handleChange}
            required
          />
          {errors.fullname && (
            <div className="invalid-feedback">{errors.fullname}</div>
          )}
        </div>

        <div className="mb-3">
          <label htmlFor="address" className="form-label">
            כתובת
          </label>
          <input
            type="text"
            id="address"
            name="address"
            className={`form-control ${errors.address ? 'is-invalid' : ''}`}
            value={formData.address}
            onChange={handleChange}
            required
          />
          {errors.address && (
            <div className="invalid-feedback">{errors.address}</div>
          )}
        </div>

        <div className="mb-3">
          <label htmlFor="phone" className="form-label">
            טלפון
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
            value={formData.phone}
            onChange={handleChange}
            required
            pattern="\d{10,15}"
          />
          {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            אימייל
          </label>
          <input
            type="email"
            id="email"
            name="email"
            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
            value={formData.email}
            onChange={handleChange}
            required
          />
          {errors.email && <div className="invalid-feedback">{errors.email}</div>}
        </div>

        <button type="submit" className="btn btn-success">
          שלם
        </button>
      </form>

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
