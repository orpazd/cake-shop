import React, { useContext } from 'react';
import { useForm } from 'react-hook-form';
import { AppContext } from '../context/AppContext.jsx';
import { Link } from 'react-router-dom';

export default function ProfilePage() {
  const { user, login, logout, favorites, cart } = useContext(AppContext);

  const categories = [
    { id: 'cakes', name: 'עוגות' },
    { id: 'cookies', name: 'עוגיות' },
    { id: 'cupcakes', name: 'קאפקייקס' },
    { id: 'packages', name: 'מארזים' },
  ];

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: user || { name: '', email: '' },
  });

  const onSubmit = (data) => {
    login(data);
  };

  return (
    <div className="container py-4">
      <div className="mb-4 d-flex gap-2 flex-wrap justify-content-center">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            to={`/category/${cat.id}`}
            className="btn btn-outline-primary btn-sm"
          >
            {cat.name}
          </Link>
        ))}
      </div>

      <div className="d-flex justify-content-center gap-3 mb-4">
        <Link to="/favorites" className="btn btn-outline-danger position-relative">
          ❤️ מועדפים
          {favorites?.length > 0 && (
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              {favorites.length}
            </span>
          )}
        </Link>

        <Link to="/cart" className="btn btn-outline-success position-relative">
          🛒 עגלה
          {cart?.length > 0 && (
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-success">
              {cart.length}
            </span>
          )}
        </Link>
      </div>

      {user ? (
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">שלום, {user.name}</h1>
          <p>אימייל: {user.email}</p>
          <button className="btn btn-danger mt-3" onClick={logout}>
            יציאה
          </button>
        </div>
      ) : (
        <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
          <h1 className="text-2xl font-bold mb-4">התחבר / הרשם</h1>
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="mb-3">
              <label className="form-label">שם מלא</label>
              <input
                type="text"
                {...register('name', {
                  required: 'שדה חובה',
                  minLength: { value: 3, message: 'לפחות 3 תווים' },
                })}
                className={`form-control ${errors.name ? 'is-invalid' : ''}`}
              />
              {errors.name && <div className="invalid-feedback">{errors.name.message}</div>}
            </div>

            <div className="mb-3">
              <label className="form-label">אימייל</label>
              <input
                type="email"
                {...register('email', {
                  required: 'שדה חובה',
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: 'אימייל לא תקין',
                  },
                })}
                className={`form-control ${errors.email ? 'is-invalid' : ''}`}
              />
              {errors.email && <div className="invalid-feedback">{errors.email.message}</div>}
            </div>

            <button type="submit" className="btn btn-primary">
              התחבר
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
