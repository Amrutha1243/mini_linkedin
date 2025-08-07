import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import defaultProfile from '../assets/profil.jpg';

const HomePage = () => {
  const [posts, setPosts] = useState([]);
  const [commentInputs, setCommentInputs] = useState({});
  const [showComments, setShowComments] = useState({});

  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await axios.get('https://mini-linkedin-1-78xx.onrender.com/posts', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPosts(response.data || []);
    } catch (error) {
      console.error('Error fetching posts:', error);
    }
  };

  const handleLike = async (postId) => {
    try {
      const res = await axios.put(
        `https://mini-linkedin-1-78xx.onrender.com/posts/${postId}/like`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      // Update only the liked post
      setPosts((prev) =>
        prev.map((p) => (p._id === postId ? { ...p, likes: res.data.likes } : p))
      );
    } catch (error) {
      console.error('Error liking post:', error);
    }
  };

  const handleCommentChange = (e, postId) => {
    setCommentInputs({ ...commentInputs, [postId]: e.target.value });
  };

  const handleCommentSubmit = async (postId) => {
    const commentText = commentInputs[postId];
    if (!commentText?.trim()) return;

    try {
      const res = await axios.post(
        `https://mini-linkedin-1-78xx.onrender.com/posts/${postId}/comment`,
        { text: commentText },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // Update comments for this post
      setPosts((prev) =>
        prev.map((p) =>
          p._id === postId ? { ...p, comments: res.data.comments } : p
        )
      );

      setCommentInputs({ ...commentInputs, [postId]: '' });
    } catch (error) {
      console.error('Error adding comment:', error);
    }
  };

  const toggleComments = (postId) => {
    setShowComments((prev) => ({
      ...prev,
      [postId]: !prev[postId],
    }));
  };

  return (
    <div className="container-fluid py-5" style={{ background: '#a08ec8ff', minHeight: '100vh' }}>
      <motion.h2 className="text-center text-dark mb-4"
        initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}>
        <strong>Community Feed</strong>
      </motion.h2>

      <div className="container">
        {posts.length === 0 ? (
          <p className="text-center text-muted">No posts available.</p>
        ) : (
          <div className="d-flex flex-column gap-4">
            {posts.map((post, index) => (
              <motion.div key={post._id} className="card p-3 shadow-sm"
                style={{ backgroundColor: '#eae3f0ff' }}
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}>
                
                {/* Author Info */}
                <div className="d-flex align-items-start gap-3 mb-3">
                  <motion.img
                    src={post.author?.profilePic || defaultProfile}
                    alt="Profile"
                    className="rounded-circle border"
                    style={{ width: '45px', height: '45px', objectFit: 'cover' }}
                    initial={{ scale: 0.1, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                  <div>
                    <Link to={`/EditprofilePage/${post.author?._id}`} className="fw-semibold text-dark text-decoration-none">
                      {post.author?.name || 'Unknown'}
                    </Link>
                    {post.author?.bio && (
                      <div className="text-muted small fst-italic">{post.author.bio}</div>
                    )}
                    <div className="text-muted small">
                      {new Date(post.createdAt).toLocaleString()}
                    </div>
                  </div>
                </div>

                {/* Post content */}
                <p className="card-text">{post.content}</p>
                {post.media && (
                  <img src={post.media} alt="media" className="img-fluid rounded my-2" />
                )}

                <hr />

                {/* Like + Comment buttons */}
                <div className="d-flex justify-content-between align-items-center">
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleLike(post._id)}
                    className="btn btn-sm btn-outline-primary"
                  >
                    👍 {post.likes?.length || 0} Like
                  </motion.button>

                  <button
                    className="btn btn-sm btn-outline-secondary"
                    onClick={() => toggleComments(post._id)}
                  >
                    💬 {post.comments?.length || 0} Comment
                  </button>
                </div>

                {/* Comment section */}
                {showComments[post._id] && (
                  <motion.div className="mt-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
                    <input
                      type="text"
                      className="form-control mb-2"
                      placeholder="Write a comment..."
                      value={commentInputs[post._id] || ''}
                      onChange={(e) => handleCommentChange(e, post._id)}
                    />
                    <button
                      onClick={() => handleCommentSubmit(post._id)}
                      className="btn btn-sm btn-success mb-2"
                    >
                      Post
                    </button>

                    <div>
                      {post.comments?.map((comment, idx) => (
                        <div key={idx} className="mb-1 small border-bottom pb-1">
                          <strong>{comment.user?.name || 'User'}:</strong> {comment.text}
                          <br />
                          <span className="text-muted small">
                            {new Date(comment.createdAt).toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
