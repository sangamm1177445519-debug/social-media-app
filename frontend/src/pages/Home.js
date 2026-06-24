import React, { useState, useEffect } from 'react';
import { Heart, MessageCircle, Send, Image } from 'lucide-react';

function Home({ socket }) {
  const [posts, setPosts] = useState([]);
  const [caption, setCaption] = useState('');
  const [image, setImage] = useState(null);
  const [commentText, setCommentText] = useState({});
  const token = localStorage.getItem('token');

  // 1. फ़ीड के सारे पोस्ट्स लोड करना
  const fetchFeed = async () => {
    try {
      const res = await fetch('/api/posts/feed', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) setPosts(data);
    } catch (err) {
      console.error('Error fetching feed:', err);
    }
  };

  useEffect(() => {
    fetchFeed();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 2. नया पोस्ट क्रिएट करना
  const handlePostSubmit = async (e) => {
    e.preventDefault();
    if (!caption && !image) return;

    const formData = new FormData();
    formData.append('caption', caption);
    if (image) formData.append('image', image);

    try {
      const res = await fetch('/api/posts/create', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData
      });
      if (res.ok) {
        setCaption('');
        setImage(null);
        fetchFeed(); // फ़ीड को रीफ्रेश करें
      }
    } catch (err) {
      console.error('Error creating post:', err);
    }
  };

  // 3. पोस्ट लाइक/अनलाइक करना
  const handleLike = async (postId) => {
    try {
      const res = await fetch(`/api/posts/like/${postId}`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) fetchFeed();
    } catch (err) {
      console.error('Error liking post:', err);
    }
  };

  // 4. कमेंट सबमिट करना
  const handleCommentSubmit = async (e, postId) => {
    e.preventDefault();
    const text = commentText[postId];
    if (!text) return;

    try {
      const res = await fetch(`/api/posts/comment/${postId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ text })
      });
      if (res.ok) {
        setCommentText({ ...commentText, [postId]: '' });
        fetchFeed();
      }
    } catch (err) {
      console.error('Error commenting:', err);
    }
  };

  return (
    <div>
      <h3 style={{ marginBottom: '20px', fontWeight: 'bold', fontSize: '20px' }}>Home</h3>

      {/* पोस्ट क्रिएशन बॉक्स */}
      <form onSubmit={handlePostSubmit} style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '20px', marginBottom: '20px' }}>
        <textarea
          placeholder="What's happening?"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          style={{ width: '100%', border: 'none', resize: 'none', fontSize: '18px', outline: 'none', marginBottom: '10px' }}
          rows="3"
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <label style={{ cursor: 'pointer', color: 'var(--primary)' }}>
            <Image size={22} />
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
              style={{ display: 'none' }}
            />
          </label>
          {image && <span style={{ marginLeft: '10px', fontSize: '14px', color: 'green' }}>{image.name}</span>}
          <button type="submit" className="auth-btn" style={{ width: 'auto', padding: '6px 16px', marginLeft: 'auto' }}>Post</button>
        </div>
      </form>

      {/* फ़ीड लिस्ट */}
      <div className="feed-container">
        {posts.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '20px' }}>No posts yet. Post something or follow users!</p>
        ) : (
          posts.map((post) => (
            <div key={post._id} className="post-card">
              <div className="post-header">
                <div className="avatar"></div>
                <span style={{ fontWeight: 'bold' }}>@{post.user?.username}</span>
              </div>
              
              <p style={{ marginTop: '10px', fontSize: '16px' }}>{post.caption}</p>
              
              {post.image && <img src={post.image} alt="Post content" className="post-image" />}

              <div className="post-actions">
                <button className="action-btn" onClick={() => handleLike(post._id)}>
                  <Heart size={20} fill={post.likes?.length > 0 ? "red" : "none"} color={post.likes?.length > 0 ? "red" : "currentColor"} />
                  <span>{post.likes?.length || 0}</span>
                </button>
                <div className="action-btn">
                  <MessageCircle size={20} />
                  <span>{post.comments?.length || 0}</span>
                </div>
              </div>

              {/* कमेंट सेक्शन */}
              <div style={{ marginTop: '15px', paddingTop: '10px', borderTop: '1px solid #f0f0f0' }}>
                {post.comments?.map((c, i) => (
                  <p key={i} style={{ fontSize: '14px', marginBottom: '5px' }}>
                    <strong style={{ marginRight: '5px' }}>@{c.user?.username || 'user'}:</strong> {c.text}
                  </p>
                ))}
                
                <form onSubmit={(e) => handleCommentSubmit(e, post._id)} style={{ display: 'flex', marginTop: '10px', gap: '10px' }}>
                  <input
                    type="text"
                    placeholder="Write a comment..."
                    value={commentText[post._id] || ''}
                    onChange={(e) => setCommentText({ ...commentText, [post._id]: e.target.value })}
                    style={{ flex: 1, padding: '8px', border: '1px solid var(--border-color)', borderRadius: '20px', outline: 'none' }}
                  />
                  <button type="submit" style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer' }}>
                    <Send size={18} />
                  </button>
                </form>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Home;