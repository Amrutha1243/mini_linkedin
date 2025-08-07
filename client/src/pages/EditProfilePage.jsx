import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const EditProfilePage = () => {
  const [user, setUser] = useState({ name: '', bio: '' });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('/api/users/profile', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser({ name: res.data.name, bio: res.data.bio });
        setLoading(false);
      } catch (err) {
        console.error('Error fetching profile', err);
        alert('Failed to load profile');
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setUser((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.put('/api/users/profile', user, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert('Profile updated!');
      navigate('/home');
    } catch (err) {
      console.error('Error updating profile', err);
      alert('Failed to update profile');
    }
  };

  if (loading) return <div style={{ textAlign: 'center', marginTop: '2rem' }}>Loading...</div>;

  return (
    <div className="edit-container">
      <div className="edit-card">
        <h2 className="edit-title">Edit Profile</h2>
        <form onSubmit={handleSubmit} className="edit-form">
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={user.name}
              onChange={handleChange}
              required
              placeholder="Enter your name"
            />
          </div>

          <div className="form-group">
            <label>Bio</label>
            <textarea
              name="bio"
              value={user.bio}
              onChange={handleChange}
              rows="4"
              placeholder="Write your bio..."
            ></textarea>
          </div>

          <button type="submit">Save Changes</button>
        </form>
      </div>

      {/* CSS Styles */}
      <style>{`
        .edit-container {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          background: linear-gradient(to right, #f0f0f0, #dfe9f3);
        }

        .edit-card {
          background: white;
          padding: 30px;
          border-radius: 12px;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
          width: 100%;
          max-width: 400px;
        }

        .edit-title {
          text-align: center;
          font-size: 24px;
          margin-bottom: 20px;
          color: #333;
        }

        .edit-form .form-group {
          margin-bottom: 15px;
        }

        .edit-form label {
          display: block;
          margin-bottom: 5px;
          font-weight: 600;
          color: #555;
        }

        .edit-form input,
        .edit-form textarea {
          width: 100%;
          padding: 10px;
          border: 1px solid #ccc;
          border-radius: 6px;
          font-size: 14px;
        }

        .edit-form textarea {
          resize: none;
        }

        .edit-form button {
          width: 100%;
          padding: 10px;
          background-color: #0073b1;
          color: white;
          font-weight: bold;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          transition: background-color 0.3s ease;
        }

        .edit-form button:hover {
          background-color: #005f91;
        }
      `}</style>
    </div>
  );
};

export default EditProfilePage;
