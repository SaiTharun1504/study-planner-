import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { Link } from 'react-router-dom';

const Register = () => {
  const { registerUser } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) {
      setError('All fields are required.');
      return;
    }
    const response = registerUser(form);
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
            <span className="eyebrow">Join now</span>
            <h1>Create Account</h1>
            <p>Start organizing your study sessions today</p>
          </div>

          <form className="task-form" onSubmit={handleSubmit}>
            <div className="form-group animate-stagger-item">
              <label className="label">Full Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Jane Doe"
                className="input-field"
              />
            </div>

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
              <button className="btn btn-primary btn-block" type="submit">Create Account</button>
            </div>
          </form>

          <p className="auth-footer animate-stagger-item">
            Already have an account?{' '}
            <Link to="/login">
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
