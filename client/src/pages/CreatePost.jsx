import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

function CreatePost() {
  const [content, setContent] = useState('');
  const { user } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.post(
        'https://mini-linkedin-1-78xx.onrender.com/posts',
        { content },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert('Post created!');
      setContent('');
    } catch (err) {
      alert(err.response?.data?.message || 'Error creating post');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Create Post</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <textarea
            style={styles.textarea}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind?"
            required
          />
          <button type="submit" style={styles.button}>Post</button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    marginTop: '40px',
    padding: '0 20px',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: '12px',
    padding: '20px',
    maxWidth: '600px',
    width: '100%',
    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.08)',
    border: '1px solid #ddd',
  },
  heading: {
    fontSize: '22px',
    fontWeight: 'bold',
    marginBottom: '15px',
    color: '#333',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
  },
  textarea: {
    resize: 'vertical',
    minHeight: '100px',
    padding: '12px',
    fontSize: '16px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    marginBottom: '15px',
  },
  button: {
    backgroundColor: '#0a66c2',
    color: '#fff',
    padding: '10px',
    fontSize: '16px',
    fontWeight: 'bold',
    borderRadius: '6px',
    border: 'none',
    cursor: 'pointer',
    transition: 'background-color 0.2s ease',
  }
};

export default CreatePost;
