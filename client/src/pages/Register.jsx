import { useState } from 'react';
import api from '../api';
import './Register.css'; // ✅ include the style

function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', bio: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/register', form);
      alert('Registered!');
    } catch (err) {
      alert('email already exists,please try another one');
    }
  };

  return (
    <div className="register-page d-flex justify-content-center align-items-center vh-100">
      <div className="card p-4 shadow-lg glass-box" style={{ width: "100%", maxWidth: "450px" }}>
        <h2 className="text-center mb-4">Register</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              name="name"
              placeholder="Name"
              className="form-control"
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <input
              name="email"
              placeholder="Email"
              className="form-control"
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <input
              name="password"
              type="password"
              placeholder="Password"
              className="form-control"
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <textarea
              name="bio"
              placeholder="Bio"
              className="form-control"
              onChange={handleChange}
              required
            ></textarea>
          </div>
          <button type="submit" className="btn btn-success w-100 rounded-pill">Register</button>
        </form>
      </div>
    </div>
  );
}

export default Register;
