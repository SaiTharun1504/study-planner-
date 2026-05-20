import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { Link } from 'react-router-dom';

const Login = () => {
  const { loginUser } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const response = loginUser(form);
    if (!response.success) {
      setError(response.message);
      return;
    }
    setError('');
  };

  return (
    <div className="animate-fadeInUp page-center">
      <div className="auth-panel app-container page-inner-center">
        <div className="card auth-card animate-stagger-item">
          <div className="auth-header">
            <span className="eyebrow">Welcome back</span>
            <h1>Login</h1>
            <p>Sign in to access your study dashboard</p>
          </div>

          <form className="task-form" onSubmit={handleSubmit}>
            <div className="form-group animate-stagger-item">
              <label className="label">Email Address</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="student@example.com"
                className="input-field"
              />
            </div>

            <div className="form-group animate-stagger-item">
              <label className="label">Password</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="input-field"
              />
            </div>

            {error && (
              <p className="form-error animate-stagger-item">✕ {error}</p>
            )}

            <div className="form-footer animate-stagger-item">
              <div />
              <button className="btn btn-primary btn-block" type="submit">Login</button>
            </div>
          </form>

          <p className="auth-footer animate-stagger-item">
            Don't have an account?{' '}
            <Link to="/register">
              Register now
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
